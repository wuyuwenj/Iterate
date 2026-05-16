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
    description:
      "Solo-built Electron MVP in 8 hours, orchestrating 3-6 parallel AI sessions across Claude Code, ChatGPT, and Gemini.",
    judges: "Guillermo Rauch (Vercel CEO) & OpenAI researcher",
    type: "hackathon",
  },
  {
    year: "2025",
    icon: "1st",
    title: "1st Place",
    event: "OpenClaw Hack (GOAT Network)",
    project: "P2P Trading Skill",
    description:
      "OpenClaw skill for P2P trading with Nostr listings and on-chain BTC escrow.",
    type: "hackathon",
  },
  {
    year: "2025",
    icon: "AI",
    title: "LiquidMetal AI Prize",
    event: "WorkOS MCP Hackathon",
    project: "AI SRE Agent",
    description:
      "Autonomous AI SRE agent for alert triage with safe auto-remediation and human-escalation gates.",
    type: "award",
  },
  {
    year: "2025",
    icon: "LV",
    title: "Lovable Prize",
    event: "SF10X",
    project: "Vision Reporting App",
    description:
      "MERN + Gemini Vision reporting app achieving 75% faster submissions and 90% fewer false reports.",
    type: "award",
  },
  {
    year: "2025",
    icon: "HM",
    title: "Honorable Mention",
    event: "Odyssey-2 Pro Hackathon",
    project: "Say Anything",
    description:
      "Real-time AI dating sim with live video reactions. Shipped full gameplay loop end-to-end solo.",
    judges: "Soleio (Facebook's first designer) & Odyssey CEO",
    type: "hackathon",
  },
  {
    year: "2024",
    icon: "T3",
    title: "Top-3",
    event: "NACT Fall 2024 (Mobile Legends NA)",
    project: "North American Championship",
    description:
      "Competed in esports under structured team practice and VOD review.",
    type: "esports",
  },
];
