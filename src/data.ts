import panelCollab from "./assets/panel-collab.jpg";
import panelDashboard from "./assets/panel-dashboard.jpg";
import panelSniffer from "./assets/panel-sniffer.jpg";
import arcadeCabinet from "./assets/arcade-cabinet.jpg";

export const IMAGES = { panelCollab, panelDashboard, panelSniffer, arcadeCabinet };

/* ---------------- navigation ---------------- */
export const NAV = [
  { path: "/", label: "Front Page" },
  { path: "/about", label: "About" },
  { path: "/skills", label: "Skills" },
  { path: "/projects", label: "Projects" },
  { path: "/games", label: "Games Page" },
  { path: "/achievements", label: "Achievements" },
  { path: "/contact", label: "Classifieds" },
];

/* ---------------- ticker ---------------- */
export const TICKER = [
  "1st place — CodeMate Hackathon",
  "50,000+ records analyzed",
  "78% ML model accuracy",
  "CDAC bug bounty researcher",
  "1,000+ packets/sec captured",
  "Fluent in 2 languages, learning 2 more",
  "Deadline Dash now playable on the Games Page",
  "Open to internships — see Classifieds",
];

/* ---------------- skills ---------------- */
export type Dept = {
  dept: string;
  title: string;
  blurb: string;
  chips: string[];
  meter: number;
  clearance: string;
  sfx: string;
  icon: string;
};

export const DEPARTMENTS: Dept[] = [
  {
    dept: "The Copy Desk",
    title: "Languages",
    blurb: "Five tongues, one keyboard. Everything gets written twice if it matters.",
    chips: ["Python", "JavaScript", "Java", "C++", "SQL"],
    meter: 88,
    clearance: "Level 4 — Edits others' code without flinching",
    sfx: "TYPE!",
    icon: "✎",
  },
  {
    dept: "The Front Page",
    title: "Frontend",
    blurb: "Above the fold and pixel-accountable. If it renders, she laid it out.",
    chips: ["React.js", "HTML5", "CSS3", "Monaco Editor API"],
    meter: 84,
    clearance: "Level 4 — Ships responsive on the first try (mostly)",
    sfx: "POP!",
    icon: "▦",
  },
  {
    dept: "The Wire Room",
    title: "Backend",
    blurb: "Where the real news travels. Sockets hot, endpoints RESTful.",
    chips: ["Node.js", "Express.js", "Socket.IO", "REST APIs"],
    meter: 82,
    clearance: "Level 4 — Realtime sync under 100ms",
    sfx: "ZAP!",
    icon: "⚡",
  },
  {
    dept: "The Archives",
    title: "Data & Analytics",
    blurb: "Every record catalogued, every inconsistency flagged for questioning.",
    chips: ["MongoDB", "Power BI", "Excel", "ETL Pipelines"],
    meter: 86,
    clearance: "Level 4 — 50,000 rows, zero dropped",
    sfx: "CRUNCH!",
    icon: "▤",
  },
  {
    dept: "The Predictions Bureau",
    title: "Machine Learning",
    blurb: "Tomorrow's headlines, modeled today. 78% accuracy and climbing.",
    chips: ["Scikit-learn", "Pandas", "NumPy", "Random Forest", "KNN"],
    meter: 78,
    clearance: "Level 3 — Sources confirm: the model is learning",
    sfx: "PING!",
    icon: "◎",
  },
  {
    dept: "The Investigations Unit",
    title: "Networking & Security",
    blurb: "Follows the packets wherever they go. Asks the DNS rude questions.",
    chips: ["Scapy", "TCP/IP", "Packet Analysis", "Deep Packet Inspection"],
    meter: 80,
    clearance: "Level 4 — CDAC-verified bug bounty researcher",
    sfx: "SNIFF!",
    icon: "🔍",
  },
  {
    dept: "The Printing Press",
    title: "Dev Tools",
    blurb: "The machinery that gets the edition out the door at midnight.",
    chips: ["Git", "GitHub", "VS Code", "Linux", "PyQt", "OpenCV"],
    meter: 85,
    clearance: "Level 4 — Has never lost work to a bad merge. Yet.",
    sfx: "CLANK!",
    icon: "⚙",
  },
];

/* ---------------- projects ---------------- */
export type Project = {
  slug: string;
  num: string;
  burst: string;
  tag: string;
  title: string;
  deck: string;
  date: string;
  beat: string;
  image: string;
  caption: string;
  pull: string;
  body: string[];
  bullets: string[];
  dossier: { label: string; value: string }[];
  stats: { big: string; small: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "collab-editor",
    num: "Panel 1 of 3",
    burst: "SYNC!",
    tag: "Sub-100ms sync!",
    title: "Real-Time Collaborative Code Editor",
    deck: "Two cursors, one document, zero lag — the scoop on how a dorm-room build learned to sync faster than a newsroom telex.",
    date: "Jan 2025",
    beat: "Software · Full-Stack",
    image: panelCollab,
    caption: "ARTIST'S RENDERING — Two editors, one truth. Lightning optional but frequent.",
    pull: "“We stopped emailing .zip files of code like it was 2004. The document just… follows everyone.”",
    body: [
      "CHANDIGARH — It began, as most newsroom scandals do, with a group project. Files were passed around like contraband, overwritten in the night, and nobody could say for certain whose version was the real one. Suhani's answer was to build the wire service herself: a full-stack collaborative code editor where every keystroke lands on every screen in under a hundred milliseconds.",
      "The frontend is React wrapped around the Monaco Editor — the same engine behind VS Code — with syntax highlighting, auto-completion, and a debounced state sync that keeps traffic lean without dropping a single character. Below it, a Node and Express server runs Socket.IO rooms guarded by JWT authentication, so only invited reporters make it onto the floor, and presence tracking shows exactly who is typing, lurking, or about to delete line 42.",
      "The back-of-house work is where the story gets technical. MongoDB indexes were tuned until document queries ran 35% faster, and conflict windows were squeezed so tight that two people hammering the same function produce one clean result, not a merge scar. Sources close to the project — i.e., her teammates — confirm collaboration has never been this suspiciously pleasant.",
    ],
    bullets: [
      "Full-stack multi-user editor with live syncing across clients — React, Node/Express, Socket.IO.",
      "Monaco Editor integration with syntax highlighting, auto-completion, and debounced state sync.",
      "JWT-authenticated rooms with presence tracking; MongoDB indexing cut query time by 35%.",
    ],
    dossier: [
      { label: "Stack", value: "React · Monaco · Node · Express · Socket.IO" },
      { label: "Database", value: "MongoDB (indexed rooms & presence)" },
      { label: "Auth", value: "JWT room tokens" },
      { label: "Latency", value: "< 100ms keystroke-to-screen" },
    ],
    stats: [
      { big: "<100ms", small: "sync latency" },
      { big: "35%", small: "faster queries" },
      { big: "0", small: "zip files emailed" },
    ],
  },
  {
    slug: "sales-dashboard",
    num: "Panel 2 of 3",
    burst: "CRUNCH!",
    tag: "50K+ records!",
    title: "E-Commerce Sales Dashboard",
    deck: "An end-to-end exposé of fifty thousand transactions — the ETL that caught a 12% lie, and the five segments quietly running the whole shop.",
    date: "Jan 2026",
    beat: "Data · Analytics · BI",
    image: panelDashboard,
    caption: "ARTIST'S RENDERING — Every record interrogated. The pie chart confessed.",
    pull: "“Twelve percent of the numbers were quietly lying. The pipeline caught them in the act.”",
    body: [
      "CHANDIGARH — Fifty thousand transactions walked into a database, and somebody had to ask them hard questions. That somebody was Suhani, whose end-to-end analytics pipeline took a raw, unreliable e-commerce ledger and turned it into a Power BI newsroom that reports eight KPIs without blinking.",
      "The investigation started in SQL: CTEs for structure, window functions for running totals and rankings, joins to tie orders to customers to time itself. But the raw data had an alibi problem — a 12% inconsistency rate between systems. A Python/Pandas ETL process was brought in to normalize, deduplicate, and reconcile, and the numbers finally stopped contradicting themselves on the stand.",
      "The headline finding? An RFM and cohort analysis that unmasked the top five customer segments driving 68% of all revenue — the whales the business never knew it had. The dashboard now opens every morning like a front page: revenue up top, retention below the fold, and a churn chart nobody is allowed to ignore.",
    ],
    bullets: [
      "End-to-end analytics pipeline over 50,000+ transactions using SQL CTEs, window functions, and joins.",
      "Power BI dashboard with 8+ KPIs; resolved a 12% data inconsistency via a Python/Pandas ETL process.",
      "RFM and cohort analysis surfaced the top 5 segments driving 68% of revenue.",
    ],
    dossier: [
      { label: "Stack", value: "SQL · Python · Pandas · Power BI" },
      { label: "Volume", value: "50,000+ transactions" },
      { label: "Methods", value: "CTEs · window fns · RFM · cohorts" },
      { label: "KPIs", value: "8+ live dashboard metrics" },
    ],
    stats: [
      { big: "50K+", small: "records analyzed" },
      { big: "12%", small: "inconsistency fixed" },
      { big: "68%", small: "revenue from top 5 segments" },
    ],
  },
  {
    slug: "packet-sniffer",
    num: "Panel 3 of 3",
    burst: "SNIFF!",
    tag: "1,000+ pkt/sec!",
    title: "Network Packet Sniffer & Traffic Analyzer",
    deck: "The wiretap files: a multi-threaded capture engine that reads every envelope on the wire and flags the shady ones before they leave town.",
    date: "Nov 2024",
    beat: "Networking · Security",
    image: panelSniffer,
    caption: "ARTIST'S RENDERING — Every packet questioned. The suspicious one is being held for DPI.",
    pull: "“A port scan is just a knock on every door at once. This tool hears every knock.”",
    body: [
      "CHANDIGARH — Somewhere on the wire, an envelope is moving fast, addressed to a port that should not exist. This is the case file of the tool built to catch it: a network packet sniffer and traffic analyzer that captures live traffic at over a thousand packets a second and reads the postmarks as they fly by.",
      "Under the hood is a multi-threaded capture engine built on Scapy, filtering TCP, UDP, HTTP, ICMP, and DNS streams in real time without dropping the thread — literally. Signature-based deep packet inspection watches for the telltale patterns: the doorbell-ringing rhythm of a port scan, the odd silences of anomalous traffic, the whispered requests that have no business being whispered.",
      "The evidence room is a PyQt dashboard: live stats, protocol graphs, and full hex-dump packet logs for anyone who likes to read the mail herself. The project later fed directly into a CDAC BOSS bug bounty engagement, which is the security-research equivalent of getting your story on the national wire.",
    ],
    bullets: [
      "Multi-threaded capture engine filtering TCP, UDP, HTTP, ICMP, and DNS traffic in real time.",
      "Signature-based deep packet inspection to flag port scans and anomalous traffic patterns.",
      "PyQt dashboard with live stats, protocol graphs, and hex-dump packet logs.",
    ],
    dossier: [
      { label: "Stack", value: "Python · Scapy · PyQt · OpenCV-class tooling" },
      { label: "Throughput", value: "1,000+ packets/sec" },
      { label: "Protocols", value: "TCP · UDP · HTTP · ICMP · DNS" },
      { label: "Follow-up", value: "CDAC BOSS bug bounty program" },
    ],
    stats: [
      { big: "1,000+", small: "packets / second" },
      { big: "5", small: "protocols filtered" },
      { big: "24/7", small: "the wire never sleeps" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

/* ---------------- achievements ---------------- */
export type Badge = {
  icon: string;
  label: string;
  title: string;
  tone: "gold" | "pink" | "plain";
};

export const BADGES: Badge[] = [
  { icon: "🏆", label: "1st Place", title: "CodeMate Hackathon — Data & AI Track (of 50 teams)", tone: "gold" },
  { icon: "🛡️", label: "Security", title: "CDAC BOSS Bug Bounty — Vulnerability Assessment", tone: "pink" },
  { icon: "📜", label: "Certification · IBM", title: "Python for Data Science, AI & Development", tone: "plain" },
  { icon: "📊", label: "Certification · IBM", title: "Python Data Analytics", tone: "plain" },
  { icon: "📡", label: "Certification", title: "5G Network Fundamentals", tone: "plain" },
  { icon: "🌱", label: "Ongoing Quest", title: "Active Open-Source Contributor", tone: "plain" },
  { icon: "⌨️", label: "Grind Stats", title: "Competitive Programmer — LeetCode & HackerRank", tone: "plain" },
  { icon: "🗣️", label: "Side Skill", title: "EN/HI Fluent · IT/DE Conversational", tone: "plain" },
];

/* ---------------- about facts ---------------- */
export const FACTS = [
  { k: "Institution", v: "Chandigarh University" },
  { k: "Track", v: "B.E. Computer Science" },
  { k: "Grad Year", v: "Expected 2028" },
  { k: "Based In", v: "Chandigarh, India" },
  { k: "Languages", v: "EN · HI fluent · IT · DE learning" },
  { k: "Desk Hours", v: "Sunrise to ship-time" },
];

export const TIMELINE = [
  { date: "Nov 2024", event: "The Wiretap Files — packet sniffer & traffic analyzer goes live on the wire." },
  { date: "Jan 2025", event: "The Sync Scoop — collaborative code editor ships; group projects never recover." },
  { date: "2025", event: "CodeMate Hackathon — 1st place, Data & AI track, 50 teams entered, one winner." },
  { date: "2025–26", event: "CDAC BOSS bug bounty — vulnerability assessment for the public record." },
  { date: "Jan 2026", event: "The Data Desk Exposé — 50,000 transactions interrogated, 12% of them lying." },
  { date: "Jun 2028", event: "Final edition of the student years. Graduation. (This story continues.)" },
];

/* ---------------- classifieds ---------------- */
export const CLASSIFIEDS = [
  {
    head: "For Sale",
    body: "One (1) rubber duck, lightly used for debugging. Talks less than most coworkers. Listens better than all of them.",
  },
  {
    head: "Lost & Found",
    body: "LOST: Three hours. Last seen inside a regular expression. If found, please do not return — they are happy there.",
  },
  {
    head: "Wanted",
    body: "BUGS — dead or alive. Especially the one that only appears on Fridays. Reward: eternal glory and a git commit.",
  },
  {
    head: "Personals",
    body: "Dear Semicolon — I never appreciated you until JavaScript said you were optional. Come back. I was wrong. — S.",
  },
  {
    head: "Services",
    body: "WILL EXPLAIN your Wi-Fi to your relatives, patiently, with diagrams. Also: ML models, dashboards, and code reviews.",
  },
  {
    head: "Public Notice",
    body: "The editor reminds all readers that 'it works on my machine' is not a deployment strategy. Thank you for cooperating.",
  },
];

export const CONTACTS = [
  { icon: "✉️", label: "Wire (Email)", value: "by.suhani.x@gmail.com", href: "mailto:by.suhani.x@gmail.com" },
  { icon: "💼", label: "Professional Wire", value: "linkedin.com/in/bysuhanix", href: "https://linkedin.com/in/bysuhanix" },
  { icon: "💻", label: "Code Bureau", value: "github.com/bysuhanix-droid", href: "https://github.com/bysuhanix-droid" },
  { icon: "📍", label: "Bureau Address", value: "Chandigarh, India", href: null },
];

/* ---------------- games page extras ---------------- */
export const HOROSCOPES = [
  "ARIES — A merge conflict resolves itself today. Do not ask how. Do not look directly at the diff.",
  "TAURUS — The bug is not in your code. It is in a dependency. It has always been in a dependency.",
  "GEMINI — Two tabs open. Both are Stack Overflow. Both are the same question from 2014, unanswered.",
  "CANCER — A senior dev will say 'nice, clean implementation.' Screenshot it. Frame it. Guard it with your life.",
  "LEO — Your side project wants to be a startup. Tell it no. It will become three more side projects instead.",
  "VIRGO — You will rename a variable for the fourth time. This time it is truly final. (It is not.)",
  "LIBRA — To refactor or to ship? The stars say ship. The stars have never maintained legacy code.",
  "SCORPIO — Someone force-pushed to main. You know who. You have always known. The evidence was in the reflog.",
  "SAGITTARIUS — An idea strikes at 2 AM. Write it down. In the morning it will be either genius or a typo.",
  "CAPRICORN — The deadline is real. The deadline has always been real. Dash accordingly.",
  "AQUARIUS — You will automate a five-minute task over six hours. This is the way of your people.",
  "PISCES — The model is 78% accurate and 100% mysterious. Trust the validation split, not your feelings.",
];

export const CROSSWORD_CLUES = [
  { n: "1", across: "Semicolon's louder cousin (4)" },
  { n: "2", across: "What the deadline does to you (5)" },
  { n: "3", across: "It's not a bug, it's a ——— (7)" },
];

export const CROSSWORD_ANSWERS = ["BANG", "DASH!", "FEATURE"];

/* ---------------- front-page mascot gags ---------------- */
export const FRONT_FLASHES = [
  "BREAKING: Local student closes seventeen browser tabs, all Stack Overflow.",
  "EXTRA: Commit message simply reads 'fix'. Sources say it did not, in fact, fix.",
  "WIRE REPORT: Coffee levels critical. Productivity inversely proportional.",
  "JUST IN: A semicolon was found. It was, as usual, load-bearing.",
  "DISPATCH: Bug reproduced on the first try for once. Editor demands recount.",
  "ALERT: Rubber duck has requested a raise. Negotiations ongoing.",
  "LATE EDITION: 78% ML accuracy confirmed. The other 22% remains at large.",
  "STOP PRESS: Deploy on a Friday. Reader discretion advised.",
];
