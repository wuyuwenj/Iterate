# Pages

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
