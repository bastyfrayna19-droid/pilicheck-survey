# PiliCheck Survey: UI & UX Evaluation by IT Professionals

Survey site and private results dashboard for the research **AI-Assisted Image Analysis for Pili Leaf (Canarium ovatum) Diseases**
(Frayna, Mendoza, Morada & Reolo · STEM 4 · Mary's Child Science Oriented School, Daraga, Albay).

| Page | Link | Who can use it |
|---|---|---|
| Survey | https://bastyfrayna19-droid.github.io/pilicheck-survey/ | Anyone with the link |
| Dashboard | https://bastyfrayna19-droid.github.io/pilicheck-survey/results.html | **basty15frayna@gmail.com** and any admins you add (Google sign-in) |

Responses are stored in a private **Firebase Firestore** database. The rules in `firestore.rules` let anyone *submit* a response, but only the owner and admins can *read* or *delete* them. This is enforced by Google's servers, not by the page, so nobody else can see the data even if they find the results link.

When you're signed in as the owner or an admin, a black **Results** button also appears in the survey's top bar. Everyone else sees only a small "Researcher sign-in" link in the footer.

---

## One-time setup: Firebase (about 10 minutes, free)

Do all of this signed in to Google as **basty15frayna@gmail.com**.

1. **Create the project.** Go to https://console.firebase.google.com and click **Create a project**. Name it `pilicheck-survey`. You can turn Google Analytics off. Click **Create project**.
2. **Create the database.** In the left menu: **Build → Firestore Database → Create database**. Pick location **asia-southeast1 (Singapore)**, choose **Start in production mode**, then click **Create**.
3. **Paste the security rules.** In Firestore, open the **Rules** tab. Delete what's there, paste everything from `firestore.rules`, and click **Publish**.
4. **Turn on Google sign-in.** Go to **Build → Authentication → Get started → Sign-in method → Google**. Turn on **Enable**, choose your email as the support email, and click **Save**.
5. **Allow your GitHub site to sign in.** In **Authentication → Settings → Authorized domains**, click **Add domain** and enter `bastyfrayna19-droid.github.io`.
6. **Get your config.** Click the **gear icon → Project settings**. Under **Your apps**, click the **</>** (Web) icon, name it `PiliCheck Survey` (no Firebase Hosting needed), and click **Register app**. Copy the `firebaseConfig` values into `firebase-config.js`, or send them to Claude to do it for you.

These config values are not secret. It's normal for them to be in public code, because the security comes from `firestore.rules`.

### Test before sharing
1. Open the survey link, answer it, and submit. You should see **"✓ Response … delivered."**
2. Open the results link and click **Sign in with Google** with basty15frayna@gmail.com. Your test response should appear.
3. Open your test response under **Respondents** and click **Delete response**.
4. Optional: open the results link in a private window with a different Google account. It should say **No access**.

---

## What the results page gives you

The dashboard (results.html) has five tabs: **Overview** (everything below), **Report**, **Assistant**, **Checklist** and **Paper**.

- **Who's viewing:** at the top left, a circle for each admin who has the dashboard open (Google photo or initials). Hover to see their name and which tab they're on; click for the full list.
- **Report:** generates the SOP 1 results section from the live responses: Table 1 profile of the respondents (frequency and percentage), the UI and UX tables (frequencies, weighted mean, interpretation), a summary table, written **Findings** and **Recommendations**. **Copy for Google Docs** copies it all with borders and Times New Roman 12 (paste with Ctrl+V); **Download Word file** gives a .docx (Google Docs: File → Open → Upload). You can set the first table number, choose which parts to include, copy one table at a time, or send it to the assistant to polish.

- **Assistant:** an AI chatbot (Google Gemini, free tier) that knows your survey results, your research paper and its comments, and your checklist. Ask it to interpret results, draft Chapter 4 or 5, or help address a comment. Respondents' names are never sent to it. Needs the one-time setup in **AI Assistant setup** below.
- **Checklist:** the research paper checklist, shared by every admin. Tick, edit, add or delete items; everyone sees changes live. Click **Load starter checklist** the first time.
- **Paper:** your research paper in the real Google Docs editor, right inside the dashboard. Edits save to the Google Doc automatically (you need edit access and must be signed in to Google; if a browser blocks the editor, use **Open in Google Docs**). **Comments** shows the doc's open comments, each with the passage it is on and an **Ask the assistant** button. **Change paper** lets any admin switch to a different Google Doc by pasting its link; every admin sees the change. Comments and Change paper need the AI Assistant setup.

**Overview:**

- **Summary:** number of respondents, plus the overall UI, UX and combined weighted means with their interpretation.
- **Part II and Part III tables:** frequency of each rating (SA, A, N, D, SD), weighted mean and interpretation for every item, every indicator and the whole part. **Copy table** copies it in a format you can paste into Word or Excel for Chapter 4.
- **Question by question:** for every item, a chart of how many people chose each rating from 1 to 5, its weighted mean, and **what this suggests**: a recommendation that changes with the rating (Strength, Minor improvement, or Needs improvement). **Copy findings** copies them as text for your paper. Edit the wording in `suggestions.js`.
- **Top priorities:** the three lowest-rated items, with what each suggests.
- **Respondent profile:** count and percentage for sex, age, role, years of experience and how they used PiliCheck.
- **Comments:** all UI and UX comments.
- **Respondents:** each person's full answers, with search and delete (for removing test responses).
- **Export CSV:** downloads every response for Excel or SPSS.
- **Access:** add an admin by typing their email and clicking **Add**. They can sign in with Google on the results page right away. Admins can view and delete responses and add or remove other admins. The owner (basty15frayna@gmail.com) always has access and can't be removed. The email must be a Google account (Gmail, or a school or work account that uses Google).

## Files

| File | What it is |
|---|---|
| `index.html` | The survey |
| `results.html` | The private results dashboard |
| `questions.js` | All survey questions, shared by both pages. Edit questions here only. |
| `suggestions.js` | The recommendation shown for each item at each rating level |
| `db.js` | Connection to Firebase (database and Google sign-in) |
| `firebase-config.js` | Your Firebase project settings and the owner email |
| `firestore.rules` | Database security rules. Paste into the Firebase console. |
| `dashboard-config.js` | The assistant's helper-server address and your Google Doc's ID |
| `checklist-seed.js` | The starter checklist loaded into the Checklist tab |
| `worker/worker.js` | The assistant's helper server. Paste into a Cloudflare Worker (see below). |

If you add or remove questions, also update the field list in `firestore.rules` and publish it again, or new responses will be rejected.

---

## The research instrument (for Chapter 3 / Appendix)

**Respondents:** IT professionals of any experience level who have used or tested PiliCheck. The survey only lets respondents continue if they answer **Yes** to having used PiliCheck. Years of IT experience is recorded in the profile (less than 1 year, 1–3, 4–5, 6–10, more than 10 years).

**About the app:** PiliCheck is a progressive web app (PWA). Its main function (pili leaf disease detection) is not yet working. Respondents are told this on the first screen and at the start of Parts II and III, and they evaluate only the app's user interface and user experience, not detection accuracy.

**Part I: Respondent Profile.** Used/tested PiliCheck (Yes/No), full name (required), sex, age, current role/specialization, years of professional IT experience, how they used PiliCheck (installed on phone, phone browser, tablet, laptop/desktop browser).

**Scale (Parts II–III):** 5-point Likert: 5 Strongly Agree · 4 Agree · 3 Neutral · 2 Disagree · 1 Strongly Disagree

**Part II: User Interface (UI)**

| Code | Indicator | Statement |
|---|---|---|
| UI1 | Visual Design & Aesthetics | The visual design (color scheme, icons, and imagery) is attractive and appropriate to the app's purpose. |
| UI2 | Visual Design & Aesthetics | The interface follows a minimalist design, with no irrelevant or unnecessary elements. |
| UI3 | Layout & Navigation | The screen layout is well organized, with a clear visual hierarchy. |
| UI4 | Layout & Navigation | Navigation between the app's screens and menus is intuitive and predictable. |
| UI5 | Layout & Navigation | Interactive elements (buttons and controls) are appropriately sized and placed for both touch and mouse input. |
| UI6 | Responsive Design | The layout adapts well to different screen sizes and orientations (phone, tablet, and desktop). |
| UI7 | Consistency & Standards | Design elements (typography, colors, button styles, and icons) are consistent across all screens. |
| UI8 | Consistency & Standards | The interface follows established web and mobile app design conventions. |
| UI9 | Readability & Clarity | Text is legible, with adequate font size and color contrast. |
| UI10 | Readability & Clarity | Labels, icons, and instructions are clear and unambiguous. |
| UI11 | Feedback & System Status | The interface gives clear visual feedback on user actions (e.g., button presses, screen transitions, and loading states). |

**Part III: User Experience (UX)**

| Code | Indicator | Statement |
|---|---|---|
| UX1 | Ease of Use & Learnability | The app is easy to use without prior training or instructions. |
| UX2 | Ease of Use & Learnability | A new user can quickly understand how to navigate the app and where to find its features. |
| UX3 | Efficiency & Performance | Common tasks in the app can be completed in a minimal number of steps. |
| UX4 | Efficiency & Performance | Screens load and respond quickly to user input. |
| UX5 | Reliability & Error Handling | The app runs stably, without crashes, freezes, or unexpected behavior. |
| UX6 | Reliability & Error Handling | The app helps prevent user mistakes and shows clear prompts or messages when needed. |
| UX7 | Clarity of Purpose | The app's purpose and features are easy to understand from its interface. |
| UX8 | Clarity of Purpose | The overall design and flow of the app suit its intended purpose and users. |
| UX9 | App-like Experience (PWA) | PiliCheck feels like a native app rather than a website (e.g., smooth transitions, full-screen view when added to the home screen). |
| UX10 | Overall Satisfaction | Overall, PiliCheck provides a positive and satisfying user experience. |
| UX11 | Overall Satisfaction | Overall, PiliCheck meets the standards of a well-designed progressive web app. |

**Open-ended (optional):** comments on the user interface; comments on the user experience.

## Scoring & interpretation

Weighted mean for each item, indicator and part:

  WM = Σ(f × w) / N  (f = number of respondents who chose a rating, w = rating 1–5, N = total respondents)

| Mean range | Verbal interpretation |
|---|---|
| 4.21 – 5.00 | Strongly Agree |
| 3.41 – 4.20 | Agree |
| 2.61 – 3.40 | Neutral |
| 1.81 – 2.60 | Disagree |
| 1.00 – 1.80 | Strongly Disagree |

The results page computes all of these automatically. An indicator mean is the average of its item means; a part mean is the average of all its item means.

**Before the real survey:** have your research adviser check the questions (content validation), and if your school requires it, pilot the survey with a few IT professionals and compute Cronbach's alpha for reliability.


---

## AI Assistant setup (one time, about 10 minutes, free)

The Assistant and Paper comments tabs use a small **helper server** (a free Cloudflare Worker). It keeps the Gemini key hidden, lets only admins use the AI, and reads your Google Doc.

**1. Get a free Gemini API key**
1. Go to https://aistudio.google.com/apikey and sign in with Google.
2. Click **Create API key** and copy it. Don't post it anywhere public.

On the free tier, Google may use what you send to improve its products. The assistant sends your survey results without respondents' names, plus your paper's text and comments.

**2. Create the helper server**
1. Go to https://dash.cloudflare.com and sign up (free).
2. Open **Workers & Pages → Create → Create Worker**. Name it `pilicheck-assistant` and click **Deploy**.
3. Click **Edit code**. Delete everything, paste the whole `worker/worker.js` file, and click **Deploy**.
4. Go to the worker's **Settings → Variables and Secrets → Add**. Choose type **Secret**, name `GEMINI_API_KEY`, paste your key, and click **Deploy**.
5. Copy the worker's address, e.g. `https://pilicheck-assistant.yourname.workers.dev`. Opening it should show `"ok":true` and `"gemini_key_set":true`.

**3. Connect it to the dashboard**
Put the address in `dashboard-config.js` as `workerUrl`, or send it to Claude to do it.

**4. Make sure the paper can be read**
In Google Docs, click **Share → General access → Anyone with the link (Viewer)**. To use a different doc, change `paperDocId` and `paperUrl` in `dashboard-config.js`.

**5. Publish the latest security rules**
Paste the whole `firestore.rules` into **Firebase → Firestore → Rules** and click **Publish**. This turns on the shared checklist.

**If something goes wrong**
- *"The free Gemini limit was reached"*: wait a minute. The free tier allows a limited number of questions per minute and per day.
- *"No Gemini model was available"*: in the worker's settings, add a Text variable `MODEL` with a current model name, e.g. `gemini-2.5-flash`.
- *"Couldn't open the paper"*: check the doc's sharing (step 4).
- *"Only PiliCheck admins can use the assistant"*: sign in with an admin account; the owner can add admins in the Overview tab.
