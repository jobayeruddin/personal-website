import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { about } from "@/content/about";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Section size="lg" variant="default">
          <div className="max-w-[65ch] mx-auto">
            <header className="mb-12">
              <h1 className="text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] leading-[1.02] font-[600] font-serif tracking-tight text-ink mb-4">
                About
              </h1>
            </header>

            <div className="space-y-6 text-ink-muted leading-[1.6] mb-12">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {about.needsOwnerReview && (
              <p className="text-xs text-accent/70 font-mono mb-8">
                [needs owner review]
              </p>
            )}

            <div className="pt-8 border-t border-rule">
              <h2 className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-4">
                Get in touch
              </h2>
              <p className="text-ink-muted leading-[1.6] mb-4">
                If you&apos;re building something useful, I&apos;d like to hear
                about it.
              </p>
              <Link
                className="inline-flex items-center gap-2 bg-accent text-on-accent hover:opacity-90 px-4 py-2 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                href="/contact"
              >
                Contact me
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
