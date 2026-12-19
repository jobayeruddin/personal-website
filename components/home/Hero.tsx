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
      className="relative w-full py-12 sm:py-16 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-max relative">
        <div className="hero-panel flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8 xl:gap-16">
          <div className="flex flex-col gap-6 w-full lg:w-108.25 lg:shrink-0 lg:pt-8 order-2 lg:order-1">
            <ScrollReveal delay={0}>
              <h1
                className="font-display font-medium leading-[1.2] tracking-tight text-ink text-[clamp(31px,2.5rem+4.5vw,48px)]"
                id="hero-title"
              >
                {/* <span className="block">I&apos;m crafting software that</span>
                <span className="block">users want to open again,</span>
                <span className="block">again, and again...</span> */}
                <span className="block">Crafting softwares</span>
                <span className="block">of the User,</span>
                <span className="block">as a User,</span>
                <span className="block">for the User</span>


              </h1>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                {/* <LinkActionButton
                  withStars
                  className="w-full sm:w-auto"
                  href="/contact"
                  size="large"
                  variant="primary"
                >
                  {siteConfig.primaryButton.label}
                </LinkActionButton> */}
                <LinkActionButton
                  download
                  className="w-full sm:w-auto"
                  href="/Jobayer_Uddin_Resume.pdf"
                  size="large"
                  variant="primary"
                >
                  Download Resume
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

            {/* <ScrollReveal delay={200}>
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
            </ScrollReveal> */}
          </div>

          <div className="relative w-full max-w-[304px] mx-auto lg:mx-0 lg:max-w-[280px] xl:max-w-[304px] flex flex-col gap-6 lg:gap-8 items-center justify-center order-1 lg:order-2">
            <div className="block w-full relative aspect-square rounded-xl overflow-hidden bg-muted-bg border border-muted-border">
              {mounted && (
                <div className=" inset-0 p-4 aspect-square">
                  <div className="w-full h-full relative rounded-[22px] overflow-hidden">

                  <Placeholder
                    className="object-cover object-[30%_30%] scale-180 w-full h-full m-0 border-none "
                    label="Hero app preview"
                    src="/images/dp_image.jpeg"
                  />
                  </div>
                </div>
              )}

              {/* Project preview cards overlay */}
              {/* <StaggeredReveal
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
              </StaggeredReveal> */}
            </div>

            {/* Location tag */}
            <div className="w-full flex justify-center">
              <div className="flex items-center gap-3 sm:gap-6 lg:gap-8 px-4 sm:px-6 py-2 max-w-full bg-white border border-[rgb(202,211,220)] rounded-full shadow-lg">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true" className="relative flex h-2 w-2">
                    <span className="absolute inset-0 rounded-full bg-green-500 animate-pulse" />
                    <span className="absolute inset-0 rounded-full bg-green-500 opacity-75" />
                  </span>
                  <span className="text-sm font-medium text-meta">
                    Available for remote work and freelance opportunities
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
