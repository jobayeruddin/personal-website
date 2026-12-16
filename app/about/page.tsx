import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  about,
  whatStandsOut,
  processSteps,
  languages,
  interests,
} from "@/content/about";
import { testimonials } from "@/content/testimonials";
import { certificates } from "@/content/certificates";
import { Placeholder } from "@/components/ui/Placeholder";
import { Certificate } from "@/components/ui/Certificate";
import { ScrollReveal, StaggeredReveal } from "@/components/ui/ScrollReveal";
import { PillTag } from "@/components/ui/PillTag";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          aria-labelledby="about-heading"
          className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-[1200px]">
            <div className="relative flex flex-col lg:flex-row items-center gap-10 lg:gap-12 xl:gap-[104px]">
              {/* Left side - content */}
              <div className="w-full lg:w-[520px] order-2 lg:order-1 space-y-6">
                <header className="mb-4">
                  <h1
                    className="font-display font-semibold leading-[1.02] tracking-tight text-ink text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)]"
                    id="about-heading"
                  >
                    About me
                  </h1>
                </header>
                <div className="space-y-4 text-body leading-[1.6] text-lg">
                  {about.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  {languages.map((lang) => (
                    <PillTag key={lang.name} className="gap-2">
                      <span aria-hidden="true" className="text-xl">
                        {lang.flag}
                      </span>
                      <span>{lang.name}</span>
                    </PillTag>
                  ))}
                </div>
                {about.needsOwnerReview && (
                  <span className="inline-block text-xs text-accent/70 font-mono">
                    [needs owner review]
                  </span>
                )}
              </div>

              {/* Right side - portrait/workspace */}
              <div className="hidden lg:block w-full lg:w-[380px] order-1 lg:order-2">
                <div className="relative aspect-square rounded-[56px] overflow-hidden ">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {/* <Placeholder
                      className="w-full h-full rounded-[48px] m-0 border-none"
                      label="About portrait"
                      src="https://picsum.photos/seed/about-portrait/600/600"
                    /> */}
                  </div>

                  {/* Spinning ring decoration */}
                  {/* <div
                    aria-hidden="true"
                    className="absolute top-[50px] right-[50px] w-12 h-12 rounded-full border-4 border-white/30 border-t-ink animate-spin"
                  /> */}

                  {/* Language tags overlay */}
                  {/* <div className="absolute bottom-[27px] left-[44px] flex items-center gap-12 px-4 py-3 bg-black backdrop-blur-md rounded-[28px] border border-white/20">
                    <span className="flex items-center gap-2 text-white">
                      <span className="text-xl">{languages[0]?.flag}</span>
                      <span className="text-sm font-medium">
                        {languages[0]?.name}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 text-white">
                      <span className="text-xl">{languages[1]?.flag}</span>
                      <span className="text-sm font-medium">
                        {languages[1]?.name}
                      </span>
                    </span>
                  </div> */}

                  {/* Green status dot */}
                  {/* <div
                    aria-hidden="true"
                    className="absolute bottom-[70px] left-[286px] w-6 h-6 rounded-full bg-green-500 border-4 border-green-500/20"
                  /> */}
                </div>
              </div>
            </div>

            {/* What stands out */}
            <div className="mt-16 lg:mt-24">
              <h2 className="font-display font-semibold text-ink mb-8 text-[clamp(24px,1.4rem+1vw,32px)]">
                What stands me out
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {whatStandsOut.map((item) => (
                  <article
                    key={item.title}
                    className="bg-white border border-[rgb(202,211,220)] rounded-[12px] p-6 hover:border-accent/30 transition-colors duration-220"
                  >
                    <h3 className="font-display font-semibold text-ink mb-2 text-lg">
                      {item.title}
                    </h3>
                    <p className="text-body leading-[1.6]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Process */}
            <div className="mt-16 lg:mt-24">
              <h2 className="font-display font-semibold text-ink mb-8 text-[clamp(24px,1.4rem+1vw,32px)]">
                My engineering process
              </h2>
              <div className="space-y-12">
                {processSteps.map((step) => (
                  <article
                    key={step.step}
                    className="relative flex flex-col lg:flex-row gap-6 lg:gap-8 group"
                  >
                    <div className="flex-shrink-0 w-12 lg:w-16">
                      <span className="font-display font-semibold text-4xl lg:text-5xl text-[rgb(202,211,220)] group-hover:text-accent/50 transition-colors duration-300">
                        {String(step.step).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold leading-[1.2] text-ink mb-3 text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)]">
                        {step.title}
                      </h3>
                      <p className="text-body leading-[1.6] text-base mb-4">
                        {step.description}
                      </p>
                      {step.dialogue && (
                        <div className="bg-white border border-[rgb(202,211,220)] rounded-[8px] p-4">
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
                              <p className="text-sm text-body italic">
                                &ldquo;{step.dialogue.quote}&rdquo;
                              </p>
                            </div>
                          </div>
                          <div className="pl-11 border-l border-[rgb(202,211,220)]/50">
                            <p className="text-sm text-body">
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

            {/* Languages */}
            {/* <div className="mt-16 lg:mt-24">
              <h2 className="font-display font-semibold text-ink mb-8 text-[clamp(24px,1.4rem+1vw,32px)]">
                No matter what language it is — I speak it!
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-[800px]">
                {languages.map((lang) => (
                  <article
                    key={lang.name}
                    className="bg-white border border-[rgb(202,211,220)] rounded-[12px] p-4 flex items-center gap-4"
                  >
                    <span aria-hidden="true" className="text-2xl">
                      {lang.flag}
                    </span>
                    <div>
                      <p className="font-medium text-ink">{lang.name}</p>
                      <p className="text-sm text-body">{lang.proficiency}</p>
                    </div>
                    {lang.needsOwnerReview && (
                      <span className="ml-auto text-xs text-accent/70 font-mono">
                        [needs owner review]
                      </span>
                    )}
                  </article>
                ))}
              </div>
            </div> */}

            {/* Interests */}
            {/* <div className="mt-16 lg:mt-24">
              <h2 className="font-display font-semibold text-ink mb-8 text-[clamp(24px,1.4rem+1vw,32px)]">
                Personal interests
              </h2>
              <ul className="flex flex-wrap gap-3">
                {interests.map((interest) => (
                  <li
                    key={interest.name}
                    className="px-4 py-2 bg-white border border-[rgb(202,211,220)] rounded-[9999px] text-sm text-body"
                  >
                    {interest.name}
                  </li>
                ))}
              </ul>
            </div> */}

            {/* CTA */}
            {/* <div className="mt-16 lg:mt-24 pt-8 border-t border-[rgb(202,211,220)] text-center lg:text-left">
              <h3 className="font-display font-semibold text-ink mb-4 text-xl">
                See my work in action
              </h3>
              <Link
                className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
                href="/work"
              >
                See portfolio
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
            </div> */}

            {/* Certificates */}
            {/* <div className="mt-16 lg:mt-24">
              <h2 className="font-display font-semibold text-ink mb-8 text-[clamp(24px,1.4rem+1vw,32px)]">
                Certificates
              </h2>
              <p className="text-body mb-8 max-w-[65ch]">
                Click on a certificate to verify credential.
              </p>
              <StaggeredReveal
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                stagger={80}
              >
                {certificates.map((cert) => (
                  <ScrollReveal key={cert.name}>
                    <Certificate
                      certificate={cert}
                      placeholderSrc={`https://picsum.photos/seed/${encodeURIComponent(cert.name)}/648/458`}
                    />
                  </ScrollReveal>
                ))}
              </StaggeredReveal>
            </div> */}

            {/* Testimonials */}
            {/* <div className="mt-16 lg:mt-24">
              <h2 className="font-display font-semibold text-ink mb-8 text-[clamp(24px,1.4rem+1vw,32px)]">
                Feedback
              </h2>
              <div className="flex flex-col gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <article
                    key={testimonial.author}
                    className="bg-white border border-[rgb(202,211,220)] rounded-[24px] p-6 lg:p-8 shadow-[0_0_48px_rgba(0,0,0,0.03)]"
                  >
                    <blockquote className="mb-6">
                      <p className="text-body leading-[1.5] text-base">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                    </blockquote>
                    <footer className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-muted-bg flex items-center justify-center overflow-hidden">
                        <div
                          aria-hidden="true"
                          className="w-full h-full bg-gradient-to-br from-accent/10 to-accent/5"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-ink">
                          {testimonial.author}
                        </p>
                        <p className="text-sm text-meta">
                          {testimonial.role} at {testimonial.company}
                        </p>
                      </div>
                    </footer>
                    {testimonial.needsOwnerReview && (
                      <span className="inline-block mt-4 text-xs text-accent/70 font-mono">
                        [needs owner review]
                      </span>
                    )}
                  </article>
                ))}
              </div>
            </div> */}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
