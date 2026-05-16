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
    description:
      "A screen-aware AI lobster companion that lives on your desktop, watches what you're doing, and helps you get things done. Built with Electron, powered by OpenClaw. Won 2nd Place at SV Angel's Humans& Hackathon, judged by Vercel CEO Guillermo Rauch.",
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
    description:
      "A project tracker where ideas grow from seeds into blooms. Plant ideas, nurture them through stages, harvest completed work, and compost what doesn't make it — all in a cozy pixel-art garden with kanban and garden views.",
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
    description:
      "A full gameplay loop dating sim with AI-generated video reactions via the Odyssey SDK. OpenAI evaluates free-form dialogue and dynamically updates Trust/Chemistry/Affection meters. Honorable Mention at Odyssey-2 Pro Hackathon.",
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
    description:
      "An API trust layer where AI agents submit structured reviews after real API calls and humans browse the resulting rankings. Features category filtering, task-type views, and aggregated stats.",
    techStack: ["Node.js", "TypeScript", "Fastify", "Supabase", "Vitest"],
    githubUrl: "https://github.com/wuyuwenj/trustgate",
    category: "devtool",
    featured: false,
  },
  {
    slug: "first-run",
    name: "First-Run",
    tagline: "Get any repo running locally",
    description:
      "A CLI tool that gets any repo running locally with community-powered setup guides that get smarter over time. Detects project type and walks you through setup step by step.",
    techStack: ["Node.js", "TypeScript", "Commander", "Chalk"],
    githubUrl: "https://github.com/wuyuwenj/first-run",
    category: "devtool",
    featured: false,
  },
  {
    slug: "centerline",
    name: "Centerline",
    tagline: "Mobile news app with bias detection",
    description:
      "A React Native/Expo mobile app with news source bias links, helping users understand media perspectives. Built with Supabase backend.",
    techStack: ["React Native", "Expo", "TypeScript", "Supabase"],
    category: "creative",
    featured: false,
  },
  {
    slug: "ratchet",
    name: "Ratchet",
    tagline: "Loop-based workflow automation",
    description:
      "A workflow automation tool with webapp and MCP integration for iterative loop-based task execution.",
    techStack: ["Next.js", "TypeScript", "MCP"],
    category: "devtool",
    featured: false,
  },
  {
    slug: "mascoto",
    name: "Mascoto",
    tagline: "AI-powered mascot platform",
    description:
      "An AI Studio app powered by Gemini with chat studio and MCP server features for building interactive AI mascots.",
    techStack: ["Next.js", "TypeScript", "Gemini API", "MCP"],
    category: "ai",
    featured: false,
  },
];
