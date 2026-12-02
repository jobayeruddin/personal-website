"use client";

import { testimonials } from "@/content/testimonials";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function FeedbackSection() {
  return (
    <section
      aria-labelledby="feedback-heading"
      className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 lg:mb-16">
          <ScrollReveal delay={0}>
            <h2
              className="font-display font-semibold text-ink text-[clamp(28px,1.4rem+2vw,32px)]"
              id="feedback-heading"
            >
              Feedback
            </h2>
          </ScrollReveal>
        </header>

        <div className="flex flex-col gap-8 lg:gap-[40px] lg:flex-row">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.author} delay={index * 100}>
              <article className="flex-1 bg-white border border-[rgb(202,211,220)] rounded-[24px] p-6 lg:p-8 shadow-[0_0_48px_rgba(0,0,0,0.03)]">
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
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
