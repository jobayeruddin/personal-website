"use client";

import { forwardRef, type ImgHTMLAttributes } from "react";
import clsx from "clsx";

interface PlaceholderProps extends ImgHTMLAttributes<HTMLImageElement> {
  label: string;
  _aspectRatio?: string;
}

export const Placeholder = forwardRef<HTMLImageElement, PlaceholderProps>(
  ({ className, label, _aspectRatio, src, ...props }, ref) => {
    const finalSrc =
      src || `https://picsum.photos/seed/${encodeURIComponent(label)}/800/800`;

    return (
      <img
        ref={ref}
        alt={`Placeholder: ${label}`}
        className={clsx("w-full h-full object-cover", className)}
        height={800}
        loading="lazy"
        src={finalSrc}
        width={800}
        {...props}
      />
    );
  },
);

Placeholder.displayName = "Placeholder";
