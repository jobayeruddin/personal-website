"use client";

import { useEffect, useRef, useState } from "react";
import { forwardRef } from "react";
import clsx from "clsx";
import { useReducedMotion } from "framer-motion";
import captionsData from "@/content/placeholder-captions.json";

const FALLBACK_CAPTIONS = [
  "still cooking…",
  "work in progress",
  "something funky this way comes",
  "soon™",
];

const FUNKY_WORDS = [
  "SOON",
  "COOKING",
  "WIP",
  "STAY TUNED",
  "LOADING",
  "BREWING",
  "MARINATING",
  "IN PROGRESS",
];

const PICSUM_RE = /picsum\.photos/;

interface TextPlaceholderProps {
  label: string;
  src?: string;
  className?: string;
  _aspectRatio?: string;
}

function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

const captions: string[] = Array.isArray(captionsData.captions) && captionsData.captions.length > 0
  ? captionsData.captions
  : FALLBACK_CAPTIONS;

export const TextPlaceholder = forwardRef<HTMLDivElement, TextPlaceholderProps>(
  ({ className, label, src, _aspectRatio, ...props }, ref) => {
    const isPicsum = src ? PICSUM_RE.test(src) : false;
    const shouldUseText = !src || isPicsum;
    const [caption, setCaption] = useState<string>("loading…");
    const [funkyWord, setFunkyWord] = useState<string>("SOON");
    const [isHovered, setIsHovered] = useState(false);
    const prefersReduced = useReducedMotion();
    const mountedRef = useRef(false);

    useEffect(() => {
      if (!shouldUseText) return;
      mountedRef.current = true;

      const h = hashString(label);
      const wordIndex = h % FUNKY_WORDS.length;
      const captionIndex = (h >>> 16) % captions.length;
      setFunkyWord(FUNKY_WORDS[wordIndex]);
      setCaption(captions[captionIndex]);

      return () => {
        mountedRef.current = false;
      };
    }, [label, shouldUseText]);

    const handlePointerEnter = (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setIsHovered(true);
    };
    const handlePointerLeave = () => setIsHovered(false);
    const handleFocus = () => setIsHovered(true);
    const handleBlur = () => setIsHovered(false);

    if (!shouldUseText && src) {
      return (
        <img
          ref={ref as React.Ref<HTMLImageElement>}
          alt={`Placeholder: ${label}`}
          className={clsx("w-full h-full object-cover", className)}
          height={800}
          loading="lazy"
          src={src}
          width={800}
          {...props}
        />
      );
    }

    return (
      <div
        ref={ref}
        role="img"
        aria-label={`${label}: ${caption}`}
        className={clsx(
          "relative w-full h-full flex flex-col items-center justify-center gap-4 bg-muted-bg border border-muted-border",
          className
        )}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={0}
        {...props}
      >
        {/* <span
          className="placeholder-text-word"
          style={{
            fontSize: "clamp(48px, 8vw, 60px)",
          }}
          aria-hidden="true"
        >
          {funkyWord.split("").map((char, i) => (
            <span
              key={i}
              className="placeholder-letter"
              style={{
                animationDelay: `${i * 90}ms`,
                animationPlayState: isHovered || prefersReduced ? "paused" : "running",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span> */}
        <p
          className="placeholder-caption text-center w-[90%] font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider text-ink-muted bg-bg/80 backdrop-blur-sm border border-muted-border rounded-full px-2.5 py-1 transition-opacity duration-300"
          style={{
            animationPlayState: isHovered || prefersReduced ? "paused" : "running",
          }}
        >
          {caption}
        </p>
      </div>
    );
  }
);

TextPlaceholder.displayName = "TextPlaceholder";