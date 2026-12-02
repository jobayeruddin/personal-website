import type { Testimonial as TestimonialType } from "@/types/content";

interface TestimonialProps {
  testimonial: TestimonialType;
}

export function Testimonial({ testimonial }: TestimonialProps) {
  return (
    <article className="bg-bg border border-rule rounded-[12px] p-6 lg:p-8">
      <blockquote className="text-ink-muted leading-[1.6] text-lg mb-6 relative">
        <span
          aria-hidden="true"
          className="text-ink/20 text-6xl leading-none absolute -top-2 -left-1"
        >
          &ldquo;
        </span>
        <p className="relative z-10">&ldquo;{testimonial.quote}&rdquo;</p>
      </blockquote>
      <footer className="flex items-center gap-4">
        {testimonial.avatar && (
          <img
            alt=""
            aria-hidden="true"
            className="w-10 h-10 rounded-full object-cover"
            src={testimonial.avatar}
          />
        )}
        <div>
          <cite className="font-medium text-ink not-italic">
            {testimonial.author}
          </cite>
          <p className="text-sm text-ink-muted">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </footer>
      {testimonial.needsOwnerReview && (
        <span className="inline-block mt-4 text-xs text-accent/70 font-mono">
          [needs owner review]
        </span>
      )}
    </article>
  );
}
