"use client";

import { forwardRef } from "react";
import clsx from "clsx";
import { PlaceholderIdeaProps } from "./types";
import { getSeedFromLabel, pickNumber, pickCaption, shouldUsePlaceholder } from "./utils";
import "@/styles/placeholder-ideas.css";

export const BlueprintPlaceholder = forwardRef<HTMLDivElement, PlaceholderIdeaProps>(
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
    const figNum = pickNumber(seed, 99);
    const caption = pickCaption(seed);

    return (
      <div
        ref={ref}
        role="img"
        aria-label={`${label}: FIG. ${String(figNum).padStart(2, "0")} — ${caption}`}
        className={clsx("thumb blueprint", className)}
        {...props}
      >
        <span className="blueprint__tag">
          FIG. {String(figNum).padStart(2, "0")} — {caption}
        </span>
      </div>
    );
  }
);

BlueprintPlaceholder.displayName = "BlueprintPlaceholder";