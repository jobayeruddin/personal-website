"use client";

import { forwardRef, useState } from "react";
import clsx from "clsx";
import { PlaceholderIdeaProps } from "./types";
import { getSeedFromLabel, pickHue, pickNumber, pickCaption, shouldUsePlaceholder } from "./utils";
import "@/styles/placeholder-ideas.css";

export const RecommendedPlaceholder = forwardRef<HTMLDivElement, PlaceholderIdeaProps>(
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
    const hue = pickHue(seed);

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
        className={clsx("thumb recommended", className)}
        style={{ "--h": hue } as React.CSSProperties}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={0}
        {...props}
      >
        <div className="recommended__grid" aria-hidden="true" />
        <span className="recommended__num" aria-hidden="true">
          {String(num).padStart(2, "0")}
        </span>
        <span className="recommended__tag" aria-hidden="true">
          {caption}
        </span>
      </div>
    );
  }
);

RecommendedPlaceholder.displayName = "RecommendedPlaceholder";