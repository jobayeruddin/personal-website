import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8 flex min-h-[60vh] items-center justify-center">
          <div className="mx-auto max-w-[1200px] text-center max-w-[65ch]">
            <h1 className="font-display font-semibold leading-[1.02] tracking-tight text-ink text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] mb-4">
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
                className="inline-flex items-center justify-center gap-2 border border-rule text-ink hover:bg-muted-bg px-6 py-3 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors duration-220"
                href="/work"
              >
                View portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
