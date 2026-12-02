"use client";

import Link from "next/link";

import { getPublishedProjects } from "@/content/projects";
import { ProjectCard } from "@/components/home/ProjectCard";
import { ScrollReveal, StaggeredReveal } from "@/components/ui/ScrollReveal";

export function WorksRows() {
  const projects = getPublishedProjects();

  if (projects.length === 0) {
    return null;
  }

  // Row 1: first 3 projects as default size
  const row1Projects = projects.slice(0, 3);
  // Row 2: next 2 as large, next 1 as mini
  const row2Large = projects.slice(3, 5);
  const row2Mini = projects.slice(5, 6);

  return (
    <>
      {/* Works Row 1 */}
      <div
        aria-label="Featured works"
        className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-[1200px]">
          <StaggeredReveal className="grid gap-8 lg:grid-cols-3" stagger={100}>
            {row1Projects.map((project) => (
              <ScrollReveal key={project.slug} delay={0}>
                <ProjectCard project={project} size="default" />
              </ScrollReveal>
            ))}
          </StaggeredReveal>
        </div>
      </div>

      {/* Works Row 2 */}
      {row2Large.length > 0 || row2Mini.length > 0 ? (
        <div
          aria-label="More works"
          className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-[1200px]">
            <div className="grid gap-8 lg:grid-cols-3">
              {row2Large.map((project, index) => (
                <ScrollReveal key={project.slug} delay={index * 100}>
                  <ProjectCard project={project} size="large" />
                </ScrollReveal>
              ))}
              {row2Mini.map((project) => (
                <ScrollReveal key={project.slug} delay={100}>
                  <ProjectCard project={project} size="mini" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* See all works CTA */}
      <div className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1200px] text-center">
          <Link
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
            href="/work"
          >
            See all my works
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
    </>
  );
}
