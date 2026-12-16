"use client";

import { useState } from "react";

import { siteConfig } from "@/content/site";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ContactPanel() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="relative rounded-[40px] sm:rounded-[56px] bg-gradient-to-b from-[#0A1F2A] to-black p-6 sm:p-8 lg:p-[104px] overflow-hidden">
          {/* Animated background stars */}
          <div aria-hidden="true" className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_70%)]" />
          </div>

          <div className="relative z-10 max-w-[65ch] mx-auto">
            <header className="mb-8 lg:mb-12 text-center">
              <ScrollReveal delay={0}>
                <div className="inline-flex flex-wrap items-center justify-center gap-3 mb-6">
                  <svg
                    aria-hidden="true"
                    className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0 text-accent"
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
                  <h2 className="font-display font-semibold text-white text-[32px] sm:text-[clamp(36px,2rem+4vw,48px)] leading-[1.3]">
                    Let&apos;s collaborate
                  </h2>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <p className="text-white/70 leading-[1.5] text-lg">
                  Write me an email and I will respond within 1 business day
                </p>
              </ScrollReveal>
            </header>

            <ScrollReveal delay={200}>
              <div className="relative flex flex-col sm:flex-row gap-3 max-w-[480px] mx-auto">
                <div className="flex-1 relative">
                  <button
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="w-full flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 bg-white/5 border border-white/30 rounded-[32px] text-white text-sm sm:text-base font-medium hover:bg-white/10 transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                    onClick={copyEmail}
                  >
                    <svg
                      aria-hidden="true"
                      className="w-5 h-5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                      />
                      <path
                        d="M8 12h8M8 16h8M8 8h8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                      />
                    </svg>
                    <span className="min-w-0 break-all">{copied ? "Copied!" : siteConfig.email}</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="text-center text-white/50 text-sm mt-8">
                or contact me in social media
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
