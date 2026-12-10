/* Starter checklist for results.html → Checklist tab (copied from the PiliCheck Research Paper Checklist).
   Loaded into the shared database once, when an admin clicks "Load starter checklist". */
const CHECKLIST_SEED = [
 {
  "id": "seed-001",
  "section": "Done so far (SOP 1)",
  "text": "Survey instrument: 22 items (UI 11, UX 11), 5-point Likert scale",
  "done": true,
  "order": 1000
 },
 {
  "id": "seed-002",
  "section": "Done so far (SOP 1)",
  "text": "Online survey and private results page",
  "done": true,
  "order": 1010
 },
 {
  "id": "seed-003",
  "section": "Done so far (SOP 1)",
  "text": "Responses from 4 IT professionals",
  "done": true,
  "order": 1020
 },
 {
  "id": "seed-004",
  "section": "Done so far (SOP 1)",
  "text": "UI results table in Word (overall 4.50)",
  "done": true,
  "order": 1030
 },
 {
  "id": "seed-005",
  "section": "Done so far (SOP 1)",
  "text": "UX results table in Word (overall 4.66)",
  "done": true,
  "order": 1040
 },
 {
  "id": "seed-006",
  "section": "Done so far (SOP 1)",
  "text": "Blank evaluation instrument in Times New Roman 12 for the appendix",
  "done": true,
  "order": 1050
 },
 {
  "id": "seed-007",
  "section": "Chapter 4 · SOP 1 · Respondent profile",
  "text": "Profile table: frequency and percentage for sex, age, role, years of IT experience, and how they used PiliCheck (counts are on the results page under Respondent profile)",
  "done": false,
  "order": 2000
 },
 {
  "id": "seed-008",
  "section": "Chapter 4 · SOP 1 · Respondent profile",
  "text": "One paragraph describing the respondents",
  "done": false,
  "order": 2010
 },
 {
  "id": "seed-009",
  "section": "Chapter 4 · SOP 1 · 1a. User Interface",
  "text": "Insert the UI table, numbered and titled",
  "done": false,
  "order": 3000
 },
 {
  "id": "seed-010",
  "section": "Chapter 4 · SOP 1 · 1a. User Interface",
  "text": "Interpretation: overall 4.50 (Strongly Agree); highest items UI2, UI5, UI8 (4.75); lowest UI7, design consistency (4.00, Agree)",
  "done": false,
  "order": 3010
 },
 {
  "id": "seed-011",
  "section": "Chapter 4 · SOP 1 · 1a. User Interface",
  "text": "Discussion: explain why, link to ISO/IEC 25010 and Nielsen's heuristics, compare with 1 or 2 similar app studies from your review of related literature",
  "done": false,
  "order": 3020
 },
 {
  "id": "seed-012",
  "section": "Chapter 4 · SOP 1 · 1b. User Experience",
  "text": "Insert the UX table, numbered and titled",
  "done": false,
  "order": 4000
 },
 {
  "id": "seed-013",
  "section": "Chapter 4 · SOP 1 · 1b. User Experience",
  "text": "Interpretation: overall 4.66 (Strongly Agree); ease of use, efficiency and app-like experience highest (4.75); UX6, UX7, UX8, UX11 lowest (4.50)",
  "done": false,
  "order": 4010
 },
 {
  "id": "seed-014",
  "section": "Chapter 4 · SOP 1 · 1b. User Experience",
  "text": "Discussion: explain why, link to ISO 9241-11 and PWA guidelines, compare with related studies",
  "done": false,
  "order": 4020
 },
 {
  "id": "seed-015",
  "section": "Chapter 4 · SOP 1 · Tying SOP 1 together",
  "text": "Summary table: UI 4.50, UX 4.66, combined 4.58 (all 22 items)",
  "done": false,
  "order": 5000
 },
 {
  "id": "seed-016",
  "section": "Chapter 4 · SOP 1 · Tying SOP 1 together",
  "text": "Screenshots of the main screens with a short description of how PiliCheck works, since the SOP asks how it operates",
  "done": false,
  "order": 5010
 },
 {
  "id": "seed-017",
  "section": "Chapter 4 · SOP 1 · Tying SOP 1 together",
  "text": "Implication paragraph: what the ratings mean for PiliCheck",
  "done": false,
  "order": 5020
 },
 {
  "id": "seed-018",
  "section": "Chapter 4 · SOP 1 · Tying SOP 1 together",
  "text": "Limitations: only 4 respondents; disease detection was not working and was not evaluated",
  "done": false,
  "order": 5030
 },
 {
  "id": "seed-019",
  "section": "Chapter 4 · Farmers' Evaluation",
  "text": "Match each SOP in Chapter 1 to its respondent group: IT professionals or farmers",
  "done": false,
  "order": 6000
 },
 {
  "id": "seed-020",
  "section": "Chapter 4 · Farmers' Evaluation",
  "text": "Collect the farmers' ratings, then make a farmer profile table (frequency and percentage): age, years of pili farming, address, smartphone familiarity",
  "done": false,
  "order": 6010
 },
 {
  "id": "seed-021",
  "section": "Chapter 4 · Farmers' Evaluation",
  "text": "Fix the farmer rating scale: it shows 5, 4, 2, 1 (no 3). Either add 3 (Neutral) or renumber to a 4-point scale (4, 3, 2, 1) with its own ranges: 3.26–4.00, 2.51–3.25, 1.76–2.50, 1.00–1.75",
  "done": false,
  "order": 6020
 },
 {
  "id": "seed-022",
  "section": "Chapter 4 · Farmers' Evaluation",
  "text": "Weighted mean table, interpretation and discussion for each part: Usability, Usefulness, Acceptability",
  "done": false,
  "order": 6030
 },
 {
  "id": "seed-023",
  "section": "Chapter 4 · Farmers' Evaluation",
  "text": "Only if an SOP covers detection accuracy: accuracy, precision, recall and a confusion matrix of the model",
  "done": false,
  "order": 6040
 },
 {
  "id": "seed-024",
  "section": "Chapter 4 · Farmers' Evaluation",
  "text": "Present the SOPs in Chapter 4 in the same order and wording as Chapter 1",
  "done": false,
  "order": 6050
 },
 {
  "id": "seed-025",
  "section": "Chapter 3 · Methodology updates",
  "text": "Respondents, two groups: (1) 4 IT professionals, purposive sampling, any experience level, required to have used PiliCheck first; (2) pili farmers, with their number, location and how they were chosen",
  "done": false,
  "order": 7000
 },
 {
  "id": "seed-026",
  "section": "Chapter 3 · Methodology updates",
  "text": "Instruments, two surveys: the IT professionals' UI/UX questionnaire (22 items, adapted from ISO/IEC 25010, ISO 9241-11, Nielsen's heuristics and PWA guidelines) and the Farmer's Evaluation (Usability, Usefulness, Acceptability)",
  "done": false,
  "order": 7010
 },
 {
  "id": "seed-027",
  "section": "Chapter 3 · Methodology updates",
  "text": "Validation: name who checked each survey's questions and when",
  "done": false,
  "order": 7020
 },
 {
  "id": "seed-028",
  "section": "Chapter 3 · Methodology updates",
  "text": "Reliability: report Cronbach's alpha (0.70 or higher) for each survey if a pilot was done; if not, state it as a limitation",
  "done": false,
  "order": 7030
 },
 {
  "id": "seed-029",
  "section": "Chapter 3 · Methodology updates",
  "text": "Data gathering, IT professionals: online survey link sent through Messenger; respondents tried pilicheck.vercel.app first; disease detection excluded; dates of collection",
  "done": false,
  "order": 7040
 },
 {
  "id": "seed-030",
  "section": "Chapter 3 · Methodology updates",
  "text": "Data gathering, farmers: how the survey was given (printed or in person), where, and dates",
  "done": false,
  "order": 7050
 },
 {
  "id": "seed-031",
  "section": "Chapter 3 · Methodology updates",
  "text": "Statistical treatment: frequency, percentage, weighted mean (WM = Σfw / N); the 5-point interpretation scale (Pimentel, 2010; Joshi et al., 2015), plus the farmers' scale if it differs; 3.41 and above counted as acceptable on the 5-point scale",
  "done": false,
  "order": 7060
 },
 {
  "id": "seed-032",
  "section": "Chapter 3 · Methodology updates",
  "text": "Ethical considerations for both groups: voluntary participation, informed consent, confidentiality under RA 10173, respondents kept anonymous in the paper",
  "done": false,
  "order": 7070
 },
 {
  "id": "seed-033",
  "section": "Chapter 5 · Summary, Conclusions, Recommendations",
  "text": "Summary of findings: one point per SOP with its numbers (SOP 1, IT professionals: UI 4.50, UX 4.66, both Strongly Agree; farmers: Usability, Usefulness, Acceptability)",
  "done": false,
  "order": 8000
 },
 {
  "id": "seed-034",
  "section": "Chapter 5 · Summary, Conclusions, Recommendations",
  "text": "Conclusions: answer each SOP in one or two sentences, without repeating the tables",
  "done": false,
  "order": 8010
 },
 {
  "id": "seed-035",
  "section": "Chapter 5 · Summary, Conclusions, Recommendations",
  "text": "Recommendation: standardize fonts, colors and button styles across screens (UI7, lowest UI item at 4.00)",
  "done": false,
  "order": 8020
 },
 {
  "id": "seed-036",
  "section": "Chapter 5 · Summary, Conclusions, Recommendations",
  "text": "Recommendation: strengthen error prompts and in-app guidance (UX6, 4.50)",
  "done": false,
  "order": 8030
 },
 {
  "id": "seed-037",
  "section": "Chapter 5 · Summary, Conclusions, Recommendations",
  "text": "Recommendation: complete the disease detection feature and evaluate it in a follow-up study",
  "done": false,
  "order": 8040
 },
 {
  "id": "seed-038",
  "section": "Chapter 5 · Summary, Conclusions, Recommendations",
  "text": "Recommendation: include respondents' open-ended suggestions, kept anonymous",
  "done": false,
  "order": 8050
 },
 {
  "id": "seed-039",
  "section": "Chapter 5 · Summary, Conclusions, Recommendations",
  "text": "Recommendation for future researchers: more respondents in both groups",
  "done": false,
  "order": 8060
 },
 {
  "id": "seed-040",
  "section": "Front matter, references and appendices",
  "text": "Abstract: add the results of both groups and the main conclusions",
  "done": false,
  "order": 9000
 },
 {
  "id": "seed-041",
  "section": "Front matter, references and appendices",
  "text": "List of tables: number every table in order",
  "done": false,
  "order": 9010
 },
 {
  "id": "seed-042",
  "section": "Front matter, references and appendices",
  "text": "References in APA 7: Pimentel (2010), Joshi et al. (2015), ISO/IEC 25010 (2011), ISO 9241-11 (2018), Nielsen (1994), WCAG 2.1; check each against its original",
  "done": false,
  "order": 9020
 },
 {
  "id": "seed-043",
  "section": "Front matter, references and appendices",
  "text": "Appendix: IT professionals' evaluation instrument (the Word file already made)",
  "done": false,
  "order": 9030
 },
 {
  "id": "seed-044",
  "section": "Front matter, references and appendices",
  "text": "Appendix: Farmer's Evaluation instrument",
  "done": false,
  "order": 9040
 },
 {
  "id": "seed-045",
  "section": "Front matter, references and appendices",
  "text": "Appendix: letters of request or consent forms for both groups",
  "done": false,
  "order": 9050
 },
 {
  "id": "seed-046",
  "section": "Front matter, references and appendices",
  "text": "Appendix: survey link and screenshots of the online survey",
  "done": false,
  "order": 9060
 },
 {
  "id": "seed-047",
  "section": "Front matter, references and appendices",
  "text": "Appendix: raw data from both groups (IT: Export CSV on the results page)",
  "done": false,
  "order": 9070
 },
 {
  "id": "seed-048",
  "section": "Front matter, references and appendices",
  "text": "Appendix: validation sheets, if the instruments were validated",
  "done": false,
  "order": 9080
 },
 {
  "id": "seed-049",
  "section": "Front matter, references and appendices",
  "text": "Appendix: screenshots of PiliCheck",
  "done": false,
  "order": 9090
 },
 {
  "id": "seed-050",
  "section": "Front matter, references and appendices",
  "text": "Appendix: researchers' curriculum vitae",
  "done": false,
  "order": 9100
 },
 {
  "id": "seed-051",
  "section": "Final check before submission",
  "text": "Every number in the text matches its table",
  "done": false,
  "order": 10000
 },
 {
  "id": "seed-052",
  "section": "Final check before submission",
  "text": "Table numbers, titles and legends are consistent",
  "done": false,
  "order": 10010
 },
 {
  "id": "seed-053",
  "section": "Final check before submission",
  "text": "The same scale labels are used everywhere, including Neutral",
  "done": false,
  "order": 10020
 },
 {
  "id": "seed-054",
  "section": "Final check before submission",
  "text": "SOP wording is identical in Chapters 1, 4 and 5",
  "done": false,
  "order": 10030
 },
 {
  "id": "seed-055",
  "section": "Final check before submission",
  "text": "No respondent names appear in the paper; test responses are deleted from the results page",
  "done": false,
  "order": 10040
 },
 {
  "id": "seed-056",
  "section": "Final check before submission",
  "text": "Font, spacing and margins follow your school's format",
  "done": false,
  "order": 10050
 },
 {
  "id": "seed-057",
  "section": "Final check before submission",
  "text": "Adviser has reviewed the full draft",
  "done": false,
  "order": 10060
 }
];
