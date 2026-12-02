import type { Certificate as CertificateType } from "@/types/content";

import Link from "next/link";

import { Placeholder } from "@/components/ui/Placeholder";

interface CertificateProps {
  certificate: CertificateType;
  placeholderSrc?: string;
}

export function Certificate({ certificate, placeholderSrc }: CertificateProps) {
  return (
    <article className="group relative bg-white border border-[rgb(189,189,189)] rounded-[16px] overflow-hidden text-decoration-none">
      <div className="relative aspect-[1.41485] overflow-hidden">
        {placeholderSrc ? (
          <Placeholder
            className="w-full h-full m-0 rounded-none border-none"
            label={certificate.name}
            src={placeholderSrc}
          />
        ) : (
          <div className="w-full h-full bg-muted-bg flex items-center justify-center">
            <Placeholder
              className="w-full h-full m-0 rounded-none border-none"
              label={certificate.name}
            />
          </div>
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
        <div className="w-full">
          <h3 className="font-display font-semibold text-white text-[24px] leading-[1.3] mb-2">
            {certificate.name}
          </h3>
          <p className="text-white/70 text-sm mb-3">
            {certificate.issuer} &middot; {certificate.year}
          </p>
          {certificate.verifyUrl && (
            <Link
              className="inline-flex items-center gap-1.5 text-sm text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent rounded-[4px]"
              href={certificate.verifyUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Verify credential
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
                <path
                  d="M15 3h6v6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
                <path
                  d="M10 14L21 3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </Link>
          )}
        </div>
      </div>
      {certificate.needsOwnerReview && (
        <span className="inline-block mt-3 text-xs text-accent/70 font-mono">
          [needs owner review]
        </span>
      )}
    </article>
  );
}
