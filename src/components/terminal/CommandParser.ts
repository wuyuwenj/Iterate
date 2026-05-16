import { projects } from "@/data/projects";
import { achievements } from "@/data/achievements";

export type CommandResult = {
  output: string[];
  action?: "navigate" | "clear" | "exit" | "theme";
  payload?: string;
};

const COMMANDS: Record<string, string> = {
  help: "Show available commands",
  about: "Who is James Wu?",
  projects: "List all projects",
  project: "View project details (e.g., project clawster)",
  hackathons: "View achievements & hackathon wins",
  contact: "Get in touch",
  esports: "Gaming stats",
  stats: "Impact dashboard",
  clawster: "Talk to the lobster",
  theme: "Change color (green, amber, blue, pink)",
  clear: "Clear terminal",
  exit: "Return to GUI mode",
};

export function parseCommand(input: string): CommandResult {
  const parts = input.trim().toLowerCase().split(/\s+/);
  const cmd = parts[0];
  const args = parts.slice(1);

  // Fuzzy match
  const match = Object.keys(COMMANDS).find(
    (c) => c.startsWith(cmd) && cmd.length >= 2
  );

  const resolved = match || cmd;

  switch (resolved) {
    case "help":
      return {
        output: [
          "Available commands:",
          "",
          ...Object.entries(COMMANDS).map(
            ([name, desc]) => `  ${name.padEnd(14)} ${desc}`
          ),
        ],
      };

    case "about":
      return {
        output: [
          "YUWEN JAMES WU",
          "",
          "  location:    SF Bay Area",
          "  role:        Product Engineer @ Alpinia Health",
          "  passion:     AI companions, healthcare tech, hackathons",
          "  fun_fact:    Former Top-3 in North American esports championship",
          "  education:   App Academy | CUHK (Mathematics)",
          "",
          '  "Building things that feel alive."',
        ],
        action: "navigate",
        payload: "/about",
      };

    case "projects":
    case "proj":
      return {
        output: [
          "~/projects:",
          "",
          ...projects.map(
            (p) =>
              `  drwxr-xr-x  ${p.slug.padEnd(22)} ${p.tagline}`
          ),
          "",
          '  Type "project <name>" for details.',
        ],
      };

    case "project":
      if (!args[0]) {
        return { output: ['Usage: project <name> (e.g., "project clawster")'] };
      }
      const project = projects.find((p) =>
        p.slug.startsWith(args[0])
      );
      if (!project) {
        return { output: [`Project "${args[0]}" not found. Try "projects" to list all.`] };
      }
      return {
        output: [
          `# ${project.name}`,
          `  ${project.tagline}`,
          "",
          `  ${project.description}`,
          "",
          `  stack:    ${project.techStack.join(", ")}`,
          ...(project.timeToMVP ? [`  mvp:      ${project.timeToMVP}`] : []),
          ...(project.liveUrl ? [`  live:     ${project.liveUrl}`] : []),
          ...(project.githubUrl ? [`  github:   ${project.githubUrl}`] : []),
        ],
        action: "navigate",
        payload: `/projects/${project.slug}`,
      };

    case "hackathons":
    case "hack":
      return {
        output: [
          "achievements.log:",
          "",
          ...achievements.map(
            (a) =>
              `  [${a.year}] ${a.icon} ${a.title} — ${a.event} (${a.project})`
          ),
        ],
        action: "navigate",
        payload: "/hackathons",
      };

    case "contact":
      return {
        output: [
          "connect --with james:",
          "",
          "  email:     wuyuwen0@gmail.com",
          "  github:    github.com/wuyuwenj",
          "  linkedin:  linkedin.com/in/wuyuwenj",
          "  location:  SF Bay Area",
        ],
        action: "navigate",
        payload: "/contact",
      };

    case "esports":
    case "gaming":
      return {
        output: [
          "gaming_stats.sh:",
          "",
          "  COMPETITIVE GAMING",
          "  Top-3, NACT Fall 2024",
          "  Mobile Legends: Bang Bang",
          "  North American Championship",
          "",
          '  "Same skills, different arena."',
        ],
      };

    case "stats":
    case "metrics":
      return {
        output: [
          "metrics --animate:",
          "",
          "  170+  clinics served",
          "  83%   paperwork cut",
          "  50%   booking time cut",
          "  90%   fee collection (7 days)",
          "  92%   API payload reduction",
        ],
      };

    case "clawster":
      return {
        output: [
          "I'm right here. Click the lobster in the corner to chat with me.",
          "Or are you just typing my name to feel something?",
        ],
      };

    case "theme":
      const validThemes = ["green", "amber", "blue", "pink"];
      if (!args[0] || !validThemes.includes(args[0])) {
        return {
          output: [`Usage: theme <${validThemes.join("|")}>`],
        };
      }
      return {
        output: [`Theme changed to ${args[0]}.`],
        action: "theme",
        payload: args[0],
      };

    case "clear":
      return { output: [], action: "clear" };

    case "exit":
      return { output: ["Returning to GUI mode..."], action: "exit" };

    case "sudo":
      return { output: ["Nice try."] };

    case "rm":
      return { output: ["Absolutely not."] };

    case "vim":
    case "emacs":
    case "nano":
      return { output: ["This terminal is read-only. Like my patience."] };

    default:
      return {
        output: [
          `Command not found: ${cmd}`,
          "I'd help but I don't have hands.",
          'Type "help" for available commands.',
        ],
      };
  }
}

export function getCommandNames(): string[] {
  return Object.keys(COMMANDS);
}
