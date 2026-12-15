"use client";

import type { Project } from "@/types/content";

import Link from "next/link";

import { Tag } from "@/components/ui/Tag";
import { Placeholder } from "@/components/ui/Placeholder";

interface ProjectCardProps {
  project: Project;
  size?: "default" | "large" | "mini";
}

export function ProjectCard({ project, size = "default" }: ProjectCardProps) {
  const isLarge = size === "large";
  const isMini = size === "mini";

  const baseClass =
    "group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[8px]";
  const coverRadius = isLarge ? "rounded-[56px]" : "rounded-[40px]";

  return (
    <article className={baseClass}>
      <Link className="block" href={`/work/${project.slug}`}>
        <div
          className={`relative aspect-square mb-4 overflow-hidden ${coverRadius} bg-muted-bg border border-muted-border`}
        >
          {project.visual ? (
            <img
              alt={project.visual.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              height={project.visual.height}
              loading="lazy"
              src={project.visual.src}
              width={project.visual.width}
            />
          ) : (
            <Placeholder
              className="w-full h-full m-0 rounded-none border-none"
              label={project.name}
              // src={project.placeholderSrc}
              
            />
          )}
        </div>

        <p className="text-[14px] font-medium text-[rgb(117,117,117)] uppercase tracking-wide mb-1">
          {project.category}
        </p>

        <h3 className="font-display font-semibold leading-[1.2] text-ink mb-2 group-hover:text-accent transition-colors duration-220 text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)]">
          {project.name}
        </h3>

        {!isMini && project.summary && (
          <p className="text-ink-muted text-sm leading-[1.5] mb-3 line-clamp-2">
            {project.summary}
          </p>
        )}

        {!isMini && project.stack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {project.stack.slice(0, 4).map((tech: string) => (
              <Tag key={tech} className="text-xs" variant="muted">
                {tech}
              </Tag>
            ))}
            {project.stack.length > 4 && (
              <Tag className="text-xs" variant="muted">
                +{project.stack.length - 4} more
              </Tag>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 text-sm font-medium text-accent group-hover:gap-3 transition-all duration-220">
          <span>Case study</span>
          <svg
            aria-hidden="true"
            className="w-4 h-4 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M9 5l7 7-7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
            />
          </svg>
        </div>
      </Link>
    </article>
  );
}
