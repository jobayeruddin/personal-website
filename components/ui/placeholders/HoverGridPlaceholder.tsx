"use client";

import { forwardRef, useState } from "react";
import clsx from "clsx";
import { PlaceholderIdeaProps } from "./types";
import { getSeedFromLabel, pickHue, pickCaption, pickNumber, shouldUsePlaceholder } from "./utils";
import "@/styles/placeholder-ideas.css";

export const HoverGridPlaceholder = forwardRef<HTMLDivElement, PlaceholderIdeaProps>(
  ({ label, src, className, index, ...props }, ref) => {
    const usePlaceholder = shouldUsePlaceholder(src);
    const [isHovered, setIsHovered] = useState(false);

    if (!usePlaceholder && src) {
      return (
        <img
          ref={ref as React.Ref<HTMLImageElement>}
          alt={`Placeholder: ${label}`}
          className={clsx("thumb", className)}
          loading="lazy"
          src={src}
          {...props}
        />
      );
    }

    const seed = getSeedFromLabel(label, index);
    const caption = pickCaption(seed);
    const num = pickNumber(seed);

    const handlePointerEnter = (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setIsHovered(true);
    };
    const handlePointerLeave = () => setIsHovered(false);
    const handleFocus = () => setIsHovered(true);
    const handleBlur = () => setIsHovered(false);

    return (
      <div
        ref={ref}
        role="img"
        aria-label={`${label}: ${caption}`}
        className={clsx("thumb hover-grid", className)}
        style={{ "--h": seed % 360 } as React.CSSProperties}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={0}
        {...props}
      >
        <div className="hover-grid__layer" aria-hidden="true" />
        <span className="gradient__num" aria-hidden="true" style={{ opacity: 0.15 }}>
          {String(num).padStart(2, "0")}
        </span>
        <span className="captions__tag" aria-hidden="true">
          {caption}
        </span>
      </div>
    );
  }
);

HoverGridPlaceholder.displayName = "HoverGridPlaceholder";