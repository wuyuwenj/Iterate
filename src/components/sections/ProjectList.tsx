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
    <section id="projects" className="px-6 md:px-20 py-12">
      <div className="max-w-4xl mx-auto">
        <p className="text-[#4ade80] mb-8 text-xl">
          {">"} ls ~/projects <span className="animate-cursor">█</span>
        </p>

        <div className="flex flex-wrap gap-4 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 text-sm border transition-colors duration-200 ${
                filter === cat
                  ? "border-[#4ade80] text-[#4ade80] bg-[#1a2332] shadow-[0_0_10px_rgba(74,222,128,0.2)]"
                  : "border-[#1e293b] text-[#64748b] bg-[#111827] hover:border-[#4ade80] hover:text-[#4ade80]"
              }`}
            >
              ./{cat}.sh
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
    >
      <Link href={`/projects/${project.slug}`} className="block h-full">
        <div className="p-5 h-full bg-[#111827] border border-[#1e293b] transition-all duration-200 hover:bg-[#1a2332] hover:border-[#4ade80] hover:shadow-[0_0_15px_rgba(74,222,128,0.4)] group flex flex-col">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[#4ade80] font-bold group-hover:underline">
              {project.slug}/
            </span>
            {project.featured && (
              <span className="text-xs text-[#f97316] border border-[#f97316] px-2 py-0.5 bg-[#f97316]/10">
                *FEATURED*
              </span>
            )}
          </div>

          <span className="text-[#e2e8f0] mb-2">{project.name}</span>
          <span className="text-[#64748b] text-sm mt-auto">{project.tagline}</span>

          <div className="text-xs text-[#64748b] mt-4 flex gap-2">
            <span>permissions:</span>
            <span className="text-[#4ade80]">drwxr-xr-x</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
