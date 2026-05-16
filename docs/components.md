# Components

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
