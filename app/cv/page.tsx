import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { PrintButton } from "@/components/ui/PrintButton";
import { cv } from "@/content/cv";

export default function CVPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Section size="lg" variant="default">
          <div className="max-w-[65ch] mx-auto">
            <header className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <h1 className="text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] leading-[1.02] font-[600] font-serif tracking-tight text-ink mb-2">
                  CV
                </h1>
                <p className="text-ink-muted leading-[1.6]">{cv.summary}</p>
              </div>
              <div className="flex gap-3">
                <PrintButton>Print / Save as PDF</PrintButton>
                <a
                  className="touch-target px-4 py-2 text-sm font-medium bg-accent text-on-accent hover:opacity-90 active:opacity-70 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  download="jobayer-uddin-cv.pdf"
                  href="/cv/jobayer-uddin-cv.pdf"
                >
                  Download PDF
                </a>
              </div>
            </header>

            <div className="space-y-12">
              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-4 border-b border-rule pb-2">
                  Experience
                </h2>
                <dl className="space-y-8">
                  {cv.experience.map((job, idx) => (
                    <div key={idx} className="border-l-2 border-rule pl-4">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                        <dt className="font-semibold text-ink">{job.title}</dt>
                        <dd className="text-ink-muted text-sm font-mono">
                          {job.dates}
                        </dd>
                      </div>
                      <dd className="text-ink-muted">{job.company}</dd>
                      <ul className="mt-3 space-y-1 list-disc list-inside text-ink-muted">
                        {job.bullets.map((bullet, bi) => (
                          <li key={bi}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </dl>
              </section>

              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-4 border-b border-rule pb-2">
                  Projects
                </h2>
                <dl className="space-y-6">
                  {cv.projects.map((project, idx) => (
                    <div key={idx} className="border-l-2 border-rule pl-4">
                      <dt className="font-semibold text-ink">{project.name}</dt>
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
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-4 border-b border-rule pb-2">
                  Capabilities
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {cv.capabilities.map((cap, idx) => (
                    <li
                      key={idx}
                      className="bg-rule text-ink px-3 py-1 rounded-[4px] text-sm"
                    >
                      {cap}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-4 border-b border-rule pb-2">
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
                View projects
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
