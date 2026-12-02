"use client";

import { certificates } from "@/content/certificates";
import { Certificate } from "@/components/ui/Certificate";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Placeholder } from "@/components/ui/Placeholder";

export function CertificatesSection() {
  return (
    <section
      aria-labelledby="certificates-heading"
      className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="relative">
          {/* Background image panel */}
          <div className="absolute inset-0 rounded-[56px] overflow-hidden bg-muted-bg border border-muted-border">
            <div className="absolute inset-0 flex items-center justify-center">
              <Placeholder
                className="w-full h-full rounded-[48px] m-0 border-none"
                label="Certificates background"
                src="https://picsum.photos/seed/certificates-bg/1200/600"
              />
            </div>
          </div>

          {/* Sticky certificate cards */}
          <div className="relative z-10 flex flex-col items-end gap-[104px] px-[112px] pt-8 lg:pt-16">
            <ScrollReveal delay={0}>
              <div className="flex flex-col items-start gap-4 w-full max-w-[648px]">
                <h2 className="font-display font-semibold text-ink text-[32px] leading-[1.3]">
                  Certificates
                </h2>
                <p className="text-meta leading-[1.5] text-base">
                  Click on a certificate to verify credential
                </p>
              </div>
            </ScrollReveal>

            {certificates.map((cert, index) => (
              <ScrollReveal key={cert.name} delay={index * 100}>
                <Certificate
                  certificate={cert}
                  placeholderSrc={`https://picsum.photos/seed/${encodeURIComponent(cert.name)}/648/458`}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
