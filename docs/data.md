# Data

## src/data/projects.ts

```ts
export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  techStack: string[];
  timeToMVP?: string;
  liveUrl?: string;
  githubUrl?: string;
  screenshot?: string;
  category: "ai" | "healthcare" | "devtool" | "creative" | "gaming";
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "clawster",
    name: "Clawster",
    tagline: "AI Desktop Pet for macOS",
    description: "A screen-aware AI lobster companion that lives on your desktop, watches what you're doing, and helps you get things done. Built with Electron, powered by OpenClaw. Won 2nd Place at SV Angel's Humans& Hackathon, judged by Vercel CEO Guillermo Rauch.",
    techStack: ["Electron", "TypeScript", "OpenClaw", "SVG Animation", "Apple Notarization"],
    timeToMVP: "8 hours",
    liveUrl: "https://clawster.pet",
    githubUrl: "https://github.com/wuyuwenj/clawster",
    category: "ai",
    featured: true,
  },
  {
    slug: "seedbase",
    name: "Seedbase (Idea Garden)",
    tagline: "Stardew Valley-inspired project tracker",
    description: "A project tracker where ideas grow from seeds into blooms. Plant ideas, nurture them through stages, harvest completed work, and compost what doesn't make it — all in a cozy pixel-art garden with kanban and garden views.",
    techStack: ["Next.js", "TypeScript", "Pixel Art", "Supabase"],
    liveUrl: "https://tkffd8e7.insforge.site",
    githubUrl: "https://github.com/wuyuwenj/Idea-garden",
    category: "creative",
    featured: true,
  },
  {
    slug: "say-anything",
    name: "Say Anything",
    tagline: "Real-time AI dating sim",
    description: "A full gameplay loop dating sim with AI-generated video reactions via the Odyssey SDK. OpenAI evaluates free-form dialogue and dynamically updates Trust/Chemistry/Affection meters. Honorable Mention at Odyssey-2 Pro Hackathon.",
    techStack: ["Next.js", "TypeScript", "Odyssey SDK", "OpenAI API"],
    liveUrl: "https://say-anything-dxwn.vercel.app/",
    githubUrl: "https://github.com/wuyuwenj/Say_Anything",
    category: "ai",
    featured: true,
  },
  {
    slug: "trustgate",
    name: "Trustgate",
    tagline: "API trust layer with agent reviews",
    description: "An API trust layer where AI agents submit structured reviews after real API calls and humans browse the resulting rankings. Features category filtering, task-type views, and aggregated stats.",
    techStack: ["Node.js", "TypeScript", "Fastify", "Supabase", "Vitest"],
    githubUrl: "https://github.com/wuyuwenj/trustgate",
    category: "devtool",
    featured: false,
  },
  {
    slug: "first-run",
    name: "First-Run",
    tagline: "Get any repo running locally",
    description: "A CLI tool that gets any repo running locally with community-powered setup guides that get smarter over time. Detects project type and walks you through setup step by step.",
    techStack: ["Node.js", "TypeScript", "Commander", "Chalk"],
    githubUrl: "https://github.com/wuyuwenj/first-run",
    category: "devtool",
    featured: false,
  },
  {
    slug: "centerline",
    name: "Centerline",
    tagline: "Mobile news app with bias detection",
    description: "A React Native/Expo mobile app with news source bias links, helping users understand media perspectives. Built with Supabase backend.",
    techStack: ["React Native", "Expo", "TypeScript", "Supabase"],
    category: "creative",
    featured: false,
  },
  {
    slug: "ratchet",
    name: "Ratchet",
    tagline: "Loop-based workflow automation",
    description: "A workflow automation tool with webapp and MCP integration for iterative loop-based task execution.",
    techStack: ["Next.js", "TypeScript", "MCP"],
    category: "devtool",
    featured: false,
  },
  {
    slug: "mascoto",
    name: "Mascoto",
    tagline: "AI-powered mascot platform",
    description: "An AI Studio app powered by Gemini with chat studio and MCP server features for building interactive AI mascots.",
    techStack: ["Next.js", "TypeScript", "Gemini API", "MCP"],
    category: "ai",
    featured: false,
  },
];
```

## src/data/achievements.ts

```ts
export type Achievement = {
  year: string;
  icon: string;
  title: string;
  event: string;
  project: string;
  description: string;
  judges?: string;
  type: "hackathon" | "esports" | "award";
};

export const achievements: Achievement[] = [
  {
    year: "2025",
    icon: "2nd",
    title: "2nd Place",
    event: "SV Angel's Humans& Hackathon",
    project: "Clawster",
    description: "Solo-built Electron MVP in 8 hours, orchestrating 3-6 parallel AI sessions across Claude Code, ChatGPT, and Gemini.",
    judges: "Guillermo Rauch (Vercel CEO) & OpenAI researcher",
    type: "hackathon",
  },
  {
    year: "2025",
    icon: "1st",
    title: "1st Place",
    event: "OpenClaw Hack (GOAT Network)",
    project: "P2P Trading Skill",
    description: "OpenClaw skill for P2P trading with Nostr listings and on-chain BTC escrow.",
    type: "hackathon",
  },
  {
    year: "2025",
    icon: "AI",
    title: "LiquidMetal AI Prize",
    event: "WorkOS MCP Hackathon",
    project: "AI SRE Agent",
    description: "Autonomous AI SRE agent for alert triage with safe auto-remediation and human-escalation gates.",
    type: "award",
  },
  {
    year: "2025",
    icon: "LV",
    title: "Lovable Prize",
    event: "SF10X",
    project: "Vision Reporting App",
    description: "MERN + Gemini Vision reporting app achieving 75% faster submissions and 90% fewer false reports.",
    type: "award",
  },
  {
    year: "2025",
    icon: "HM",
    title: "Honorable Mention",
    event: "Odyssey-2 Pro Hackathon",
    project: "Say Anything",
    description: "Real-time AI dating sim with live video reactions. Shipped full gameplay loop end-to-end solo.",
    judges: "Soleio (Facebook's first designer) & Odyssey CEO",
    type: "hackathon",
  },
  {
    year: "2024",
    icon: "T3",
    title: "Top-3",
    event: "NACT Fall 2024 (Mobile Legends NA)",
    project: "North American Championship",
    description: "Competed in esports under structured team practice and VOD review.",
    type: "esports",
  },
];
```

## src/data/resume.ts

```ts
export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  context: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    company: "Alpinia Health",
    role: "Product Engineer",
    period: "Feb 2025 - Present",
    location: "San Francisco",
    context: "Full-stack product engineer on a 3-engineer healthcare platform team (170+ pain-management and specialty clinics, $1M ARR).",
    bullets: [
      "Developed a role and tier aware clinic intelligence dashboard for providers, managers, and owners — drove 80-90% fee collection within 7 days across all locations.",
      "Implemented a full-stack scheduling platform in React + TypeScript + Django, improving scheduling accuracy by 95% and cutting booking time by 50%.",
      "Built a scalable digital legal consent system for secure e-signature capture, consolidating 6 paper forms into 1, cutting paperwork by ~83%.",
      "Launched an RCM tool in Next.js with Excel import, status workflows, and PDF reporting — reduced API payloads by 92% while improving latency 2-3x.",
      "Created a React based onboarding system that reduced setup errors and support dependency by ~35%.",
    ],
  },
  {
    company: "Scale AI",
    role: "AI Trainer",
    period: "Jun 2023 - Mar 2024",
    location: "San Francisco",
    context: "AI training data infrastructure powering RLHF programs at Google, Meta, OpenAI, and other frontier labs.",
    bullets: [
      "Authored RLHF preference labels for code-generation tasks across multiple LLM model variants.",
      "Diagnosed library-misuse failures in model responses by reading source docs; corrected outputs in 30 min average.",
      "Delivered 50+ weekly response audits across React, Python, and TypeScript topics.",
    ],
  },
];

export const skills = {
  languages: ["TypeScript", "JavaScript", "Python", "SQL"],
  frameworks: ["React", "Next.js", "Node.js", "Express", "Electron", "Vite", "Zustand", "Redux", "Tailwind"],
  ai: ["OpenAI API", "Anthropic Claude API", "Gemini API", "MCP", "RLHF", "Prompt Engineering", "Agent Design"],
  infra: ["AWS", "OAuth", "MongoDB", "Git", "Apple Notarization", "Supabase"],
};

export const education = [
  {
    institution: "App Academy",
    program: "Full-Stack Software Development",
    period: "Nov 2022 - Apr 2023",
  },
  {
    institution: "The Chinese University of Hong Kong",
    program: "Coursework toward B.S. in Mathematics",
    period: "Sep 2019 - Jun 2021",
  },
];
```
