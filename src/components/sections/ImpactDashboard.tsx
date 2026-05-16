"use client";

import { CountUp } from "@/components/ui/CountUp";
import { TerminalCard } from "@/components/ui/TerminalCard";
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
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-text-primary text-sm mb-8"
        >
          {">"} run metrics --animate
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {stats.map((stat) => (
            <TerminalCard key={stat.label} className="text-center">
              <CountUp
                end={stat.value}
                suffix={stat.suffix}
                className="text-3xl font-bold text-text-primary block"
              />
              <p className="text-text-body text-xs mt-2">{stat.label}</p>
              <p className="text-text-muted text-xs mt-1 hidden md:block">{stat.detail}</p>
            </TerminalCard>
          ))}
        </div>
      </div>
    </section>
  );
}
