# Lobster Terminal — Source Code (No Styling)

## src/app/layout.tsx

```tsx
import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "James Wu — Product Engineer",
  description:
    "Product engineer building AI-powered tools, healthcare solutions, and hackathon-winning projects. SF Bay Area.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
```

## src/app/page.tsx

```tsx
import { Hero } from "@/components/sections/Hero";
import { ImpactDashboard } from "@/components/sections/ImpactDashboard";

export default function Home() {
  return (
    <>
      <Hero />
      <ImpactDashboard />
    </>
  );
}
```

## src/app/about/page.tsx

```tsx
"use client";

import { motion } from "framer-motion";

const info = [
  { key: "name", value: "Yuwen James Wu" },
  { key: "location", value: "SF Bay Area" },
  { key: "role", value: "Product Engineer @ Alpinia Health" },
  { key: "passion", value: "AI companions, healthcare tech, hackathons" },
  { key: "fun_fact", value: "Former Top-3 in North American esports championship" },
  { key: "education", value: "App Academy | CUHK (Mathematics)" },
];

export default function AboutPage() {
  return (
    <section id="about">
      <div>
        <p>{">"} cat about.md</p>

        <div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {info.map((item) => (
              <p key={item.key}>
                <span>{item.key}: </span>
                <span>{item.value}</span>
              </p>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <p>
              I'm a product engineer who loves making software that feels alive.
              By day, I build healthcare tools that serve 170+ clinics. By night
              (and weekends), I ship AI companions, hackathon projects, and the
              occasional pixel-art project tracker.
            </p>
            <p>
              I believe the best software solves real problems and brings a little
              joy while doing it — whether that's a snarky lobster on your desktop
              or a dashboard that helps clinics get paid faster.
            </p>
            <p>
              When I'm not coding, I used to compete in esports at a national level. Now I channel that energy into
              orchestrating multiple AI models in parallel to ship something
              impossible in 8 hours.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
```

## src/app/projects/page.tsx

```tsx
import { ProjectList } from "@/components/sections/ProjectList";

export default function ProjectsPage() {
  return <ProjectList />;
}
```

## src/app/projects/[slug]/page.tsx

```tsx
import { projects } from "@/data/projects";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
```

## src/app/hackathons/page.tsx

```tsx
import { HackathonTimeline } from "@/components/sections/HackathonTimeline";
import { EsportsSection } from "@/components/sections/EsportsSection";

export default function HackathonsPage() {
  return (
    <>
      <HackathonTimeline />
      <EsportsSection />
    </>
  );
}
```

## src/app/contact/page.tsx

```tsx
import { ContactForm } from "@/components/sections/ContactForm";

export default function ContactPage() {
  return <ContactForm />;
}
```

## src/components/layout/AppShell.tsx

```tsx
"use client";

import { type ReactNode, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useBootSequence } from "@/hooks/useBootSequence";
import { useTerminalMode } from "@/hooks/useTerminalMode";
import { applyTheme, getStoredTheme } from "@/lib/theme";
import { BootSequence } from "@/components/boot/BootSequence";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScanlineOverlay } from "@/components/ui/ScanlineOverlay";
import { ClawsterProvider } from "@/components/clawster/ClawsterProvider";
import { TerminalMode } from "@/components/terminal/TerminalMode";

type Props = { children: ReactNode };

export function AppShell({ children }: Props) {
  const { isBooting, hasBooted, completeBoot } = useBootSequence();
  const { isTerminal, toggle } = useTerminalMode();

  useEffect(() => {
    applyTheme(getStoredTheme());
  }, []);

  return (
    <>
      <ScanlineOverlay />

      <AnimatePresence>
        {isBooting && <BootSequence onComplete={completeBoot} />}
      </AnimatePresence>

      {hasBooted && (
        <>
          <Navbar onTerminalToggle={toggle} />
          <main>{children}</main>
          <Footer />
          <ClawsterProvider />
          <TerminalMode isOpen={isTerminal} onClose={toggle} />
        </>
      )}
    </>
  );
}
```

## src/components/ui/Navbar.tsx

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
  { href: "/projects", label: "projects" },
  { href: "/hackathons", label: "hackathons" },
  { href: "/contact", label: "contact" },
];

type Props = { onTerminalToggle: () => void };

export function Navbar({ onTerminalToggle }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav>
      <div>
        <Link href="/">james.wu</Link>

        {/* Desktop nav */}
        <div>
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <button onClick={onTerminalToggle} title="Toggle terminal mode (` key)">
            {">_"}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? "x" : "="}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {"> "}{link.label}
            </Link>
          ))}
          <button onClick={() => { setMobileOpen(false); onTerminalToggle(); }}>
            {"> terminal mode"}
          </button>
        </div>
      )}
    </nav>
  );
}
```

## src/components/layout/Footer.tsx

```tsx
"use client";

export function Footer() {
  return (
    <footer>
      <p>
        {">"} built by <span>james wu</span> | powered by lobster energy
      </p>
      <p>
        {">"} press <kbd>`</kbd> for terminal mode
      </p>
    </footer>
  );
}
```

## src/components/sections/Hero.tsx

```tsx
"use client";

import { motion } from "framer-motion";
import { TypeWriter } from "@/components/ui/TypeWriter";
import Link from "next/link";

export function Hero() {
  return (
    <section id="hero">
      <div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <p>
            <TypeWriter text="> initializing james_wu.sh..." speed={25} />
          </p>

          <h1>YUWEN JAMES WU</h1>

          <p>product engineer · ai builder · hackathon champion · former esports competitor</p>

          <p>SF Bay Area</p>

          <div>
            <Link href="/projects">[View Projects]</Link>
            <Link href="/hackathons">[Hackathons]</Link>
            <button
              onClick={() => {
                const clawster = document.querySelector("[title='Click me!']") as HTMLElement;
                clawster?.click();
              }}
            >
              [Talk to Clawster]
            </button>
          </div>

          <p>
            {">"} type <kbd>`</kbd> for terminal mode
            <span className="cursor-blink" />
          </p>
        </motion.div>
      </div>
    </section>
  );
}
```

## src/components/sections/ImpactDashboard.tsx

```tsx
"use client";

import { CountUp } from "@/components/ui/CountUp";
import { motion } from "framer-motion";

const stats = [
  { value: 170, suffix: "+", label: "clinics served", detail: "Healthcare platform powering specialty clinics" },
  { value: 83, suffix: "%", label: "paperwork cut", detail: "6 paper forms consolidated into 1 digital flow" },
  { value: 50, suffix: "%", label: "booking time cut", detail: "Full-stack scheduling with calendar sync" },
  { value: 90, suffix: "%", label: "fee collection", detail: "Within 7 days across all locations" },
  { value: 92, suffix: "%", label: "payload reduction", detail: "Server-side pagination + PostgreSQL aggregation" },
];

export function ImpactDashboard() {
  return (
    <section>
      <div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          {">"} run metrics --animate
        </motion.p>

        <div>
          {stats.map((stat) => (
            <div key={stat.label}>
              <CountUp end={stat.value} suffix={stat.suffix} />
              <p>{stat.label}</p>
              <p>{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## src/components/sections/ProjectList.tsx

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import Link from "next/link";

const categories = ["all", "ai", "healthcare", "devtool", "creative"] as const;

export function ProjectList() {
  const [filter, setFilter] = useState<string>("all");

  const filtered = filter === "all"
    ? projects
    : projects.filter((p) => p.category === filter);

  return (
    <section id="projects">
      <div>
        <p>{">"} ls ~/projects</p>

        <div>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)}>
              {cat}
            </button>
          ))}
        </div>

        <div>
          {filtered.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link href={`/projects/${project.slug}`}>
        <span>drwxr-xr-x</span>
        <span>{project.slug}/</span>
        <span>{project.tagline}</span>
        {project.featured && <span>featured</span>}
      </Link>
    </motion.div>
  );
}
```

## src/components/sections/ProjectDetail.tsx

```tsx
"use client";

import { type Project } from "@/data/projects";
import Link from "next/link";

type Props = { project: Project };

export function ProjectDetail({ project }: Props) {
  return (
    <div>
      <Link href="/projects">{">"} cd ../projects</Link>

      <p>{">"} cat {project.slug}/README.md</p>

      <div>
        <h1>{project.name}</h1>
        <p>{project.tagline}</p>
        <p>{project.description}</p>

        {project.timeToMVP && <p>time_to_mvp: {project.timeToMVP}</p>}

        <div>
          {project.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              [Live Demo]
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              [GitHub]
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
```

## src/components/sections/HackathonTimeline.tsx

```tsx
"use client";

import { motion } from "framer-motion";
import { achievements } from "@/data/achievements";

export function HackathonTimeline() {
  return (
    <section id="hackathons">
      <div>
        <p>{">"} cat achievements.log</p>

        <div>
          {achievements.map((achievement, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div>
                <div>{achievement.icon}</div>
                <div>
                  <div>
                    <h3>{achievement.title}</h3>
                    <span>[{achievement.year}]</span>
                  </div>
                  <p>{achievement.event}</p>
                  <p>{achievement.project}</p>
                  <p>{achievement.description}</p>
                  {achievement.judges && <p>Judged by {achievement.judges}</p>}
                  {achievement.type === "esports" && <span>esports</span>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## src/components/sections/EsportsSection.tsx

```tsx
"use client";

import { motion } from "framer-motion";

export function EsportsSection() {
  return (
    <section id="esports">
      <div>
        <p>{">"} run gaming_stats.sh</p>

        <div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p>COMPETITIVE GAMING</p>

            <div>
              <p>Top-3, NACT Fall 2024</p>
              <p>Mobile Legends: Bang Bang</p>
              <p>North American Championship</p>
            </div>

            <div>
              <p>
                "Same skills, different arena — pattern recognition, team
                comms, performing under pressure, and structured VOD review."
              </p>
            </div>

            <div>
              {[
                { label: "Reaction", value: "speed" },
                { label: "Team", value: "comms" },
                { label: "VOD", value: "review" },
              ].map((item) => (
                <div key={item.label}>
                  <p>{item.value}</p>
                  <p>{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
```

## src/components/sections/ContactForm.tsx

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact">
      <div>
        <p>{">"} connect --with james</p>

        <div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div>
              <p>
                <span>email: </span>
                <a href="mailto:wuyuwen0@gmail.com">wuyuwen0@gmail.com</a>
              </p>
              <p>
                <span>github: </span>
                <a href="https://github.com/wuyuwenj" target="_blank" rel="noopener noreferrer">
                  github.com/wuyuwenj
                </a>
              </p>
              <p>
                <span>linkedin: </span>
                <a href="https://linkedin.com/in/wuyuwenj" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/wuyuwenj
                </a>
              </p>
              <p>
                <span>location: </span>
                <span>SF Bay Area</span>
              </p>
            </div>

            <div>
              {!sent ? (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  <p>{">"} send_message</p>
                  <input type="text" placeholder="your name" required />
                  <input type="email" placeholder="your email" required />
                  <textarea placeholder="your message" required rows={4} />
                  <button type="submit">[send]</button>
                </form>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p>{">"} message sent successfully!</p>
                  <p>Just kidding, this form is decorative for now. Email me directly!</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
```

## src/components/sections/ResumeView.tsx

```tsx
"use client";

import { motion } from "framer-motion";
import { experience, skills, education } from "@/data/resume";

export function ResumeView() {
  return (
    <section id="resume">
      <div>
        <p>{">"} cat resume.json --pretty</p>

        {/* Experience */}
        <div>
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div>
                <div>
                  <div>
                    <h3>{exp.company}</h3>
                    <p>{exp.role}</p>
                  </div>
                  <div>
                    <p>{exp.period}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>
                <p>{exp.context}</p>
                <ul>
                  {exp.bullets.map((bullet, j) => (
                    <li key={j}>
                      <span>-</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p>{">"} echo $SKILLS</p>
          <div>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <span>{category}: </span>
                <span>{items.join(" | ")}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p>{">"} cat education.log</p>
          <div>
            {education.map((edu, i) => (
              <div key={i}>
                <p>{edu.institution}</p>
                <p>{edu.program}</p>
                <p>{edu.period}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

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
