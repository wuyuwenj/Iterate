"use client";

import { type Project } from "@/data/projects";
import { TerminalCard } from "@/components/ui/TerminalCard";
import Link from "next/link";

type Props = {
  project: Project;
};

export function ProjectDetail({ project }: Props) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 pt-24">
      <Link
        href="/projects"
        className="text-text-muted text-sm hover:text-text-primary transition-colors"
      >
        {">"} cd ../projects
      </Link>

      <p className="text-text-primary text-sm mt-6 mb-4">
        {">"} cat {project.slug}/README.md
      </p>

      <TerminalCard className="space-y-4">
        <h1 className="text-2xl font-bold text-accent">{project.name}</h1>
        <p className="text-text-muted text-sm">{project.tagline}</p>

        <p className="text-text-body text-sm leading-relaxed">
          {project.description}
        </p>

        {project.timeToMVP && (
          <p className="text-text-primary text-xs">
            time_to_mvp: {project.timeToMVP}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs border border-border text-text-muted px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent text-sm hover:text-accent-hover transition-colors"
            >
              [Live Demo]
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-primary text-sm hover:text-accent transition-colors"
            >
              [GitHub]
            </a>
          )}
        </div>
      </TerminalCard>
    </div>
  );
}
