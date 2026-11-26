import { HeroModules } from "@/components/visuals/HeroModules";
import { LinkButton } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative w-full py-20 lg:py-28 px-5 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="flex flex-col gap-6">
            <h1 className="text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] leading-[1.02] font-[600] font-serif tracking-tight text-ink">
              Product-minded software engineer
            </h1>
            <p className="text-[clamp(1rem,0.96rem+0.2vw,1.125rem)] leading-[1.6] text-ink-muted max-w-[65ch]">
              I build useful software from early ideas to working products.
            </p>
            <p className="text-[clamp(1rem,0.96rem+0.2vw,1.125rem)] leading-[1.6] text-ink-muted max-w-[65ch]">
              I work across product thinking, frontend, APIs, and AI
              integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <LinkButton className="px-6 py-3" href="/work" variant="primary">
                Explore my work
              </LinkButton>
              <LinkButton className="px-6 py-3" href="/cv" variant="secondary">
                View CV
              </LinkButton>
            </div>
          </div>

          <div className="hidden lg:block">
            <HeroModules />
          </div>
        </div>

        <div className="lg:hidden mt-12">
          <HeroModules />
        </div>
      </div>
    </section>
  );
}
