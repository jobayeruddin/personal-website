"use client";

import { forwardRef, useState, useEffect } from "react";
import clsx from "clsx";
import { PlaceholderIdeaProps } from "./types";
import { getSeedFromLabel, pickCaption, shouldUsePlaceholder } from "./utils";
import "@/styles/placeholder-ideas.css";

export const SkeletonPlaceholder = forwardRef<HTMLDivElement, PlaceholderIdeaProps>(
  ({ label, src, className, index, ...props }, ref) => {
    const usePlaceholder = shouldUsePlaceholder(src);
    const [caption, setCaption] = useState<string>("Preview loading…");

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

    useEffect(() => {
      const seed = getSeedFromLabel(label, index);
      setCaption(pickCaption(seed));
    }, [label, index]);

    return (
      <div
        ref={ref}
        role="img"
        aria-label={`${label}: ${caption}`}
        className={clsx("thumb skeleton", className)}
        {...props}
      >
        <p className="skeleton__status">{caption}</p>
      </div>
    );
  }
);

SkeletonPlaceholder.displayName = "SkeletonPlaceholder";