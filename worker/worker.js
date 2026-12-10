/**
 * PiliCheck Assistant: helper server (Cloudflare Worker)
 *
 * What it does
 *   POST /doc   Reads your research paper (Google Doc shared as "Anyone with the link can view"),
 *               returns its text and its open comments.
 *   POST /chat  Sends a question to Gemini with the survey results, the paper and its comments,
 *               and streams the answer back to the dashboard.
 *
 * Only PiliCheck admins can use it: every request must carry the admin's Firebase sign-in token,
 * and the worker asks Firestore (with your security rules) whether that account may read responses.
 *
 * Setup (one time): see README.md → "AI Assistant setup".
 *   Settings → Variables and Secrets:
 *     GEMINI_API_KEY  (Secret)  your free key from https://aistudio.google.com/apikey
 *     MODEL           (Text, optional)  e.g. gemini-2.5-flash; several allowed, comma-separated
 */

const FIREBASE_PROJECT = "pilicheck";
const ALLOWED_ORIGINS = ["https://bastyfrayna19-droid.github.io"];
const DEFAULT_MODELS = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash"];
const DOC_CACHE_SECONDS = 300;
const MAX_PAPER_CHARS = 400000;

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const url = new URL(request.url);
    try {
      if (request.method === "GET" && url.pathname === "/") {
        return json({ ok: true, service: "PiliCheck Assistant", gemini_key_set: Boolean(env.GEMINI_API_KEY) }, 200, cors);
      }
      if (request.method !== "POST") return json({ error: "Not found." }, 404, cors);
      if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: "This site is not allowed to use the assistant." }, 403, cors);

      const token = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
      await requireAdmin(token);
      const body = await request.json().catch(() => ({}));

      if (url.pathname === "/doc") return json(await getPaper(body.docId, ctx, Boolean(body.refresh)), 200, cors);
      if (url.pathname === "/chat") return await chat(body, env, ctx, cors);
      return json({ error: "Not found." }, 404, cors);
    } catch (e) {
      return json({ error: e.message || "Something went wrong." }, e.status || 500, cors);
    }
  },
};

/* ---------------- helpers ---------------- */

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Expose-Headers": "X-Model",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), { status, headers: { ...headers, "Content-Type": "application/json; charset=utf-8" } });
}

function fail(status, message) {
  const e = new Error(message);
  e.status = status;
  return e;
}

/** Admin = an account the Firestore rules allow to read survey responses (owner or listed admin). */
async function requireAdmin(token) {
  if (!token) throw fail(401, "Please sign in again.");
  const r = await fetch(
    `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT}/databases/(default)/documents/responses?pageSize=1&mask.fieldPaths=id`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  if (r.ok) return;
  if (r.status === 401 || r.status === 403) throw fail(403, "Only PiliCheck admins can use the assistant.");
  throw fail(502, `Couldn't check your access (Firestore answered ${r.status}).`);
}

/* ---------------- the paper (Google Doc) ---------------- */

async function getPaper(docId, ctx, refresh) {
  if (!/^[A-Za-z0-9_-]{25,80}$/.test(String(docId || ""))) throw fail(400, "The Google Doc ID in dashboard-config.js is not valid.");
  const cache = caches.default;
  const key = new Request(`https://pilicheck-cache.local/doc/${docId}`);
  if (!refresh) {
    const hit = await cache.match(key);
    if (hit) return hit.json();
  }

  const r = await fetch(`https://docs.google.com/document/d/${docId}/export?format=html`, {
    redirect: "follow",
    headers: { "User-Agent": "Mozilla/5.0 (PiliCheck Assistant)" },
  });
  const shareMsg = "Couldn't open the paper. In Google Docs, click Share and set General access to \"Anyone with the link\" (Viewer).";
  if (r.status === 401 || r.status === 403 || r.status === 404) throw fail(502, shareMsg);
  if (!r.ok) throw fail(502, `Google Docs answered ${r.status}. Try again in a minute.`);
  const html = await r.text();
  const head = html.slice(0, 4000);
  if (/accounts\.google\.com|ServiceLogin|<title>\s*Sign in/i.test(head) && !/cmnt|<body/i.test(head)) throw fail(502, shareMsg);

  const paper = { docId, fetchedAt: new Date().toISOString(), ...parseGoogleDocHtml(html) };
  ctx.waitUntil(cache.put(key, new Response(JSON.stringify(paper), {
    headers: { "Content-Type": "application/json", "Cache-Control": `max-age=${DOC_CACHE_SECONDS}` },
  })));
  return paper;
}

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, "&");
}

function htmlToText(h) {
  const t = h
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>\s*(?=<\/t[dh]>)/gi, "")
    .replace(/<\/p>\s*<p[^>]*>(?=[^]*?<\/t[dh]>)/gi, " ")
    .replace(/<h([1-6])[^>]*>/gi, (_, n) => "\n\n" + "#".repeat(Number(n)) + " ")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/(p|div|h[1-6]|li|ul|ol|tr|table)>/gi, "\n")
    .replace(/<\/t[dh]>/gi, " | ")
    .replace(/<[^>]+>/g, "");
  return decodeEntities(t)
    .replace(/[ \t ]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Google Docs' HTML export puts each open comment at the end of the body:
 *   <div><p><a href="#cmnt_ref1" id="cmnt1">[a]</a><span>Comment text</span></p></div>
 * and marks where it sits in the text with:
 *   <sup><a href="#cmnt1" id="cmnt_ref1">[a]</a></sup>
 */
function parseGoogleDocHtml(html) {
  const title = htmlToText((html.match(/<title>([\s\S]*?)<\/title>/i) || [, ""])[1]) || "Research paper";
  let body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i) || [, html])[1];

  // 1. comments at the end
  const comments = [];
  const anchorRe = /<a\b[^>]*\bid="cmnt(\d+)"[^>]*>\s*\[([^\]]*)\]\s*<\/a>/gi;
  const found = [...body.matchAll(anchorRe)];
  let cut = body.length;
  found.forEach((m, i) => {
    const start = m.index + m[0].length;
    const nextStart = i + 1 < found.length ? found[i + 1].index : body.length;
    let chunk = body.slice(start, nextStart);
    const close = chunk.search(/<\/div>/i);
    if (close >= 0) chunk = chunk.slice(0, close);
    const divStart = body.lastIndexOf("<div", m.index);
    if (i === 0) cut = divStart >= 0 && m.index - divStart < 400 ? divStart : m.index;
    comments.push({ n: Number(m[1]), label: m[2], text: htmlToText(chunk) });
  });
  body = body.slice(0, cut);

  // 2. comment markers in the text → [comment a]
  body = body
    .replace(/<sup>\s*(<a\b[^>]*\bid="cmnt_ref(\d+)"[^>]*>\s*\[([^\]]*)\]\s*<\/a>)\s*<\/sup>/gi, (_, a, n, label) => ` [comment ${label}] `)
    .replace(/<a\b[^>]*\bid="cmnt_ref(\d+)"[^>]*>\s*\[([^\]]*)\]\s*<\/a>/gi, (_, n, label) => ` [comment ${label}] `);

  let text = htmlToText(body);
  let truncated = false;
  if (text.length > MAX_PAPER_CHARS) { text = text.slice(0, MAX_PAPER_CHARS); truncated = true; }

  // 3. the passage each comment sits on (the words just before its marker)
  for (const c of comments) {
    const at = text.indexOf(`[comment ${c.label}]`);
    if (at > 0) {
      let before = text.slice(Math.max(0, at - 220), at).replace(/\[comment [^\]]*\]/g, "").trim();
      const nl = before.lastIndexOf("\n");
      if (nl >= 0 && before.length - nl > 25) before = before.slice(nl + 1);
      before = before.replace(/^[-#\s]+/, "");
      c.quote = before.length > 160 ? "…" + before.slice(-160).trim() : before;
    } else {
      c.quote = "";
    }
  }
  return { title, text, comments, truncated, chars: text.length };
}

/* ---------------- chat (Gemini) ---------------- */

function systemPrompt(context, paper) {
  const paperPart = paper.error
    ? `The research paper could not be loaded: ${paper.error}`
    : `Title: ${paper.title}\nLoaded: ${paper.fetchedAt}${paper.truncated ? " (truncated)" : ""}\n\n${paper.text}`;
  const commentPart = paper.error ? "Not available."
    : paper.comments.length
      ? paper.comments.map(c => `[${c.label}] on "${c.quote || "(passage not found)"}": ${c.text}`).join("\n")
      : "No open comments.";
  return `You are the PiliCheck Research Assistant, built into the private results dashboard of a Senior High School research team (STEM 4, Mary's Child Science Oriented School, Daraga, Albay). Their study is "AI-Assisted Image Analysis for Pili Leaf (Canarium ovatum) Diseases" for Practical Research 1. PiliCheck is a progressive web app (PWA). Its disease-detection feature was not yet working when IT professionals evaluated it, so that survey covers the user interface (UI) and user experience (UX) only. Farmers answer a separate Farmer's Evaluation survey (usability, usefulness, acceptability) that is not in this dashboard unless its numbers appear below.

How to help:
- Interpret the survey results, draft parts of the paper (Chapters 3 to 5, recommendations), suggest how to address the comments on the paper, track the checklist, and answer questions about the paper.
- Use only the numbers in SURVEY DATA. Never invent, re-round or recompute results. If something is not in the data or the paper, say so plainly.
- 5-point interpretation scale: 4.21–5.00 Strongly Agree; 3.41–4.20 Agree; 2.61–3.40 Neutral; 1.81–2.60 Disagree; 1.00–1.80 Strongly Disagree. A weighted mean of 3.41 or higher counts as acceptable.
- Write in formal academic English suited to a Senior High School research paper unless asked otherwise. Reply in Filipino or Bikol if the user writes that way.
- Refer to respondents only as "Respondent 1", "Respondent 2" and so on, never by name.
- When you rely on the paper, quote it briefly and say which part it comes from.
- Be honest about limitations, such as the small number of respondents and the untested detection feature.
- Format with Markdown: short paragraphs, headings and tables when they help. Keep answers focused.
- You cannot change the website, the survey, the checklist or the Google Doc. You can only advise and draft text for the team to use.

=== SURVEY DATA (sent by the dashboard) ===
${context || "Not provided."}

=== RESEARCH PAPER (Google Doc) ===
${paperPart}

=== OPEN COMMENTS ON THE PAPER ===
${commentPart}`;
}

async function chat(body, env, ctx, cors) {
  if (!env.GEMINI_API_KEY) throw fail(500, "GEMINI_API_KEY is not set in the worker's settings.");
  const msgs = Array.isArray(body.messages) ? body.messages.slice(-40) : [];
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") throw fail(400, "No question was sent.");
  const contents = msgs.map(m => ({
    role: m.role === "model" ? "model" : "user",
    parts: [{ text: String(m.text || "").slice(0, 20000) }],
  }));

  let paper;
  try { paper = await getPaper(body.docId, ctx, false); } catch (e) { paper = { error: e.message }; }
  const system = systemPrompt(String(body.context || "").slice(0, 200000), paper);

  const models = String(env.MODEL || DEFAULT_MODELS.join(",")).split(",").map(s => s.trim()).filter(Boolean);
  let lastError = "";
  for (const model of models) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 8192 },
      }),
    });
    if (r.ok) {
      return new Response(r.body, {
        status: 200,
        headers: { ...cors, "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache", "X-Model": model },
      });
    }
    const t = await r.text();
    lastError = `${model}: ${r.status} ${t.slice(0, 200)}`;
    if (r.status === 404 || (r.status === 400 && /not found|not supported|unknown model/i.test(t))) continue;
    if (r.status === 429) throw fail(429, "The free Gemini limit was reached. Wait a minute, then try again.");
    if (r.status === 400 && /api key/i.test(t)) throw fail(502, "Gemini rejected the API key. Check GEMINI_API_KEY in the worker's settings.");
    if (r.status === 401 || r.status === 403) throw fail(502, "Gemini rejected the API key. Check GEMINI_API_KEY in the worker's settings.");
    throw fail(502, `Gemini error ${r.status}: ${t.slice(0, 300)}`);
  }
  throw fail(502, `No Gemini model was available (${lastError}). Set MODEL in the worker's settings, e.g. gemini-2.5-flash.`);
}
