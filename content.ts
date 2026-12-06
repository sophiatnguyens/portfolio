// All the words on the site live in this file.
// Edit the text here, save, and the site updates.
// To add a screenshot or GIF: put the file in the `public` folder,
// then set `image` on that project to its name, like "/careloop.gif".
// Videos (.mp4) work too and stay sharper than GIFs.

export type Job = {
  dates: string;
  title: string;
  org: string;
  summary: string;
  tools: string;
  color: "pink" | "green";
};

export type Project = {
  name: string;
  label: string;
  summary: string;
  bullets: { lead: string; text: string }[];
  stack: string[];
  links: { text: string; href?: string }[];
  image?: string;
  placeholder: string;
  privateNote?: string; // shown in place of a screenshot for work you can't share

};

export const site = {
  name: "Sophia Nguyen",
  ribbon:
    "★ sophia nguyen ★ software engineer ★ uc berkeley ★ data science + cognitive science ★",
  status: "seeking summer 2027 SWE internships",
  email: "sophiatnguyens@gmail.com",
  linkedin: "https://www.linkedin.com/in/sophiatnguyens",
  github: "https://github.com/sophiatnguyens",
  resume: "", // put your resume PDF in `public` and write "/resume.pdf" here
  photo: "", // put your photo in `public` and write "/photo.jpg" here
};

export const idCard = [
  { label: "NAME", value: "Sophia Nguyen" },
  { label: "SCHOOL", value: "UC Berkeley" },
  { label: "MAJORS", value: "Data Science + Cognitive Science" },
  { label: "CLASS", value: "May 2028" },
];

export const about = {
  paragraphs: [
    "I'm a software engineer studying Data Science and Cognitive Science at UC Berkeley. I build full-stack web and mobile apps, mostly in React, TypeScript and Node.js. I've built production frontends at CloudTCP.ai and Behn Meyer, and I fix bugs in a campus app with 20K+ downloads.",
    "My favorite problems sit between the system and the person using it: real-time sync, interactive maps, role-based access, and interfaces for people who are new to technology. With my research in Alzheimer's and the elderly, I found a passion in technology for aging, dementia and care coordination.",
  ],
  coursework: [
    "Data Structures & Algorithms",
    "Discrete Math",
    "Linear Algebra",
    "Multivariable Calculus",
  ],
  stats: [
    { number: "3", label: "engineering roles" },
    { number: "2", label: "research roles" },
    { number: "20K+", label: "downloads on the app I work on" },
  ],
  funFacts: [
    "My cat is a Persian calico mix (she's the cat on my ID card).",
    "I hold an IRS VITA tax certification.",
    "I can't bend my pinky finger at all",
  ],
};

export const experience: Job[] = [
  {
    dates: "JUL 2026 – PRESENT",
    title: "Software Engineer",
    org: "CloudTCP.ai (Traffic Patterns)",
    summary:
      "Sole UI engineer on a 15-person team. Built the React/TypeScript frontend for an AI platform that generates traffic control plans from satellite imagery, including an interactive MapLibre GL map with 3 work-zone selection modes.",
    tools: "React · TypeScript · Vite · MapLibre GL · Figma",
    color: "pink",
  },
  {
    dates: "FEB 2026 – PRESENT",
    title: "Software Engineer",
    org: "ASUC Office of the CTO",
    summary:
      "Fix UI and interaction bugs in a campus app with 20K+ downloads and about 2K monthly active users. Led product marketing for a library occupancy site whose launch reached 45K+ Instagram views, and wrote the prompts and guardrails for its live LLM chatbot.",
    tools: "Swift · Firestore · LLM prompting",
    color: "green",
  },
  {
    dates: "MAR 2026 – AUG 2026",
    title: "Frontend Software Engineer",
    org: "Behn Meyer Group",
    summary:
      "Built about 15 screens of an iOS and Android app on a 10-person team, with role-based navigation and access control, and photo upload and delivery tracking connected to AWS endpoints.",
    tools: "React Native · Expo · TypeScript · AWS",
    color: "green",
  },
  {
    dates: "SEP 2025 – PRESENT",
    title: "AI & Data Research Assistant",
    org: "UC Berkeley School of Social Welfare",
    summary:
      "Analyzed 200+ healthcare claims datasets for a federally funded AI tool that helps patients appeal denied insurance claims. Built a Python pipeline with OpenAI Whisper to transcribe and speaker-label user interviews.",
    tools: "Python · pandas · OpenAI Whisper",
    color: "pink",
  },
  {
    dates: "JUL 2026 – OCT 2026",
    title: "Research Intern",
    org: "UCSF Raj Lab",
    summary:
      "Adapted a published U-Net codebase to predict Alzheimer's disease progression from MRI and tau-PET scans, building a variational autoencoder. Set up a remote Linux GPU cluster environment for ~16GB of imaging data.",
    tools: "Python · PyTorch · Linux · SSH",
    color: "pink",
  },
];

export const projects: Project[] = [
  {
    name: "CareLoop",
    label: "FULL-STACK · DEPLOYED",
    summary:
      "A real-time medication check-in system for nursing facilities. The server notices when a resident misses a check-in and alerts nurses by urgency, so residents who don't speak up still get noticed.",
    bullets: [
      {
        lead: "Real-time sync:",
        text: "three React clients (kitchen, resident, nurse) each hold a WebSocket connection; actions go over REST, and the server broadcasts a full snapshot after every change so all clients stay consistent.",
      },
      {
        lead: "Event-sourced backend:",
        text: "an append-only event log in SQLite, one pure reducer shared by server and clients, and each action plus alert detection committed in a single transaction.",
      },
      {
        lead: "Server-side detection:",
        text: "30 minutes after a tray is delivered with no check-in, the server nudges the nurse, who can respond, snooze or confirm.",
      },
      {
        lead: "Tested:",
        text: "Vitest covers status transitions, nudge detection, the service layer on an in-memory database, and the API, which rejects invalid actions with 400, 404 or 409.",
      },
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "WebSockets", "SQLite", "Vitest"],
    links: [
      { text: "view on github →", href: "https://github.com/sophiatnguyens/careloop" },
      { text: "live demo →", href: "https://careloop-c3oc.onrender.com" },
    ],
    image: "/careloop.gif",
    placeholder: "[SCREENSHOT]",
  },
  {
    name: "CloudTCP",
    label: "WORK · CLOUDTCP.AI",
    summary:
      "The frontend of an AI platform that generates MUTCD-compliant traffic control plans from satellite imagery, replacing about 30 minutes of manual CAD drafting per plan.",
    bullets: [
      {
        lead: "Map canvas:",
        text: "an interactive MapLibre GL map with 3 work-zone selection modes (Isolated Location, Draw Zone and Full Street Closure) and a Project Locations sidebar.",
      },
      {
        lead: "Ownership:",
        text: "sole UI engineer on a 15-person, mostly ML and backend team; took the platform's UI from Figma mockups to production in React and TypeScript (Vite).",
      },
      {
        lead: "Shipped:",
        text: "my work-zone map PR was merged into main and presented to the client at the mid-semester showcase.",
      },
    ],
    stack: ["React", "TypeScript", "Vite", "MapLibre GL", "Figma"],
    links: [],
    placeholder: "[SCREENSHOT]",
    privateNote: "client project · screenshots available on request",
  },
  {
    name: "Behn Meyer app",
    label: "WORK · BEHN MEYER GROUP · 2026",
    summary:
      "A cross-platform iOS and Android app connecting farmers in Vietnam with agriculture consultants and company representatives.",
    bullets: [
      {
        lead: "Screens:",
        text: "built about 15 screens from Figma designs as reusable TypeScript components with Expo Router.",
      },
      {
        lead: "Access control:",
        text: "wrote the role-based navigation for Retailer and TCE users, with role-specific tabs and admin-only features.",
      },
      {
        lead: "AWS integration:",
        text: "photo submission (crop and invoice images) and delivery tracking with proof of delivery, connected to AWS API endpoints for uploads and status updates.",
      },
    ],
    stack: ["React Native", "Expo Router", "TypeScript", "AWS"],
    links: [],
    placeholder: "[SCREENSHOT]",
    privateNote: "client project · screenshots available on request",
  },
  {
    name: "MeowGuard",
    label: "DESKTOP APP · MACOS",
    summary:
      "A macOS menu-bar focus app. During a focus session, an animated pet closes distracting browser tabs and windows and hides distracting apps across Chrome, Safari, Arc, Edge and Brave.",
    bullets: [
      {
        lead: "OS automation:",
        text: "every 2 seconds, the Electron main process uses AppleScript (osascript) to list running apps and every open tab, then hides or quits apps and closes tabs or windows.",
      },
      {
        lead: "Smart swatting:",
        text: "a whole window closes only when every tab in it is distracting; otherwise only those tabs close. An optional gentle mode warns first and acts after a 10-second grace period.",
      },
      {
        lead: "Tested matching:",
        text: "a URL-matching module with unit tests decides which hosts and paths count as distracting.",
      },
      {
        lead: "App features:",
        text: "an SVG pet with CSS animations, a focus timer, and stats with a streak and a 7-day chart, saved as JSON in the user's app data folder.",
      },
    ],
    stack: ["Electron", "JavaScript", "Node.js", "AppleScript", "SVG + CSS animation"],
    links: [
      // add your repo here: { text: "view on github →", href: "https://github.com/sophiatnguyens/meowguard" },
    ],
    image: "/meowguard.mp4",
    placeholder: "[DEMO GIF]",
  },
];

export const toolbox = [
  {
    name: "frontend",
    items: "React · React Native · Next.js · TypeScript · JavaScript · HTML/CSS · MapLibre GL · Swift · Vite · Figma",
  },
  {
    name: "backend",
    items: "Node.js · Express · FastAPI · WebSockets · SQL · SQLite · Firebase/Firestore · AWS · Vercel",
  },
  {
    name: "data + ml",
    items: "Python · Java · PyTorch · scikit-learn · pandas · NumPy · OpenAI Whisper",
  },
  { name: "workflow", items: "Git/GitHub · GitHub Actions · Linux · Vitest" },
];

export const contact = {
  heading: "hello!",
  text: "I'm looking for software engineering internships for summer 2027. If you're hiring or want to talk about something I've built, feel free to reach out.",
};
