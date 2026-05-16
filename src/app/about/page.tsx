"use client";

import { motion } from "framer-motion";
import { TerminalCard } from "@/components/ui/TerminalCard";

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
    <section id="about" className="min-h-screen py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <p className="text-text-primary text-sm mb-8">{">"} cat about.md</p>

        <TerminalCard className="space-y-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-1"
          >
            {info.map((item) => (
              <p key={item.key} className="text-sm">
                <span className="text-text-primary">{item.key}: </span>
                <span className="text-text-body">{item.value}</span>
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="border-t border-border pt-4"
          >
            <p className="text-text-body text-sm leading-relaxed">
              I&apos;m a product engineer who loves making software that feels alive.
              By day, I build healthcare tools that serve 170+ clinics. By night
              (and weekends), I ship AI companions, hackathon projects, and the
              occasional pixel-art project tracker.
            </p>
            <p className="text-text-body text-sm leading-relaxed mt-3">
              I believe the best software solves real problems and brings a little
              joy while doing it — whether that&apos;s a snarky lobster on your desktop
              or a dashboard that helps clinics get paid faster.
            </p>
            <p className="text-text-body text-sm leading-relaxed mt-3">
              When I&apos;m not coding, I used to compete in esports at a national level. Now I channel that energy into
              orchestrating multiple AI models in parallel to ship something
              impossible in 8 hours.
            </p>
          </motion.div>
        </TerminalCard>
      </div>
    </section>
  );
}
