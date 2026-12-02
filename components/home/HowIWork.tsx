import { processSteps } from "@/content/about";

export function HowIWork() {
  return (
    <section
      aria-labelledby="how-i-work-heading"
      className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-muted-bg border-y border-muted-border"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 max-w-[65ch]">
          <h2
            className="font-display font-semibold leading-[1.1] tracking-tight text-ink text-[clamp(1.875rem,1.4rem+2vw,3rem)] mb-4"
            id="how-i-work-heading"
          >
            How I work
          </h2>
          <p className="text-ink-muted leading-[1.6] text-lg">
            Six steps from problem to product. No rigid methodology — just what
            works.
          </p>
        </header>

        <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-8 lg:gap-x-12">
          {processSteps.map((step) => (
            <article
              key={step.step}
              className="relative flex flex-col lg:flex-row gap-6 lg:gap-8 group"
            >
              <div className="flex-shrink-0 w-12 lg:w-16">
                <span className="font-display font-semibold text-4xl lg:text-5xl text-rule/30 group-hover:text-accent/50 transition-colors duration-300">
                  {String(step.step).padStart(2, "0")}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)]">
                  {step.title}
                </h3>
                <p className="text-ink-muted leading-[1.6] text-base mb-4">
                  {step.description}
                </p>
                {step.dialogue && (
                  <div className="bg-bg border border-rule rounded-[8px] p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                        <svg
                          aria-hidden="true"
                          className="w-5 h-5 text-accent"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-sm text-ink">
                          {step.dialogue.persona}
                        </p>
                        <p className="text-sm text-ink-muted italic">
                          &ldquo;{step.dialogue.quote}&rdquo;
                        </p>
                      </div>
                    </div>
                    <div className="pl-11 border-l border-rule/50">
                      <p className="text-sm text-ink-muted">
                        Me:{" "}
                        <span className="text-ink">
                          &ldquo;{step.dialogue.response}&rdquo;
                        </span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
