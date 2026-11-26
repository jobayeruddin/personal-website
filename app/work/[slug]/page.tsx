import Link from "next/link";
import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { getProjectBySlug } from "@/content/projects";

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
        <Section size="lg" variant="default">
          <div className="max-w-[65ch] mx-auto">
            <Link
              className="inline-flex items-center gap-2 text-accent hover:underline font-medium mb-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
              href="/work"
            >
              ← Back to work
            </Link>

            <header className="mb-12">
              <h1 className="text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] leading-[1.02] font-[600] font-serif tracking-tight text-ink mb-4">
                {project.name}
              </h1>
              <p className="text-ink-muted leading-[1.6] text-lg mb-6">
                {project.summary || "TODO: one-line description"}
              </p>

              <dl className="grid sm:grid-cols-2 gap-4 text-sm">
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
                <div className="sm:col-span-2">
                  <dt className="text-ink-muted font-medium">Stack</dt>
                  <dd className="text-ink mt-1">
                    {project.stack.length > 0
                      ? project.stack.join(", ")
                      : "TODO: stack"}
                  </dd>
                </div>
              </dl>
            </header>

            <div className="prose prose-ink max-w-none space-y-10">
              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-3">
                  What problem was being solved?
                </h2>
                <p className="text-ink-muted leading-[1.6]">
                  {project.caseStudy.problem || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-3">
                  Who was it for?
                </h2>
                <p className="text-ink-muted leading-[1.6]">
                  {project.caseStudy.audience || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-3">
                  What was my exact role?
                </h2>
                <p className="text-ink-muted leading-[1.6]">
                  {project.caseStudy.myRole || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-3">
                  What did I build or decide?
                </h2>
                <p className="text-ink-muted leading-[1.6]">
                  {project.caseStudy.built || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-3">
                  What challenge or trade-off did I face?
                </h2>
                <p className="text-ink-muted leading-[1.6]">
                  {project.caseStudy.tradeoff || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-3">
                  What was the result?
                </h2>
                <p className="text-ink-muted leading-[1.6]">
                  {project.caseStudy.result || "TODO:"}
                </p>
              </section>

              <section>
                <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-3">
                  What would I improve next?
                </h2>
                <p className="text-ink-muted leading-[1.6]">
                  {project.caseStudy.next || "TODO:"}
                </p>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-rule flex flex-col sm:flex-row gap-4">
              <Link
                className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
                href="/work"
              >
                ← All projects
              </Link>
              <Link
                className="inline-flex items-center gap-2 bg-accent text-on-accent hover:opacity-90 px-4 py-2 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                href="/contact"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}

export async function generateStaticParams() {
  const { projects } = await import("@/content/projects");

  return projects.filter((p) => p.published).map((p) => ({ slug: p.slug }));
}
