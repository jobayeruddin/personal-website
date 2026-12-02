import Link from "next/link";

import { getFeaturedProjects } from "@/content/projects";
import { Tag } from "@/components/ui/Tag";
import { Placeholder } from "@/components/ui/Placeholder";

export function SelectedWork() {
  const projects = getFeaturedProjects();

  if (projects.length === 0) {
    return (
      <Placeholder
        className="max-w-[1200px] mx-auto"
        label="No featured projects configured"
      />
    );
  }

  return (
    <section
      aria-labelledby="selected-work-heading"
      className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12">
          <h2
            className="font-display font-semibold leading-[1.1] tracking-tight text-ink text-[clamp(1.875rem,1.4rem+2vw,3rem)]"
            id="selected-work-heading"
          >
            Selected work
          </h2>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.slug} className="group">
              <Link
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[8px]"
                href={`/work/${project.slug}`}
              >
                <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-[8px] bg-muted-bg border border-muted-border">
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
                    />
                  )}
                </div>

                <p className="text-xs font-medium text-ink-muted uppercase tracking-wide mb-1">
                  {project.category}
                </p>

                <h3 className="font-display font-semibold leading-[1.2] text-ink mb-2 group-hover:text-accent transition-colors duration-220 text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)]">
                  {project.name}
                </h3>
                <p className="text-ink-muted text-sm leading-[1.5] mb-3 line-clamp-2">
                  {project.summary || "TODO: one-line description"}
                </p>

                <div className="flex flex-wrap gap-2 mb-3">
                  {project.stack.slice(0, 4).map((tech) => (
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
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
            href="/work"
          >
            View all projects
            <svg
              aria-hidden="true"
              className="w-4 h-4"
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
          </Link>
        </div>
      </div>
    </section>
  );
}
