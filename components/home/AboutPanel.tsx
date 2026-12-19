"use client";

import { about, languages } from "@/content/about";
import { Placeholder } from "@/components/ui/Placeholder";
import { PillTag } from "@/components/ui/PillTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { LottiePlaceholder } from "../ui/LottiePlaceholder";

export function AboutPanel() {
  return (
    <section
      aria-labelledby="about-heading"
      className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="relative flex flex-col lg:flex-row items-center gap-10 lg:gap-12 xl:gap-[104px]">
          {/* Left side - content */}
          <div className="w-full lg:w-[520px] order-2 lg:order-1 space-y-6">
            <ScrollReveal delay={0}>
              <h2
                className="font-display font-semibold leading-[1.3] tracking-tight text-ink text-[clamp(28px,1.4rem+2vw,32px)]"
                id="about-heading"
              >
                Let&apos;s get to know each other, I&apos;m Jobayer
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="space-y-4 text-body leading-[1.6] text-lg">
                {about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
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
            </ScrollReveal>

            {about.needsOwnerReview && (
              <span className="inline-block text-xs text-accent/70 font-mono">
                [needs owner review]
              </span>
            )}
          </div>

          {/* Right side - portrait/workspace */}
          <div className=" lg:block w-full lg:w-[380px] order-1 lg:order-2">
            <div className="relative aspect-square rounded-[56px] overflow-hidden ">
              <div>
                <div className="">
                                <LottiePlaceholder
                                  src="/lottie/stress_management.json"
                                  label="Contact visual"
                                  className=" w-full h-full rounded-lg "
                                  loop
                
                                />
                              </div>
              </div>
              {/* <div className="absolute inset-0 flex items-center justify-center">
                <Placeholder
                  className="w-full h-full rounded-[48px] m-0 border-none"
                  label="About portrait"
                  src="https://picsum.photos/seed/about-portrait/600/600"
                />
              </div> */}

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

        {/* What stands out - moved to separate section */}
      </div>
    </section>
  );
}
