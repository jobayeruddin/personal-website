import { type HTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: "default" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    { className, variant = "default", size = "md", children, ...props },
    ref,
  ) => {
    const base = "w-full";

    const variants = {
      default: "bg-bg",
      dark: "bg-dark-bg text-dark-ink",
    };

    const sizes = {
      sm: "py-16 px-5 sm:px-8",
      md: "py-24 px-5 sm:px-8 lg:px-16",
      lg: "py-32 px-5 sm:px-8 lg:px-16",
      xl: "py-40 px-5 sm:px-8 lg:px-16",
    };

    return (
      <section
        ref={ref}
        className={clsx(base, variants[variant], sizes[size], className)}
        {...props}
      >
        <div className="mx-auto max-w-[1200px]">{children}</div>
      </section>
    );
  },
);

Section.displayName = "Section";
