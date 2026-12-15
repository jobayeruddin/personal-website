"use client";

import { forwardRef } from "react";
import clsx from "clsx";
import { PlaceholderIdeaProps } from "./types";
import { getSeedFromLabel, pickHue, pickNumber, shouldUsePlaceholder } from "./utils";
import "@/styles/placeholder-ideas.css";

export const GradientPlaceholder = forwardRef<HTMLDivElement, PlaceholderIdeaProps>(
  ({ label, src, className, index, ...props }, ref) => {
    const usePlaceholder = shouldUsePlaceholder(src);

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
    const hue = pickHue(seed);
    const num = pickNumber(seed, 99);

    return (
      <div
        ref={ref}
        role="img"
        aria-label={`${label}: Gradient ${String(num).padStart(2, "0")}`}
        className={clsx("thumb gradient", className)}
        style={{ "--h": hue } as React.CSSProperties}
        {...props}
      >
        <span className="gradient__num" aria-hidden="true">
          {String(num).padStart(2, "0")}
        </span>
      </div>
    );
  }
);

GradientPlaceholder.displayName = "GradientPlaceholder";