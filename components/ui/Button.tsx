"use client";

import {
  forwardRef,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
} from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "text";
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", asChild = false, children, ...props },
    ref,
  ) => {
    const base =
      "inline-flex items-center justify-center font-medium transition-colors duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none touch-target min-h-[44px] min-w-[44px] rounded-[4px] px-4 py-2 text-sm";

    const variants = {
      primary: "bg-accent text-on-accent hover:opacity-90 active:opacity-70",
      secondary:
        "border border-control-border bg-transparent text-ink hover:bg-rule active:bg-rule/50",
      text: "bg-transparent text-accent hover:underline active:opacity-70",
    };

    const Component = asChild ? "span" : "button";

    return (
      <Component
        ref={ref}
        className={clsx(base, variants[variant], className)}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

Button.displayName = "Button";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "text";
}

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center font-medium transition-colors duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:pointer-events-none touch-target min-h-[44px] min-w-[44px] rounded-[4px] px-4 py-2 text-sm";

    const variants = {
      primary: "bg-accent text-on-accent hover:opacity-90 active:opacity-70",
      secondary:
        "border border-control-border bg-transparent text-ink hover:bg-rule active:bg-rule/50",
      text: "bg-transparent text-accent hover:underline active:opacity-70",
    };

    return (
      <a
        ref={ref}
        className={clsx(base, variants[variant], className)}
        {...props}
      >
        {children}
      </a>
    );
  },
);

LinkButton.displayName = "LinkButton";
