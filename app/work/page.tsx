import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getPublishedProjects } from "@/content/projects";
import { ProjectCard } from "@/components/home/ProjectCard";
import { Placeholder } from "@/components/ui/Placeholder";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function WorkPage() {
  const projects = getPublishedProjects();

  return (
    <>
      <SiteHeader />
      <main>
        <section
          aria-labelledby="work-heading"
          className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-12 lg:mb-16 max-w-[65ch]">
              <h1
                className="font-display font-semibold leading-[1.02] tracking-tight text-ink text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] mb-4"
                id="work-heading"
              >
                Portfolio
              </h1>
              <p className="text-body leading-[1.6] text-lg">
                I&apos;m proud of the work I&apos;ve done in my career, and
                I&apos;m excited to share it with you. There are explained in
                detail case studies as well as UI/UX inspiration shots.
              </p>
            </header>

            {projects.length === 0 ? (
              <Placeholder
                className="max-w-[1200px] mx-auto"
                label="No published projects configured"
              />
            ) : (
              <>
                <div className="space-y-16">
                  {Object.entries(
                    projects.reduce(
                      (acc, project) => {
                        if (!acc[project.category]) acc[project.category] = [];
                        acc[project.category].push(project);

                        return acc;
                      },
                      {} as Record<string, typeof projects>,
                    ),
                  ).map(([category, categoryProjects]) => (
                    <div key={category} className="space-y-6">
                      <h2 className="font-display font-semibold text-ink text-[clamp(24px,1.4rem+1vw,32px)] mb-6">
                        {category}
                      </h2>
                      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {categoryProjects.map((project, index) => (
                          <ScrollReveal key={project.slug} delay={index * 100}>
                            <ProjectCard project={project} size="default" />
                          </ScrollReveal>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
