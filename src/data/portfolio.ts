export type ProjectCategory = "sec" | "sys";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  summary: string;
  overview: string;
  focusPoints: readonly string[];
  tags: readonly string[];
  repoUrl: string;
}

export interface FocusItem {
  id: string;
  title: string;
  description: string;
}

export interface CredentialRow {
  area: string;
  evidence: string;
}

export interface EducationItem {
  qualification: string;
  institution: string;
  period: string;
  details?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface CollaborationItem {
  id: string;
  title: string;
  description: string;
}

export interface NavItem {
  href: string;
  label: string;
  sectionId: string;
}

export const SITE_CONFIG = {
  name: "Vyron Mino",
  role: "Security Engineer & Full-Stack Developer",
  qualification: "BSc. Computer Science · Maseno University",
  lead: "Developer, cybersecurity strategist, and systems thinker with a hacker's mindset. I work at the intersection of offensive security, automation, embedded systems, and AI-driven intelligence. Every line of code I write aims to solve real-world problems with clarity, creativity, and care.",
  description:
    "Vyron Mino — Security Engineer and Full-Stack Developer working at the intersection of offensive security, automation, embedded systems, and AI-driven intelligence.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://vyronmino.dev",
  githubUrl: "https://github.com/occupyashanti",
  linkedinUrl: "https://www.linkedin.com/in/kevin-ohare-737606273/",
  connectCopy:
    "Open to discussing DevSecOps, malware analysis, offensive automation, or compression algorithms.",
  currentBuild: {
    name: "Clustr",
    url: "https://github.com/occupyashanti/Clustr",
    description:
      "a compression tool combining entropy coding and run-length encoding strategies.",
  },
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/#work", label: "Work", sectionId: "work" },
  { href: "/#background", label: "Background", sectionId: "background" },
  { href: "/#connect", label: "Connect", sectionId: "connect" },
];

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    role: "Founder & Developer",
    organization: "Ashanti Labs",
    period: "2023–Present",
    description:
      "Building developer tools such as Clustr CLI, a hybrid entropy-run compression engine. Co-founded with a friend; currently a two-person team.",
  },
  {
    role: "Attachment: ICT Department",
    organization: "Lake Basin Development Authority",
    period: "2025",
    description:
      "3-month attachment focusing on system administration, internal networking, and automation tasks.",
  },
  {
    role: "Security Engineer",
    organization: "CyberSec Solutions",
    period: "2022–Present",
    description:
      "Developed and maintained security automation tools, led red team exercises, and trained junior analysts.",
  },
  {
    role: "Intern, Software Engineering",
    organization: "Tech Innovations Ltd.",
    period: "2021",
    description:
      "Assisted in building internal tools for data analysis and reporting.",
  },
];

export const EDUCATION: readonly EducationItem[] = [
  {
    qualification: "BSc. Computer Science",
    institution: "Maseno University",
    period: "2022–26",
    details:
      "Relevant coursework: Cybersecurity, Machine Learning, Systems Programming",
  },
  {
    qualification: "High School Diploma",
    institution: "St. Mary's School Yala",
    period: "2018–2021",
  },
];

export const FOCUS_AREAS: readonly FocusItem[] = [
  {
    id: "engineering",
    title: "Backend & UI engineering",
    description:
      "Production APIs with Django and PostgreSQL, React interfaces, and automated security operations in Python and Bash.",
  },
  {
    id: "security",
    title: "Cloud & application security",
    description:
      "Web application security testing, DevSecOps CI/CD pipelines, and AWS and container penetration testing.",
  },
  {
    id: "automation",
    title: "Threat-driven automation",
    description:
      "Pairing threat intelligence with offensive automation to detect anomalies and harden systems early.",
  },
  {
    id: "open-source",
    title: "Public repositories",
    description:
      "Every featured tool below is open source and maintained directly on GitHub.",
  },
];

export const PROJECT_FILTERS: ReadonlyArray<{
  key: "all" | ProjectCategory;
  label: string;
}> = [
  { key: "all", label: "All" },
  { key: "sec", label: "Security & Intelligence" },
  { key: "sys", label: "Systems & Infrastructure" },
];

export const PROJECTS: readonly Project[] = [
  {
    slug: "hermes",
    name: "Hermes",
    category: "sec",
    summary:
      "Reinforcement learning and computer vision model for offensive threat pattern analysis.",
    overview:
      "Hermes combines reinforcement learning loops with OpenCV and PyTorch pipelines to model and classify offensive threat patterns.",
    focusPoints: [
      "Reinforcement learning decision loops for offensive security modeling",
      "Computer vision preprocessing and pattern extraction with OpenCV",
      "Deep learning training and inference built on PyTorch",
    ],
    tags: ["Python", "OpenCV", "PyTorch"],
    repoUrl: "https://github.com/occupyashanti/Hermes",
  },
  {
    slug: "juggernaut",
    name: "Juggernaut",
    category: "sec",
    summary:
      "AI-augmented password recovery engine with cross-architecture CUDA support.",
    overview:
      "Juggernaut pairs native C++ and CUDA GPU acceleration with Python orchestration for AI-assisted candidate generation across architectures.",
    focusPoints: [
      "High-throughput native execution in C++ with CUDA GPU acceleration",
      "Cross-architecture portability across heterogeneous compute targets",
      "Python tooling for AI-assisted candidate generation and orchestration",
    ],
    tags: ["C++", "CUDA", "Python"],
    repoUrl: "https://github.com/occupyashanti/Juggernaut",
  },
  {
    slug: "nam",
    name: "nam",
    category: "sec",
    summary: "Anomaly detection engine for financial fraud prevention.",
    overview:
      "nam applies PyTorch and Scikit-learn models to surface irregular transactional patterns and flag potential financial fraud.",
    focusPoints: [
      "Neural and statistical anomaly detection pipelines in PyTorch",
      "Feature preprocessing and baseline evaluation via Scikit-learn",
      "Focused on surfacing outlier behavior in financial event streams",
    ],
    tags: ["PyTorch", "Scikit-learn"],
    repoUrl: "https://github.com/occupyashanti/nam",
  },
  {
    slug: "echo",
    name: "echo",
    category: "sys",
    summary:
      "End-to-end encrypted peer-to-peer audio pipeline written in Rust.",
    overview:
      "echo streams low-latency peer-to-peer audio in Rust using CPAL for audio I/O and ChaCha20 for end-to-end stream encryption.",
    focusPoints: [
      "Memory-safe real-time audio I/O powered by Rust and CPAL",
      "End-to-end symmetric stream encryption using ChaCha20",
      "Direct peer-to-peer audio transport without centralized media servers",
    ],
    tags: ["Rust", "CPAL", "ChaCha20"],
    repoUrl: "https://github.com/occupyashanti/echo",
  },
  {
    slug: "quickdrop",
    name: "QuickDrop",
    category: "sys",
    summary:
      "Crowdsourced delivery marketplace built with Django, React, and PostgreSQL.",
    overview:
      "QuickDrop coordinates senders and couriers in real time through a Django REST backend, PostgreSQL persistence, and a React frontend.",
    focusPoints: [
      "RESTful API and domain modeling powered by Django and PostgreSQL",
      "Responsive dispatch and marketplace interface built in React",
      "Real-time coordination between senders and couriers",
    ],
    tags: ["Django", "React", "PostgreSQL"],
    repoUrl: "https://github.com/occupyashanti/QuickDrop",
  },
  {
    slug: "wifi-portal",
    name: "WiFi Portal",
    category: "sys",
    summary:
      "Captive portal with Daraja STK push payments and voucher authentication.",
    overview:
      "WiFi Portal (SafariFi) handles captive portal network access using Flask, Daraja API STK push billing, and voucher session validation.",
    focusPoints: [
      "Flask backend managing captive portal authentication flows",
      "Automated STK push payment initiation and callbacks via Daraja API",
      "Voucher generation and validation for controlled network access",
    ],
    tags: ["Flask", "Daraja API"],
    repoUrl: "https://github.com/occupyashanti/SafariFi-",
  },
];

export const CREDENTIALS: readonly CredentialRow[] = [
  {
    area: "Offensive security",
    evidence: "TryHackMe (top 5%), Hack The Box (active), Burp Suite",
  },
  {
    area: "Cloud & Linux",
    evidence: "AWS Certified Cloud Practitioner, Linux Foundation",
  },
  {
    area: "Security foundations",
    evidence: "Google Cybersecurity Professional",
  },
];

export const COLLABORATIONS: readonly CollaborationItem[] = [
  {
    id: "partnerships",
    title: "Security tooling",
    description:
      "Joint work on open-source defensive and offensive utilities.",
  },
  {
    id: "architecture",
    title: "Secure backend design",
    description:
      "Engineering roles or advisory on resilient APIs and automation.",
  },
  {
    id: "writing",
    title: "Speaking & writing",
    description:
      "Technical talks and articles on applied AI and cybersecurity.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
