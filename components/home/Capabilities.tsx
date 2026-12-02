import { capabilities } from "@/content/capabilities";

export function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 max-w-[65ch]">
          <h2
            className="font-display font-semibold leading-[1.1] tracking-tight text-ink text-[clamp(1.875rem,1.4rem+2vw,3rem)] mb-4"
            id="capabilities-heading"
          >
            Areas of my expertise
          </h2>
          <p className="text-ink-muted leading-[1.6] text-lg">
            I blend technical depth with product thinking to create high-impact
            digital products.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((group) => (
            <article
              key={group.group}
              className="bg-bg border border-rule rounded-[12px] p-6 lg:p-8 hover:border-accent/30 transition-colors duration-220"
            >
              <h3 className="font-display font-semibold text-ink mb-4 text-xl">
                {group.group}
              </h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      aria-hidden="true"
                      className="flex-shrink-0 w-5 h-5 text-accent mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                      />
                    </svg>
                    <span className="text-ink-muted leading-[1.5]">{item}</span>
                  </li>
                ))}
              </ul>
              {group.needsOwnerReview && (
                <span className="inline-block mt-4 text-xs text-accent/70 font-mono">
                  [needs owner review]
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
