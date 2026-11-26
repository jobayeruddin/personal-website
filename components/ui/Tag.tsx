import { type HTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "muted";
}

export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    const base = "inline-flex items-center font-medium text-xs";

    const variants = {
      default: "bg-rule text-ink px-2 py-1 rounded-[4px]",
      accent: "bg-accent text-on-accent px-2 py-1 rounded-[4px]",
      muted: "bg-transparent text-ink-muted px-2 py-1",
    };

    return (
      <span
        ref={ref}
        className={clsx(base, variants[variant], className)}
        {...props}
      >
        {children}
      </span>
    );
  },
);

Tag.displayName = "Tag";
