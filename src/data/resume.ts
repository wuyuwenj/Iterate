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
    context:
      "Full-stack product engineer on a 3-engineer healthcare platform team (170+ pain-management and specialty clinics, $1M ARR).",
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
    context:
      "AI training data infrastructure powering RLHF programs at Google, Meta, OpenAI, and other frontier labs.",
    bullets: [
      "Authored RLHF preference labels for code-generation tasks across multiple LLM model variants.",
      "Diagnosed library-misuse failures in model responses by reading source docs; corrected outputs in 30 min average.",
      "Delivered 50+ weekly response audits across React, Python, and TypeScript topics.",
    ],
  },
];

export const skills = {
  languages: ["TypeScript", "JavaScript", "Python", "SQL"],
  frameworks: [
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "Electron",
    "Vite",
    "Zustand",
    "Redux",
    "Tailwind",
  ],
  ai: [
    "OpenAI API",
    "Anthropic Claude API",
    "Gemini API",
    "MCP",
    "RLHF",
    "Prompt Engineering",
    "Agent Design",
  ],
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
