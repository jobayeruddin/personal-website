import Link from "next/link";

import { siteConfig } from "@/content/site";
import { Placeholder } from "@/components/ui/Placeholder";

export function ContactBlock() {
  const closingLine =
    "If you're building something useful, I'd like to hear about it.";

  return (
    <section
      aria-labelledby="contact-heading"
      className="w-full py-24 px-5 sm:px-8 lg:px-16 bg-dark-bg text-dark-ink relative"
    >
      {/* Subtle wave edge between light and dark sections */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-8 w-full pointer-events-none overflow-hidden"
        style={{ zIndex: 1 }}
      >
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1200 50"
        >
          <path
            d="M0 50
               Q 200 30 400 40
               Q 600 50 800 35
               Q 1000 20 1200 40
               L 1200 50
               L 0 50 Z"
            fill="#F1F4F2"
            opacity="0.15"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-[1200px] relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="max-w-[65ch]">
            <h2
              className="text-[clamp(1.875rem,1.4rem+2vw,3rem)] leading-[1.1] font-[600] font-serif tracking-tight text-dark-ink mb-4"
              id="contact-heading"
            >
              Let&apos;s talk
            </h2>
            <p className="text-dark-muted leading-[1.6] mb-8">{closingLine}</p>

            <address className="not-italic space-y-4 text-base">
              <a
                className="inline-flex items-center gap-2 text-dark-ink hover:text-dark-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg rounded-[4px] px-2 py-1 font-medium"
                href={siteConfig.email}
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
                {siteConfig.email}
              </a>
              <div className="flex flex-wrap gap-4">
                {siteConfig.links.github && (
                  <a
                    className="inline-flex items-center gap-2 text-dark-muted hover:text-dark-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg rounded-[4px] px-2 py-1"
                    href={siteConfig.links.github}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12.026 2c-5.509 0-9.974 4.465-9.974 9.974 0 4.406 2.857 8.145 6.821 9.465.499.09.679-.217.679-.481 0-.237-.008-.865-.011-1.696-2.775.602-3.361-1.338-3.361-1.338-.452-1.152-1.107-1.459-1.107-1.459-.905-.619.069-.605.069-.605 1.002.07 1.527 1.028 1.527 1.028.89 1.524 2.336 1.084 2.902.829.091-.645.351-1.085.635-1.334-2.214-.251-4.542-1.107-4.542-4.93 0-1.087.389-1.979 1.024-2.675-.101-.253-.446-1.268.099-2.64 0 0 .837-.269 2.742 1.021a9.582 9.582 0 012.496-.336 9.554 9.554 0 012.496.336c1.906-1.291 2.742-1.021 2.742-1.021.545 1.372.203 2.387.099 2.64.64.696 1.024 1.587 1.024 2.675 0 3.833-2.33 4.675-4.552 4.922.355.308.675.916.675 1.846 0 1.334-.012 2.41-.012 2.737 0 .267.178.577.687.479C19.146 20.115 22 16.379 22 11.974 22 6.465 17.535 2 12.026 2z" />
                    </svg>
                    GitHub
                  </a>
                )}
                {siteConfig.links.linkedin && (
                  <a
                    className="inline-flex items-center gap-2 text-dark-muted hover:text-dark-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg rounded-[4px] px-2 py-1"
                    href={siteConfig.links.linkedin}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                )}
              </div>
            </address>

            <div className="mt-8 pt-8 border-t border-dark-muted/30">
              <Link
                className="inline-flex items-center gap-2 border border-dark-muted text-dark-ink hover:bg-dark-muted/20 px-4 py-2 rounded-[4px] font-medium transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-bg"
                href="/cv"
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
                View CV
              </Link>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <Placeholder
              className="aspect-square max-w-[300px] mx-auto"
              label="Contact visual"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
