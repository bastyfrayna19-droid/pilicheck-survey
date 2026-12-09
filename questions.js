/* Shared by index.html (survey) and results.html (dashboard). Edit questions here only. */
const SCALE = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"];

const PROFILE = [
  { name:"tried", label:"Have you used or tested PiliCheck before answering this survey?", type:"chips", options:["Yes","No"] },
  { name:"respondent_name", label:"Name", type:"text", optional:true, placeholder:"You may leave this blank" },
  { name:"sex", label:"Sex", type:"chips", options:["Male","Female","Prefer not to say"] },
  { name:"age", label:"Age", type:"chips", options:["21–25","26–30","31–35","36–40","41 and above"] },
  { name:"role", label:"Current role / specialization", type:"chips", options:["Software Developer / Engineer","Web Developer","Mobile App Developer","UI/UX Designer","QA / Software Tester","Systems Analyst","IT Instructor / Faculty","Other IT role"] },
  { name:"it_experience", label:"Years of professional experience in IT", type:"chips", options:["Less than 1 year","1–3 years","4–5 years","6–10 years","More than 10 years"] },
  { name:"device", label:"How did you use PiliCheck?", type:"chips", options:["Installed on phone (home screen)","Phone browser","Tablet","Laptop / desktop browser"] },
];

const UI_GROUPS = [
  { title:"Visual Design & Aesthetics", items:[
    ["UI1","The visual design (color scheme, icons, and imagery) is attractive and appropriate to the app's purpose."],
    ["UI2","The interface follows a minimalist design, with no irrelevant or unnecessary elements."],
  ]},
  { title:"Layout & Navigation", items:[
    ["UI3","The screen layout is well organized, with a clear visual hierarchy."],
    ["UI4","Navigation between the app's screens and menus is intuitive and predictable."],
    ["UI5","Interactive elements (buttons and controls) are appropriately sized and placed for both touch and mouse input."],
  ]},
  { title:"Responsive Design", items:[
    ["UI6","The layout adapts well to different screen sizes and orientations (phone, tablet, and desktop)."],
  ]},
  { title:"Consistency & Standards", items:[
    ["UI7","Design elements (typography, colors, button styles, and icons) are consistent across all screens."],
    ["UI8","The interface follows established web and mobile app design conventions."],
  ]},
  { title:"Readability & Clarity", items:[
    ["UI9","Text is legible, with adequate font size and color contrast."],
    ["UI10","Labels, icons, and instructions are clear and unambiguous."],
  ]},
  { title:"Feedback & System Status", items:[
    ["UI11","The interface gives clear visual feedback on user actions (e.g., button presses, screen transitions, and loading states)."],
  ]},
];

const UX_GROUPS = [
  { title:"Ease of Use & Learnability", items:[
    ["UX1","The app is easy to use without prior training or instructions."],
    ["UX2","A new user can quickly understand how to navigate the app and where to find its features."],
  ]},
  { title:"Efficiency & Performance", items:[
    ["UX3","Common tasks in the app can be completed in a minimal number of steps."],
    ["UX4","Screens load and respond quickly to user input."],
  ]},
  { title:"Reliability & Error Handling", items:[
    ["UX5","The app runs stably, without crashes, freezes, or unexpected behavior."],
    ["UX6","The app helps prevent user mistakes and shows clear prompts or messages when needed."],
  ]},
  { title:"Clarity of Purpose", items:[
    ["UX7","The app's purpose and features are easy to understand from its interface."],
    ["UX8","The overall design and flow of the app suit its intended purpose and users."],
  ]},
  { title:"App-like Experience (PWA)", items:[
    ["UX9","PiliCheck feels like a native app rather than a website (e.g., smooth transitions, full-screen view when added to the home screen)."],
  ]},
  { title:"Overall Satisfaction", items:[
    ["UX10","Overall, PiliCheck provides a positive and satisfying user experience."],
    ["UX11","Overall, PiliCheck meets the standards of a well-designed progressive web app."],
  ]},
];

const ALL_ITEMS = [...UI_GROUPS, ...UX_GROUPS].flatMap(g => g.items);
