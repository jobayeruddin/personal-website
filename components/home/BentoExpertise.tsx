"use client";

import dynamic from "next/dynamic";
import { Fragment } from "react";

import { capabilities } from "@/content/capabilities";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const ExpertiseLottie = dynamic(
  () =>
    import("@/components/home/ExpertiseLottie").then((m) => m.ExpertiseLottie),
  { ssr: false },
);

const tileLayouts = [
  "lg:col-span-1",
  "sm:col-span-2 lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-2",
];

const expertiseIcons = [
  <svg
    key="icon-0"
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
    key="icon-1"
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
    key="icon-2"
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
    key="icon-3"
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
    key="icon-4"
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
    key="icon-5"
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
  <svg
    key="icon-6"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <rect
      height="32"
      rx="6"
      stroke="currentColor"
      strokeWidth="2"
      width="32"
      x="4"
      y="4"
    />
    <path
      d="M12 12h16M12 20h16M12 28h16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <circle cx="27" cy="12" fill="currentColor" r="1.5" />
    <circle cx="27" cy="20" fill="currentColor" r="1.5" />
    <circle cx="27" cy="28" fill="currentColor" r="1.5" />
  </svg>,
];

export function BentoExpertise() {
  return (
    <section
      aria-labelledby="expertise-heading"
      className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 lg:mb-16 max-w-[65ch]">
          <ScrollReveal delay={0}>
            <h2
              className="font-display font-semibold leading-[1.3] tracking-tight text-ink text-[clamp(28px,1.4rem+2vw,32px)] mb-4"
              id="expertise-heading"
            >
              Areas of my expertise
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-body leading-[1.6] text-lg">
              I blend technical depth with product thinking to create
              high-impact digital products.
            </p>
          </ScrollReveal>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 sm:grid-flow-row-dense lg:grid-flow-row">
          {capabilities.map((group, index) => (
            <Fragment key={group.group}>
              <ScrollReveal
                className={`h-full ${tileLayouts[index]}`}
                delay={index * 70}
              >
                <article
                  className="h-full flex flex-col bg-white border border-[rgb(202,211,220)] rounded-[32px] p-6 lg:p-7 hover:border-accent/30 transition-colors duration-220 gray-gradient"
                  onPointerMove={(event) => {
                    if (event.pointerType === "touch") return;

                    const bounds = event.currentTarget.getBoundingClientRect();

                    event.currentTarget.style.setProperty(
                      "--pointer-x",
                      `${event.clientX - bounds.left}px`,
                    );
                    event.currentTarget.style.setProperty(
                      "--pointer-y",
                      `${event.clientY - bounds.top}px`,
                    );
                  }}
                >
                  <div className="flex items-start gap-4 mb-5">
                    <div className="flex-shrink-0">{expertiseIcons[index]}</div>
                    <h3 className="font-display font-semibold text-ink text-[20px] lg:text-[22px] leading-[1.3] mt-1">
                      {group.group}
                    </h3>
                  </div>
                  <p className="mt-auto pt-5 text-sm leading-[1.6] text-body line-clamp-2">
                    {group.items.join(", ")}
                  </p>
                  {group.needsOwnerReview && (
                    <span className="inline-block mt-4 text-xs text-accent/70 font-mono">
                      [needs owner review]
                    </span>
                  )}
                </article>
              </ScrollReveal>

              {index === 3 && (
                <ScrollReveal
                  className="h-full sm:col-span-2 lg:col-span-2"
                  delay={index * 70}
                >
                  <div className="h-full min-h-[280px] rounded-[32px] border border-muted-border bg-muted-bg overflow-hidden flex items-center justify-center p-6 lg:p-8">
                    <ExpertiseLottie className="w-full max-w-[280px] aspect-square" />
                  </div>
                </ScrollReveal>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
