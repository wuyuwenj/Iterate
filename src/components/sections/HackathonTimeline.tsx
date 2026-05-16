"use client";

import { motion } from "framer-motion";
import { achievements } from "@/data/achievements";
import { TerminalCard } from "@/components/ui/TerminalCard";

export function HackathonTimeline() {
  return (
    <section id="hackathons" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <p className="text-text-primary text-sm mb-8">
          {">"} cat achievements.log
        </p>

        <div className="space-y-4">
          {achievements.map((achievement, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <TerminalCard
                className={`flex gap-4 items-start ${
                  achievement.type === "esports" ? "border-accent/30" : ""
                }`}
              >
                <div className="shrink-0 w-10 h-10 rounded border border-text-primary flex items-center justify-center text-text-primary text-xs font-bold">
                  {achievement.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-accent font-bold text-sm">
                      {achievement.title}
                    </h3>
                    <span className="text-text-muted text-xs shrink-0">
                      [{achievement.year}]
                    </span>
                  </div>
                  <p className="text-text-primary text-xs mt-0.5">
                    {achievement.event}
                  </p>
                  <p className="text-text-muted text-xs mt-0.5">
                    {achievement.project}
                  </p>
                  <p className="text-text-body text-xs mt-2">
                    {achievement.description}
                  </p>
                  {achievement.judges && (
                    <p className="text-text-muted text-xs mt-1 italic">
                      Judged by {achievement.judges}
                    </p>
                  )}
                  {achievement.type === "esports" && (
                    <span className="inline-block mt-2 text-xs border border-accent/50 text-accent rounded px-2 py-0.5">
                      esports
                    </span>
                  )}
                </div>
              </TerminalCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
