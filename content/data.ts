// ─────────────────────────────────────────────────────────────
// Edit your portfolio content here. One file, typed.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Shivam Riyar",
  role: "Product Security Engineer",
  location: "Delhi, IN",
  domain: "shivamriyar.com",
  tagline: "Exploring security one byte at a time.",
  available: true, // toggles the status-bar "open to opportunities" pill
  email: "shivamriyar123@gmail.com",
  // Personal accounts only — never link the work account publicly.
  socials: [
    { label: "GitHub", href: "https://github.com/shivam-riyar" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shivamriyar" }, // TODO: confirm exact URL
    { label: "HackTheBox", href: "" }, // add when you have a profile
    { label: "TryHackMe", href: "" }, // add when you have a profile
  ],
};

export const heroThesis =
  "I turn scattered security findings into one queue that gets owned and fixed.";

export const about = [
  "Product security engineer specializing in vulnerability management, penetration testing, and security platform engineering.",
  "I spend my time identifying and remediating vulnerabilities across web applications and APIs, building the internal tooling security teams run on, and turning noisy scanner output into accountable, trackable remediation work.",
  "Background in adversarial machine learning research, an M.Sc. in Computer Science, and a habit of taking things apart to understand how they break.",
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  internal?: boolean;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Product Security Engineer Intern",
    org: "Housing.com (REA India)",
    period: "Feb 2026 — Present",
    internal: true,
    points: [
      "Building a unified vulnerability & exposure management platform (spanning ~150k LOC and 336 API endpoints); developed the modules consolidating VAPT, SAST/SCA/secrets, and cloud findings into one prioritized, SLA-tracked queue scoped by org hierarchy.",
      "Engineered a two-stage CQRS-style data pipeline (raw ingestion → enrichment → read-optimized store) with a declarative DAG orchestrator, a Mongo-backed job queue with autoscaling workers, and version-keyed caching.",
      "Implemented JWT/SAML SSO with feature-level RBAC using recursive org-subtree scoping as the authorization boundary, plus ticket-synced remediation workflows and a notification engine.",
    ],
  },
  {
    role: "Cyber Security Intern",
    org: "Heads Up For Tails",
    period: "Jul 2025 — Dec 2025",
    points: [
      "Identified, analyzed, and reported potential vulnerabilities in production endpoints and applications.",
      "Conducted vulnerability assessments across web applications and services.",
      "Collaborated with developers and product teams to embed security best practices throughout development.",
      "Gained hands-on experience with real-world security testing workflows and ethical reporting.",
    ],
  },
];

export type Work = {
  title: string;
  kind: string;
  year: string;
  summary: string;
  stack?: string[];
  href?: string;
  hrefLabel?: string;
  internal?: boolean;
};

export const work: Work[] = [
  {
    title: "SecDashboard — Unified Security Posture Platform",
    kind: "Platform engineering",
    year: "2026",
    summary:
      "A security console that normalizes findings from multiple scanners into one prioritized queue with severity, ownership, SLAs, and ticket-backed remediation. Architected the full stack; built the core ingestion, enrichment, auth, and workflow layers.",
    stack: ["FastAPI", "MongoDB", "Redis", "ClickHouse", "React", "Docker", "AWS EC2"],
    internal: true,
  },
  {
    title: "Evolution of Vulnerabilities in the Web",
    kind: "Research paper",
    year: "2022",
    summary:
      "Surveyed the tools, technologies, and vulnerability classes tied to successive generations of the web. Presented at IEEE ICBNA 2022 (Conference ID: 55518).",
    href: "",
    hrefLabel: "Read the paper",
  },
  {
    title: "Adversarial Attacks on Machine Learning",
    kind: "M.Sc. dissertation",
    year: "2025",
    summary:
      "Explored techniques for deceiving image classifiers with adversarial perturbations, and empirically analyzed the robustness of ML classification algorithms against those attacks.",
    href: "",
    hrefLabel: "Read the thesis",
  },
  {
    title: "Blockchain Feedback Management Portal",
    kind: "Project",
    year: "2022",
    summary:
      "A web portal that records user feedback on-chain — a Solidity smart contract for storage, with Web3.js handling wallet connections and Ethereum transactions.",
    stack: ["React", "Solidity", "Web3.js", "Ethereum"],
    href: "https://github.com/shivam-riyar",
    hrefLabel: "View on GitHub",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "JavaScript", "C++", "Solidity"] },
  {
    group: "Security tooling",
    items: ["Burp Suite", "OWASP ZAP", "Nmap", "Postman", "Wiz"],
  },
  {
    group: "Platform & infra",
    items: ["FastAPI", "React", "MongoDB", "Redis", "Docker", "AWS", "Git"],
  },
  {
    group: "Focus areas",
    items: [
      "Vulnerability management",
      "Web & API security",
      "Security tooling",
      "Adversarial ML",
    ],
  },
];

export type Stat = { label: string; value: number; suffix?: string };

// Real numbers only — leave empty until you have figures you can stand behind.
// Example: { label: "findings reported", value: 120, suffix: "+" }
export const stats: Stat[] = [];

// Self-hosted homelab — Docker Compose on a personal machine, served via Cloudflare Tunnel.
export const homelab = {
  blurb:
    "A small self-hosted stack running as a single Docker Compose project on my own hardware, exposed through a Cloudflare Tunnel. Where I break things without a change-request.",
  services: [
    { name: "Automation", host: "n8nrun.shivamriyar.com", note: "n8n workflow automation" },
    { name: "Dashboard", host: "dash.shivamriyar.com", note: "homelab service dashboard" },
    { name: "Notes", host: "notes.shivamriyar.com", note: "personal knowledge base" },
  ],
};
