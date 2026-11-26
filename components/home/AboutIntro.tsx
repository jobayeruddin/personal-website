import Link from "next/link";

import { about } from "@/content/about";
import { Placeholder } from "@/components/ui/Placeholder";

export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-heading"
      className="w-full py-24 px-5 sm:px-8 lg:px-16 bg-surface border-y border-rule"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-[65ch]">
          <div className="space-y-6">
            <header className="mb-4">
              <h2
                className="text-[clamp(1.875rem,1.4rem+2vw,3rem)] leading-[1.1] font-[600] font-serif tracking-tight text-ink"
                id="about-heading"
              >
                About
              </h2>
            </header>
            <div className="space-y-4 text-ink-muted leading-[1.6]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            {about.needsOwnerReview && (
              <span className="inline-block text-xs text-accent/70 font-mono">
                [needs owner review]
              </span>
            )}
          </div>

          <div className="lg:hidden">
            <Placeholder className="aspect-square" label="About visual" />
          </div>
        </div>

        <div className="mt-10 text-center lg:text-left">
          <Link
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
            href="/about"
          >
            Read more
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
  );
}
