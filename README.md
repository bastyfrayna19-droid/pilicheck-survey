# PiliCheck Survey: SOP 1 (User Interface & User Experience)

An online survey questionnaire for the research **AI-Assisted Image Analysis for Pili Leaf (Canarium ovatum) Diseases**
(Frayna, Mendoza, Morada & Reolo · STEM 4 · Mary's Child Science Oriented School, Daraga, Albay).

> **SOP 1.** How does PiliCheck operate in terms of: a. User Interface (UI); b. User Experience (UX)?

Every submitted response is emailed to **basty15frayna@gmail.com** as a neat table. You can also log responses to Google Sheets (optional, see below).

---

## 1. Put it on GitHub Pages (about 5 minutes)

1. Sign in at **github.com** and click **New repository**.
   - Name: `pilicheck-survey`
   - Visibility: **Public** (GitHub Pages on free accounts needs a public repo)
   - Click **Create repository**.
2. Click **uploading an existing file**, then drag in `index.html`, `README.md` and `google-apps-script.gs`. Click **Commit changes**.
3. Go to **Settings → Pages**.
   - Source: **Deploy from a branch**
   - Branch: `main` / folder `/ (root)`, then click **Save**.
4. Wait 1–2 minutes and refresh. Your survey link will appear, like:
   `https://YOUR-USERNAME.github.io/pilicheck-survey/`

## 2. Activate email delivery (do this BEFORE sharing the link)

Responses are sent through **FormSubmit.co**, which is free and needs no account. It only needs to be activated once:

1. Open your GitHub Pages link and answer the survey yourself as a test. Submit it.
   (Test it from the live GitHub link, not by opening the file on your computer. FormSubmit does not work from a local file.)
2. Check **basty15frayna@gmail.com** (also the **Spam/Promotions** folder) for an email from FormSubmit titled *"Action Required: Activate FormSubmit"*.
3. Click **Activate Form**.
4. Submit one more test response. You should receive it as an email with a table of answers.

**Recommended, to hide your email from the page source:** after activating, FormSubmit sends you a random alias (something like `a1b2c3d4e5...`). In `index.html`, replace
```js
email: "basty15frayna@gmail.com",
```
with
```js
email: "THE-RANDOM-STRING-FROM-FORMSUBMIT",
```
and commit. Responses still go to your Gmail.

> Test responses: delete them from your inbox (or mark them) so they aren't counted in your data.

### Respondent offline?
If someone submits with no internet, their answers are **saved in that browser** and sent automatically the next time the page is opened online. A small orange note at the bottom shows any responses still waiting.

## 3. Optional: also collect responses in Google Sheets

Tallying many emails by hand is slow. To get every response as a spreadsheet row (easy weighted means):

1. Create a Google Sheet → **Extensions → Apps Script**.
2. Paste everything from `google-apps-script.gs` and save.
3. **Deploy → New deployment → Web app** · Execute as **Me** · Access **Anyone** → Deploy → authorize.
4. Copy the Web app URL and paste it in `index.html`:
   ```js
   sheetsWebAppUrl: "https://script.google.com/macros/s/XXXX/exec",
   ```
5. Commit. Each response now goes to your email **and** to a "Responses" tab in the Sheet.

---

## 4. The research instrument (for your Chapter 3 / Appendix)

**Respondents:** IT professionals with 4–5 years of professional experience who have used or tested PiliCheck.

**Scope note:** PiliCheck's main function (pili leaf disease detection) is not yet functional. Respondents are told this on the first screen and at the start of Parts II and III, and evaluate only the app's user interface and user experience, not detection accuracy. The survey only lets respondents continue if they answer **Yes** to having used PiliCheck and **4–5 years** for IT experience.

**Part I: Respondent Profile.** Used/tested PiliCheck (Yes/No), name (optional), sex, age, current role/specialization, years of professional IT experience, device used to evaluate the app.

**Scale (Parts II–III):** 5-point Likert: 5 Strongly Agree · 4 Agree · 3 Neutral · 2 Disagree · 1 Strongly Disagree

**Part II: User Interface (UI)**

| Code | Indicator | Statement |
|---|---|---|
| UI1 | Visual Design & Aesthetics | The visual design (color scheme, icons, and imagery) is attractive and appropriate to the app's purpose. |
| UI2 | Visual Design & Aesthetics | The interface follows a minimalist design, with no irrelevant or unnecessary elements. |
| UI3 | Layout & Navigation | The screen layout is well organized, with a clear visual hierarchy. |
| UI4 | Layout & Navigation | Navigation between the app's screens and menus is intuitive and predictable. |
| UI5 | Layout & Navigation | Interactive elements (buttons and controls) are appropriately sized and placed for touch input. |
| UI6 | Consistency & Standards | Design elements (typography, colors, button styles, and icons) are consistent across all screens. |
| UI7 | Consistency & Standards | The interface follows established mobile platform conventions (e.g., Android or iOS design guidelines). |
| UI8 | Readability & Clarity | Text is legible, with adequate font size and color contrast. |
| UI9 | Readability & Clarity | Labels, icons, and instructions are clear and unambiguous. |
| UI10 | Feedback & System Status | The interface gives clear visual feedback on user actions (e.g., button presses, screen transitions, and loading states). |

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
| UX9 | Overall Satisfaction | Overall, PiliCheck provides a positive and satisfying user experience. |
| UX10 | Overall Satisfaction | Overall, PiliCheck meets the standards of a well-designed mobile application. |

Optional comment boxes at the end: comments on the UI, comments on the UX.

## 5. Scoring & interpretation

Use the **weighted mean** for each item, each indicator, and each part (UI and UX):

  WM = Σ(f × w) / N  (f = number of respondents who chose a rating, w = rating 1–5, N = total respondents)

| Mean range | Verbal description | Interpretation |
|---|---|---|
| 4.21 – 5.00 | Strongly Agree | Excellent / Very Highly Acceptable |
| 3.41 – 4.20 | Agree | Very Good / Highly Acceptable |
| 2.61 – 3.40 | Neutral | Good / Moderately Acceptable |
| 1.81 – 2.60 | Disagree | Fair / Slightly Acceptable |
| 1.00 – 1.80 | Strongly Disagree | Poor / Not Acceptable |

Each email already shows that respondent's **UI mean** and **UX mean**. If you use Google Sheets, `=AVERAGE(M:M)` on a column gives the item mean across all respondents.

**Before the real survey:** have your research adviser check the questions (content validation), and if your school requires it, pilot the survey with a few IT professionals and compute Cronbach's alpha for reliability.

## Editing the questions
All questions are at the top of the `<script>` section in `index.html` (`PROFILE`, `UI_GROUPS`, `UX_GROUPS`). To change who may answer (e.g., also allow 'More than 5 years'), edit `allowedExperience` in `CONFIG`. Edit the text, commit, and GitHub Pages updates in about a minute. If you add or remove items and use Google Sheets, update `HEADERS` in `google-apps-script.gs` to match.
