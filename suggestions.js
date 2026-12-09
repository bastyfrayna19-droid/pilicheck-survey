/* What each item's rating suggests, used on results.html.
   hi  = weighted mean 4.21–5.00 (Strongly Agree): a strength
   mid = 3.41–4.20 (Agree): good, with minor improvements
   lo  = 1.00–3.40 (Neutral or lower): needs improvement
   Edit the wording freely. */
const SUGGEST = {
  UI1: {
    hi:  "Respondents find the visual design attractive and fitting. Keep the current color scheme, icons, and imagery as PiliCheck's visual identity.",
    mid: "The visual design is accepted but not outstanding. Refine the color palette and icon set for a more polished, cohesive look.",
    lo:  "The visual design is not convincing respondents. Revisit the color scheme, icons, and imagery so they look professional and suit an agricultural app.",
  },
  UI2: {
    hi:  "Screens feel clean and focused. Keep new features from adding clutter.",
    mid: "Screens are mostly clean, but some may carry extra elements. Remove or tuck away anything that doesn't support the main task.",
    lo:  "Screens feel cluttered. Strip each screen back to its essential content and actions.",
  },
  UI3: {
    hi:  "The layout and visual hierarchy work well. Use the same structure as a template for future screens.",
    mid: "The layout is acceptable. Strengthen the hierarchy with clearer headings, spacing, and emphasis on the primary action.",
    lo:  "The layout feels disorganized. Rework spacing, grouping, and heading sizes so the most important content stands out first.",
  },
  UI4: {
    hi:  "Navigation is intuitive. Keep the menu structure and labels stable as the app grows.",
    mid: "Navigation works but could be clearer. Make the current location obvious and keep a consistent way back to the home screen.",
    lo:  "Users find navigation confusing. Simplify the menu, use a persistent navigation bar, and test the flow with first-time users.",
  },
  UI5: {
    hi:  "Buttons and controls are easy to hit with both touch and mouse.",
    mid: "Controls are usable, but some may be small or close together. Aim for touch targets of at least 44×44 px with enough spacing.",
    lo:  "Controls are hard to tap or click accurately. Enlarge buttons to at least 44×44 px and add space between them.",
  },
  UI6: {
    hi:  "The layout adapts well across phone, tablet, and desktop.",
    mid: "Responsive behavior is acceptable. Check tablet and landscape layouts for awkward spacing or stretched elements.",
    lo:  "The layout breaks on some screen sizes. Test on phone, tablet, and desktop, and fix overflowing, stretched, or cut-off content.",
  },
  UI7: {
    hi:  "Design elements are consistent. Record them in a simple style guide to keep it that way.",
    mid: "The design is mostly consistent, with some variation. Standardize fonts, colors, and button styles across all screens.",
    lo:  "Design elements vary between screens. Define one set of colors, fonts, and button styles and apply it everywhere.",
  },
  UI8: {
    hi:  "The interface follows familiar web and app conventions, so users know what to expect.",
    mid: "The interface is mostly conventional. Align the remaining custom controls and gestures with common Android, iOS, and web patterns.",
    lo:  "Some patterns feel unfamiliar. Replace custom controls with standard ones that users already know.",
  },
  UI9: {
    hi:  "Text is easy to read.",
    mid: "Text is readable but could be better. Increase body text size or contrast, especially for use outdoors.",
    lo:  "Text is hard to read. Increase font sizes and meet WCAG contrast guidelines (at least 4.5:1 for body text).",
  },
  UI10: {
    hi:  "Labels, icons, and instructions are clear.",
    mid: "Labels are mostly clear. Add text labels to icon-only buttons and simplify the wording of instructions.",
    lo:  "Labels and icons are confusing. Pair every icon with a text label and rewrite instructions in plain language.",
  },
  UI11: {
    hi:  "The app gives clear feedback on user actions and loading.",
    mid: "Feedback is present but could be stronger. Add pressed states, loading indicators, and confirmations where they are missing.",
    lo:  "Users can't tell what the app is doing. Add visible pressed states, loading spinners or progress bars, and success or error messages.",
  },

  UX1: {
    hi:  "Respondents find PiliCheck easy to use without guidance.",
    mid: "The app is generally easy to use, with a small learning curve. Add short hints or a first-launch walkthrough.",
    lo:  "The app is hard to use without help. Add onboarding, simplify the main flow, and run usability tests with new users.",
  },
  UX2: {
    hi:  "New users quickly find their way around the app.",
    mid: "The app is learnable, but some features are hard to find. Make key features more visible from the home screen.",
    lo:  "New users struggle to find features. Reorganize the home screen around the main tasks and add a brief tour.",
  },
  UX3: {
    hi:  "Tasks take few steps. Keep the flow short as features are added.",
    mid: "Some tasks have extra steps. Remove unnecessary screens or confirmations.",
    lo:  "Tasks take too many steps. Map each main task and cut the steps that don't add value.",
  },
  UX4: {
    hi:  "Screens load and respond quickly.",
    mid: "Performance is acceptable. Optimize images and scripts, and cache assets with the service worker to speed up loading.",
    lo:  "The app feels slow. Run a Lighthouse performance audit, compress images, reduce JavaScript, and cache assets with the service worker.",
  },
  UX5: {
    hi:  "The app runs reliably.",
    mid: "The app is mostly stable, with occasional issues. Collect reproduction steps from testers and fix the reported bugs.",
    lo:  "Stability problems hurt the experience. Prioritize fixing crashes and freezes before adding new features.",
  },
  UX6: {
    hi:  "The app guides users well and helps them avoid mistakes.",
    mid: "Guidance is adequate. Add input validation and clearer messages at the points where users may go wrong.",
    lo:  "Users make avoidable mistakes. Add validation, confirmations for important actions, and specific error messages that explain how to fix the problem.",
  },
  UX7: {
    hi:  "The app's purpose is clear from its interface.",
    mid: "The purpose is mostly clear. Add a short description on the home screen explaining what PiliCheck does.",
    lo:  "Users are unsure what the app is for. State its purpose clearly on the first screen and name features by what they do.",
  },
  UX8: {
    hi:  "The design and flow suit the app's purpose and its intended users.",
    mid: "The fit is good overall. Review the flow with the intended users (pili farmers) to adjust wording and steps.",
    lo:  "The design does not fit its users well. Redesign the flow around how pili farmers would actually use the app in the field.",
  },
  UX9: {
    hi:  "PiliCheck feels like a native app. Keep the web app manifest, icons, and full-screen display mode.",
    mid: "PiliCheck feels partly app-like. Check the web app manifest (icons, theme color, standalone display) and add smoother transitions.",
    lo:  "PiliCheck still feels like a website. Complete the web app manifest, use standalone display mode, offer an install prompt, and smooth out page transitions.",
  },
  UX10: {
    hi:  "Respondents are highly satisfied with the overall experience.",
    mid: "Respondents are satisfied, with room to improve. Address the lowest-rated items to raise overall satisfaction.",
    lo:  "Satisfaction is low. Focus on the lowest-rated items, then retest with IT professionals after the changes.",
  },
  UX11: {
    hi:  "Respondents consider PiliCheck a well-designed progressive web app.",
    mid: "PiliCheck meets most expectations for a PWA. Check installability in the browser's developer tools and address the Lighthouse audit recommendations.",
    lo:  "PiliCheck falls short of expectations for a PWA. Fix installability, offline support, and performance issues, using the browser's developer tools and a Lighthouse audit.",
  },
};

const TIERS = {
  hi:  { label: "Strength", cls: "t-hi" },
  mid: { label: "Minor improvement", cls: "t-mid" },
  lo:  { label: "Needs improvement", cls: "t-lo" },
};
const tierOf = wm => (wm >= 4.21 - 1e-9 ? "hi" : wm >= 3.41 - 1e-9 ? "mid" : "lo");
