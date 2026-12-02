"use client";

import { useEffect, useState } from "react";

import { LinkActionButton } from "@/components/ui/ActionButton";
import { siteConfig } from "@/content/site";
import { ScrollReveal, StaggeredReveal } from "@/components/ui/ScrollReveal";
import { Placeholder } from "@/components/ui/Placeholder";

const featuredProjects = [
  {
    name: "Project Photon compliance platform",
    category: "SaaS ∙ Web App",
    slug: "photon-compliance",
  },
  {
    name: "ERP / POS and inventory software",
    category: "B2B ∙ Web App",
    slug: "erp-pos-inventory",
  },
  {
    name: "Meal recognition and logging application",
    category: "HealthTech ∙ Mobile App",
    slug: "meal-logging",
  },
];

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative w-full py-20 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] relative">
        <div className="hero-panel flex lg:flex-row items-center justify-between gap-12 lg:gap-16 px-0 lg:px-[104px]">
          <div className="flex flex-col gap-6 w-full lg:w-[433px] lg:pt-8">
            <ScrollReveal delay={0}>
              <h1
                className="font-display font-medium leading-[1.2] tracking-tight text-ink text-[clamp(31px,2.5rem+4.5vw,48px)]"
                id="hero-title"
              >
                <span className="block">I&apos;m crafting software that</span>
                <span className="block">users want to open again,</span>
                <span className="block">again, and again...</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <LinkActionButton
                  withStars
                  className="w-full sm:w-auto"
                  href="/contact"
                  size="large"
                  variant="primary"
                >
                  {siteConfig.primaryButton.label}
                </LinkActionButton>
                <LinkActionButton
                  className="w-full sm:w-auto"
                  href="/work"
                  size="large"
                  variant="secondary"
                >
                  {siteConfig.secondaryButton.label}
                </LinkActionButton>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="flex flex-wrap items-center gap-4 text-sm text-meta pt-4 border-t border-[rgb(202,211,220)]">
                <span className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="relative flex h-2 w-2">
                    <span className="absolute inset-0 rounded-full bg-green-500 animate-pulse" />
                    <span className="absolute inset-0 rounded-full bg-green-500 opacity-75" />
                  </span>
                  <span>{siteConfig.closingLine}</span>
                </span>
                <span aria-hidden="true" className="text-[rgb(202,211,220)]">
                  |
                </span>
                <span className="flex items-center gap-1.5">
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 text-meta"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                    <path
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                  <span>{siteConfig.location}</span>
                </span>
              </div>
            </ScrollReveal>
          </div>

          <div className="hidden lg:block relative w-full max-w-[389px]">
            <div className="relative aspect-square rounded-[40px] overflow-hidden bg-muted-bg border border-muted-border">
              {mounted && (
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <Placeholder
                    className="w-full h-full rounded-[32px] m-0 border-none"
                    label="Hero app preview"
                    src="https://picsum.photos/seed/hero-app-preview/600/600"
                  />
                </div>
              )}

              {/* Project preview cards overlay */}
              <StaggeredReveal
                className="absolute inset-0 p-4 pointer-events-none"
                stagger={100}
              >
                {featuredProjects.map((project, index) => (
                  <a
                    key={project.slug}
                    className="pointer-events-auto absolute block"
                    href={`/work/${project.slug}`}
                    style={{
                      top: `${15 + index * 22}%`,
                      left: index % 2 === 0 ? "8%" : "55%",
                      transform:
                        index % 2 === 0
                          ? "translateX(-10%)"
                          : "translateX(10%)",
                    }}
                  >
                    <div className="w-56 bg-white/90 backdrop-blur-sm border border-[rgb(202,211,220)] rounded-[8px] p-3 shadow-lg hover:shadow-xl transition-all duration-300 group">
                      <p className="text-xs font-medium text-meta uppercase tracking-wide mb-1">
                        {project.category}
                      </p>
                      <h4 className="font-display font-semibold text-ink text-sm leading-snug group-hover:text-accent transition-colors duration-220">
                        {project.name}
                      </h4>
                      <div className="flex items-center gap-1.5 mt-2 text-accent text-xs font-medium group-hover:gap-2 transition-all duration-220">
                        <span>View case study</span>
                        <svg
                          aria-hidden="true"
                          className="w-3 h-3 flex-shrink-0"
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
                    </div>
                  </a>
                ))}
              </StaggeredReveal>
            </div>

            {/* Location tag */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
              <div className="flex items-center gap-8 px-6 py-2 bg-white border border-[rgb(202,211,220)] rounded-full shadow-lg">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="flex h-4 w-4">
                    <svg
                      className="w-4 h-4 text-ink"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 2a6 6 0 00-6 6c0 5.222 6 12 6 12s6-6.778 6-12a6 6 0 00-6-6z" />
                      <path d="M10 6a2 2 0 110 4 2 2 0 010-4z" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-meta">
                    Dhaka, Bangladesh
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
