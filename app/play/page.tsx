import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";

export default function PlayPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Section size="xl" variant="default">
          <div className="text-center max-w-[65ch] mx-auto">
            <h1 className="text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] leading-[1.02] font-[600] font-serif tracking-tight text-ink mb-6">
              Play
            </h1>
            <p className="text-ink-muted leading-[1.6] text-lg mb-10">
              Take a short break. Play something.
            </p>
            <div className="space-y-6 max-w-md mx-auto">
              <p className="text-ink-muted leading-[1.6]">
                The game &ldquo;Build the Product&rdquo; is coming soon.
                It&apos;ll be a small puzzle where you connect Interface, API,
                Data, and AI to make software work.
              </p>
              <Link
                className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:opacity-90 active:opacity-70 px-6 py-3 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors duration-220 w-full"
                href="/work"
              >
                Explore my work instead
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
