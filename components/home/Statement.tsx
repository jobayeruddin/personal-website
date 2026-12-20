"use client";

import { useEffect, useRef, useState } from "react";

const statementWords = [
  "I",
  "transform",
  "ideas",
  "into",
  "reality,",
  "solving",
  "user",
  "and",
  "business",
  "challenges.",
];

export function Statement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleWords, setVisibleWords] = useState<boolean[]>(
    new Array(statementWords.length).fill(false),
  );

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setVisibleWords(new Array(statementWords.length).fill(true));

      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          statementWords.forEach((_, i) => {
            setTimeout(() => {
              setVisibleWords((prev) => {
                const next = [...prev];

                next[i] = true;

                return next;
              });
            }, i * 80);
          });
          observer.unobserve(element);
        }
      },
      { threshold: 0.3, rootMargin: "0px 0px -100px 0px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="statement-heading"
      className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div
          ref={containerRef}
          className="bg-white flex flex-col items-center justify-center min-h-[20vh] lg:min-h-[50vh] px-2 sm:px-8 lg:px-[104px] text-center"
        >
          <h2 className="sr-only" id="statement-heading">
            My approach
          </h2>
          <p className="font-display font-medium leading-[1.2] text-ink text-2xl  lg:text-[clamp(36px,2rem+4vw,61px)] max-w-[992px]">
            {statementWords.map((word, i) => (
              <span
                key={i}
                className={`inline-block ${visibleWords[i] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {word}{" "}
                <span aria-hidden="true" className="inline-block w-[0.3em]" />
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
