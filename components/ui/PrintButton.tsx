"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface PrintButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {}

export const PrintButton = forwardRef<HTMLButtonElement, PrintButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "touch-target px-4 py-2 text-sm font-medium border border-control-border bg-transparent text-ink hover:bg-rule active:bg-rule/50 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
          className,
        )}
        onClick={() => window.print()}
        {...props}
      >
        {children}
      </button>
    );
  },
);

PrintButton.displayName = "PrintButton";
