import { type HTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

interface PlaceholderProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
}

export const Placeholder = forwardRef<HTMLDivElement, PlaceholderProps>(
  ({ className, label, children, ...props }, ref) => {
    const isDev = process.env.NODE_ENV === "development";

    if (!isDev && !children) {
      return null;
    }

    return (
      <div
        ref={ref}
        className={clsx(
          "border-2 border-dashed border-rule/50 bg-rule/10 rounded-[8px] min-h-[120px] flex items-center justify-center p-4",
          className,
        )}
        {...props}
      >
        {children || (
          <span className="text-ink-muted text-sm font-mono">
            {label || "Placeholder"}
          </span>
        )}
      </div>
    );
  },
);

Placeholder.displayName = "Placeholder";
