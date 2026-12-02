import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { cv } from "@/content/cv";
import { siteConfig } from "@/content/site";
import { PrintButton } from "@/components/ui/PrintButton";

export default function CVPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          aria-labelledby="cv-heading"
          className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 max-w-[800px]">
              <div>
                <h1
                  className="font-display font-semibold leading-[1.02] tracking-tight text-ink text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] mb-2"
                  id="cv-heading"
                >
                  CV / Résumé
                </h1>
                <p className="text-ink-muted leading-[1.6] text-lg max-w-[65ch]">
                  {cv.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  className="touch-target px-4 py-2 text-sm font-medium border border-rule text-ink hover:bg-muted-bg rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  download="jobayer-uddin-cv-en.pdf"
                  href="/cv/jobayer-uddin-cv-en.pdf"
                >
                  Download CV English version
                </a>
                <a
                  className="touch-target px-4 py-2 text-sm font-medium border border-rule text-ink hover:bg-muted-bg rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  download="jobayer-uddin-cv-bn.pdf"
                  href="/cv/jobayer-uddin-cv-bn.pdf"
                >
                  Download CV Bengali version
                </a>
                <PrintButton>Print / Save as PDF</PrintButton>
              </div>
            </header>

            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
              <div className="lg:col-span-1 space-y-8">
                <div>
                  <h2 className="font-display font-semibold text-ink mb-4 text-xl">
                    Contact
                  </h2>
                  <dl className="space-y-4 text-sm">
                    <div>
                      <dt className="font-medium text-ink">Email</dt>
                      <dd className="text-ink-muted">
                        <a
                          className="hover:text-accent"
                          href={`mailto:${siteConfig.email}`}
                        >
                          {siteConfig.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-ink">LinkedIn</dt>
                      <dd className="text-ink-muted">
                        {siteConfig.links.linkedin && (
                          <a
                            className="hover:text-accent"
                            href={siteConfig.links.linkedin}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {siteConfig.links.linkedin
                              .replace("https://", "")
                              .replace("http://", "")}
                          </a>
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-ink">Portfolio</dt>
                      <dd className="text-ink-muted">
                        <Link className="hover:text-accent" href="/work">
                          /work
                        </Link>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-ink">Location</dt>
                      <dd className="text-ink-muted">Dhaka, Bangladesh</dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <h2 className="font-display font-semibold text-ink mb-4 text-xl">
                    Summary
                  </h2>
                  <p className="text-ink-muted leading-[1.6]">{cv.summary}</p>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-10">
                <section>
                  <h2 className="font-display font-semibold text-ink mb-6 text-xl border-b border-rule pb-2">
                    Experience
                  </h2>
                  <dl className="space-y-8">
                    {cv.experience.map((job, idx) => (
                      <div key={idx} className="border-l-2 border-rule pl-6">
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                          <dt className="font-semibold text-ink">
                            {job.title}
                          </dt>
                          <dd className="text-ink-muted text-sm font-mono">
                            {job.dates}
                          </dd>
                        </div>
                        <dd className="text-ink-muted mb-3">{job.company}</dd>
                        <ul className="space-y-1 list-disc list-inside text-ink-muted text-sm">
                          {job.bullets.map((bullet, bi) => (
                            <li key={bi}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </dl>
                </section>

                <section>
                  <h2 className="font-display font-semibold text-ink mb-6 text-xl border-b border-rule pb-2">
                    Projects
                  </h2>
                  <dl className="space-y-6">
                    {cv.projects.map((project, idx) => (
                      <div key={idx} className="border-l-2 border-rule pl-6">
                        <dt className="font-semibold text-ink">
                          {project.name}
                        </dt>
                        <dd className="text-ink-muted mt-1">
                          {project.description}
                        </dd>
                        <dd className="text-ink-muted text-sm mt-1">
                          <strong>Role:</strong> {project.role}
                        </dd>
                        <dd className="text-ink-muted text-sm mt-1">
                          <strong>Stack:</strong> {project.stack.join(", ")}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section>
                  <h2 className="font-display font-semibold text-ink mb-6 text-xl border-b border-rule pb-2">
                    Capabilities
                  </h2>
                  <ul className="flex flex-wrap gap-2">
                    {cv.capabilities.map((cap, idx) => (
                      <li
                        key={idx}
                        className="bg-muted-bg text-ink px-3 py-1 rounded-[4px] text-sm border border-rule"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="font-display font-semibold text-ink mb-6 text-xl border-b border-rule pb-2">
                    Education
                  </h2>
                  <dl className="space-y-4">
                    {cv.education.map((edu, idx) => (
                      <div key={idx}>
                        <dt className="font-semibold text-ink">{edu.degree}</dt>
                        <dd className="text-ink-muted">{edu.school}</dd>
                        <dd className="text-ink-muted text-sm font-mono">
                          {edu.year}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </div>
            </div>

            {cv.needsOwnerReview && (
              <p className="mt-8 text-xs text-accent/70 font-mono">
                [needs owner review]
              </p>
            )}

            <div className="mt-12 pt-8 border-t border-rule flex flex-col sm:flex-row gap-4">
              <Link
                className="inline-flex items-center gap-2 bg-accent text-on-accent hover:opacity-90 px-4 py-2 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                href="/contact"
              >
                Get in touch
              </Link>
              <Link
                className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
                href="/work"
              >
                See portfolio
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
      </main>
      <SiteFooter />
    </>
  );
}
