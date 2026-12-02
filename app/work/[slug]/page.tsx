import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getProjectBySlug } from "@/content/projects";
import { Tag } from "@/components/ui/Tag";

interface WorkSlugPageProps {
  params: Promise<{ slug: string }>;
}

export default async function WorkSlugPage({ params }: WorkSlugPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section
          aria-labelledby="project-heading"
          className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-[1200px]">
            <Link
              className="inline-flex items-center gap-2 text-accent hover:underline font-medium mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
              href="/work"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M15 19l-7-7 7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
              Back to portfolio
            </Link>

            <header className="mb-12">
              <p className="text-xs font-medium text-ink-muted uppercase tracking-wide mb-2">
                {project.category}
              </p>
              <h1
                className="font-display font-semibold leading-[1.02] tracking-tight text-ink text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] mb-4"
                id="project-heading"
              >
                {project.name}
              </h1>
              <p className="text-ink-muted leading-[1.6] text-lg mb-6 max-w-[65ch]">
                {project.summary || "TODO: one-line description"}
              </p>

              <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm mb-8">
                <div>
                  <dt className="text-ink-muted font-medium">Role</dt>
                  <dd className="text-ink mt-1">
                    {project.role || "TODO: your exact role"}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted font-medium">Status</dt>
                  <dd className="text-ink mt-1">
                    {project.status || "TODO: status"}
                  </dd>
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <dt className="text-ink-muted font-medium">Stack</dt>
                  <dd className="text-ink mt-1 flex flex-wrap gap-2">
                    {project.stack.length > 0 ? (
                      project.stack.map((tech) => (
                        <Tag key={tech} className="text-xs" variant="muted">
                          {tech}
                        </Tag>
                      ))
                    ) : (
                      <span className="text-ink-muted">TODO: stack</span>
                    )}
                  </dd>
                </div>
              </dl>

              {project.visual && (
                <div className="relative aspect-[4/3] mb-12 overflow-hidden rounded-[12px] bg-muted-bg border border-muted-border">
                  <img
                    alt={project.visual.alt}
                    className="w-full h-full object-cover"
                    height={project.visual.height}
                    src={project.visual.src}
                    width={project.visual.width}
                  />
                </div>
              )}
            </header>

            <div className="prose prose-ink max-w-[65ch] space-y-12">
              <section>
                <h2 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-2xl">
                  What problem was being solved?
                </h2>
                <p className="text-ink-muted leading-[1.6] text-lg">
                  {project.caseStudy.problem || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-2xl">
                  Who was it for?
                </h2>
                <p className="text-ink-muted leading-[1.6] text-lg">
                  {project.caseStudy.audience || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-2xl">
                  What was my exact role?
                </h2>
                <p className="text-ink-muted leading-[1.6] text-lg">
                  {project.caseStudy.myRole || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-2xl">
                  What did I build or decide?
                </h2>
                <p className="text-ink-muted leading-[1.6] text-lg">
                  {project.caseStudy.built || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-2xl">
                  What challenge or trade-off did I face?
                </h2>
                <p className="text-ink-muted leading-[1.6] text-lg">
                  {project.caseStudy.tradeoff || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-2xl">
                  What was the result?
                </h2>
                <p className="text-ink-muted leading-[1.6] text-lg">
                  {project.caseStudy.result || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-2xl">
                  What would I improve next?
                </h2>
                <p className="text-ink-muted leading-[1.6] text-lg">
                  {project.caseStudy.next || "TODO:"}
                </p>
              </section>
            </div>

            <div className="mt-16 pt-8 border-t border-rule flex flex-col sm:flex-row gap-4">
              <Link
                className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
                href="/work"
              >
                <svg
                  aria-hidden="true"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M15 19l-7-7 7-7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
                All projects
              </Link>
              <Link
                className="inline-flex items-center gap-2 bg-accent text-on-accent hover:opacity-90 px-4 py-2 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                href="/contact"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export async function generateStaticParams() {
  const { projects } = await import("@/content/projects");

  return projects.filter((p) => p.published).map((p) => ({ slug: p.slug }));
}
