import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { services } from "@/content/services";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { siteConfig } from "@/content/site";

const serviceIcons = [
  <svg
    key="svc-0"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <rect
      height="32"
      rx="8"
      stroke="currentColor"
      strokeWidth="2"
      width="32"
      x="4"
      y="4"
    />
    <path
      d="M12 16h16M12 20h12M12 24h8"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
  </svg>,
  <svg
    key="svc-1"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <rect
      height="32"
      rx="4"
      stroke="currentColor"
      strokeWidth="2"
      width="28"
      x="6"
      y="4"
    />
    <path
      d="M8 10h24M8 16h20M8 22h16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <circle cx="20" cy="30" fill="currentColor" r="2" />
  </svg>,
  <svg
    key="svc-2"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <path
      d="M20 4C12.268 4 6 10.268 6 18c0 4.963 3.552 9.067 8.238 10.61.177.07.26.23.26.405v1.985c0 .22-.178.4-.4.4H11.9c-.222 0-.4-.18-.4-.4V29.015c0-.175.083-.335.26-.405C16.448 27.067 20 22.963 20 18c0-7.732 6.268-14 14-14S34 10.268 34 18c0 4.279-2.868 7.878-6.738 9.412.245.072.37.263.37.448v2.14c0 .22-.178.4-.4.4h-2.924c-.222 0-.4-.18-.4-.4v-1.842c0-.237-.12-.45-.303-.557C24.81 23.714 20 19.52 20 14c0-5.514 4.486-10 10-10s10 4.486 10 10c0 4.592-2.902 8.317-7.075 9.531-.02.008-.039.017-.058.026l-.001.001v2.167c0 .22-.178.4-.4.4h-2.923c-.222 0-.4-.18-.4-.4v-2.05c0-.183.094-.356.248-.448C26.732 26.14 28 22.542 28 18c0-7.732-6.268-14-14-14z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>,
  <svg
    key="svc-3"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <path
      d="M12 16l8-8 8 8M20 8v24M8 24h24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
    <circle
      cx="20"
      cy="20"
      r="10"
      stroke="currentColor"
      strokeDasharray="8 4"
      strokeWidth="1.5"
    />
  </svg>,
  <svg
    key="svc-4"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <path
      d="M8 20h24M20 8v24M12 12l16 16M28 12l-16 16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <circle cx="20" cy="20" r="10" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  <svg
    key="svc-5"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <path
      d="M8 28h24M8 20h24M8 12h24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <path
      d="M12 8l8 8 8-8"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
    <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
];

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          aria-labelledby="services-heading"
          className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-12 lg:mb-16 max-w-[65ch]">
              <h1
                className="font-display font-semibold leading-[1.02] tracking-tight text-ink text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] mb-4"
                id="services-heading"
              >
                Services
              </h1>
              <p className="text-body leading-[1.6] text-lg">
                I design, build, and consult on web apps, mobile apps, AI
                integration, and more. Explore my services.
              </p>
            </header>

            <div className="grid gap-10 lg:gap-[104px] sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <ScrollReveal key={service.title} delay={index * 100}>
                  <article className="bg-white border border-[rgb(202,211,220)] rounded-[56px] p-6 lg:p-8 hover:border-accent/30 transition-colors duration-220">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="flex-shrink-0">{serviceIcons[index]}</div>
                      <h2 className="font-display font-semibold text-ink text-[24px] leading-[1.3] mt-1">
                        {service.title}
                      </h2>
                    </div>
                    <p className="text-body leading-[1.6]">
                      {service.description}
                    </p>
                    {service.needsOwnerReview && (
                      <span className="inline-block mt-4 text-xs text-accent/70 font-mono">
                        [needs owner review]
                      </span>
                    )}
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-16 pt-8 border-t border-[rgb(202,211,220)] text-center">
              <p className="text-body mb-4">Let&apos;s collaborate</p>
              <p className="text-body mb-4">
                Write me an email and I will respond within 1 business day
              </p>
              <Link
                className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
