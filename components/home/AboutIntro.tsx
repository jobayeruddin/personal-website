import Link from "next/link";

import { about, whatStandsOut, languages, interests } from "@/content/about";
import { Placeholder } from "@/components/ui/Placeholder";

export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-heading"
      className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-bg"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-6">
            <header className="mb-4">
              <h2
                className="font-display font-semibold leading-[1.1] tracking-tight text-ink text-[clamp(1.875rem,1.4rem+2vw,3rem)]"
                id="about-heading"
              >
                Let&apos;s get to know each other, I&apos;m Jobayer
              </h2>
            </header>
            <div className="space-y-4 text-ink-muted leading-[1.6] text-lg">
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

          <div className="hidden lg:block">
            <div className="aspect-square rounded-[12px] overflow-hidden bg-muted-bg border border-muted-border">
              <Placeholder
                className="w-full h-full m-0 rounded-none border-none"
                label="About visual"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <h3 className="font-display font-semibold text-ink mb-8 text-2xl">
            What stands me out
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whatStandsOut.map((item) => (
              <article
                key={item.title}
                className="bg-bg border border-rule rounded-[12px] p-6 hover:border-accent/30 transition-colors duration-220"
              >
                <h4 className="font-display font-semibold text-ink mb-2 text-lg">
                  {item.title}
                </h4>
                <p className="text-ink-muted leading-[1.6]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <h3 className="font-display font-semibold text-ink mb-8 text-2xl">
            No matter what language it is — I speak it!
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-[800px]">
            {languages.map((lang) => (
              <article
                key={lang.name}
                className="bg-bg border border-rule rounded-[12px] p-4 flex items-center gap-4"
              >
                <span aria-hidden="true" className="text-2xl">
                  {lang.flag}
                </span>
                <div>
                  <p className="font-medium text-ink">{lang.name}</p>
                  <p className="text-sm text-ink-muted">{lang.proficiency}</p>
                </div>
                {lang.needsOwnerReview && (
                  <span className="ml-auto text-xs text-accent/70 font-mono">
                    [needs owner review]
                  </span>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <h3 className="font-display font-semibold text-ink mb-8 text-2xl">
            Personal interests
          </h3>
          <ul className="flex flex-wrap gap-3">
            {interests.map((interest) => (
              <li
                key={interest.name}
                className="px-4 py-2 bg-bg border border-rule rounded-[9999px] text-sm text-ink-muted"
              >
                {interest.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center lg:text-left">
          <Link
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
            href="/about"
          >
            Learn more about me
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
