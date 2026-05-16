"use client";

import { motion } from "framer-motion";
import { TerminalCard } from "@/components/ui/TerminalCard";

export function EsportsSection() {
  return (
    <section id="esports" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <p className="text-text-primary text-sm mb-8">
          {">"} run gaming_stats.sh
        </p>

        <TerminalCard className="max-w-lg mx-auto border-accent/30">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-4 text-center"
          >
            <p className="text-accent text-2xl">COMPETITIVE GAMING</p>

            <div className="space-y-2">
              <p className="text-text-primary font-bold">Top-3, NACT Fall 2024</p>
              <p className="text-text-body text-sm">Mobile Legends: Bang Bang</p>
              <p className="text-text-muted text-sm">North American Championship</p>
            </div>

            <div className="border-t border-border pt-4 mt-4">
              <p className="text-text-body text-xs italic leading-relaxed">
                &quot;Same skills, different arena — pattern recognition, team
                comms, performing under pressure, and structured VOD review.&quot;
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { label: "Reaction", value: "speed" },
                { label: "Team", value: "comms" },
                { label: "VOD", value: "review" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="text-text-primary text-xs font-bold">{item.value}</p>
                  <p className="text-text-muted text-xs">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </TerminalCard>
      </div>
    </section>
  );
}
