import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <Section size="xl" variant="default">
          <div className="text-center max-w-[65ch] mx-auto">
            <h1 className="text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] leading-[1.02] font-[600] font-serif tracking-tight text-ink mb-4">
              404
            </h1>
            <p className="text-ink-muted leading-[1.6] text-lg mb-8">
              Page not found. The page you&apos;re looking for doesn&apos;t
              exist or has been moved.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:opacity-90 active:opacity-70 px-6 py-3 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors duration-220"
                href="/"
              >
                Go home
              </Link>
              <Link
                className="inline-flex items-center justify-center gap-2 border border-control-border text-ink hover:bg-rule px-6 py-3 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors duration-220"
                href="/work"
              >
                View work
              </Link>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
