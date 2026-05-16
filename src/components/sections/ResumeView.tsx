"use client";

import { motion } from "framer-motion";
import { experience, skills, education } from "@/data/resume";
import { TerminalCard } from "@/components/ui/TerminalCard";

export function ResumeView() {
  return (
    <section id="resume" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <p className="text-text-primary text-sm mb-8">
          {">"} cat resume.json --pretty
        </p>

        {/* Experience */}
        <div className="space-y-6">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <TerminalCard>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-accent font-bold">{exp.company}</h3>
                    <p className="text-text-primary text-sm">{exp.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-text-muted text-xs">{exp.period}</p>
                    <p className="text-text-muted text-xs">{exp.location}</p>
                  </div>
                </div>
                <p className="text-text-muted text-xs mb-3">{exp.context}</p>
                <ul className="space-y-2">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="text-text-body text-xs flex gap-2">
                      <span className="text-text-primary shrink-0">-</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </TerminalCard>
            </motion.div>
          ))}
        </div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <p className="text-text-primary text-sm mb-4">{">"} echo $SKILLS</p>
          <TerminalCard>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="mb-3 last:mb-0">
                <span className="text-text-primary text-xs">{category}: </span>
                <span className="text-text-body text-xs">
                  {items.join(" | ")}
                </span>
              </div>
            ))}
          </TerminalCard>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <p className="text-text-primary text-sm mb-4">{">"} cat education.log</p>
          <div className="space-y-3">
            {education.map((edu, i) => (
              <TerminalCard key={i}>
                <p className="text-accent text-sm font-bold">{edu.institution}</p>
                <p className="text-text-body text-xs">{edu.program}</p>
                <p className="text-text-muted text-xs">{edu.period}</p>
              </TerminalCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
