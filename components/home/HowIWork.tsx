import { process } from "@/content/process";

export function HowIWork() {
  return (
    <section
      aria-labelledby="how-i-work-heading"
      className="w-full py-24 px-5 sm:px-8 lg:px-16 bg-surface border-y border-rule"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 max-w-[65ch]">
          <h2
            className="text-[clamp(1.875rem,1.4rem+2vw,3rem)] leading-[1.1] font-[600] font-serif tracking-tight text-ink mb-4"
            id="how-i-work-heading"
          >
            How I work
          </h2>
          <p className="text-ink-muted leading-[1.6]">
            Four steps from problem to product. No rigid methodology — just what
            works.
          </p>
        </header>

        <ol className="grid gap-8 lg:grid-cols-4 max-w-[1200px]">
          {process.map((step) => (
            <li key={step.step} className="relative">
              <div className="mb-4">
                <span className="font-mono text-3xl font-semibold text-rule/50 lg:text-4xl">
                  {String(step.step).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-3">
                {step.title}
              </h3>
              <p className="text-ink-muted leading-[1.6] text-base">
                {step.explanation}
              </p>
              {step.needsOwnerReview && (
                <span className="inline-block mt-3 text-xs text-accent/70 font-mono">
                  [needs owner review]
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
