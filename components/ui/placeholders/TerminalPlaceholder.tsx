"use client";

import { forwardRef, useState } from "react";
import clsx from "clsx";
import { PlaceholderIdeaProps } from "./types";
import { getSeedFromLabel, pickCaption, pickFunkyWord, shouldUsePlaceholder } from "./utils";
import "@/styles/placeholder-ideas.css";

const TERMINAL_COMMANDS = [
  "> building preview",
  "> npm run dev",
  "> deploying…",
  "> compiling assets",
  "> running tests",
  "> docker build",
  "> git push origin main",
  "> ./build.sh",
];

export const TerminalPlaceholder = forwardRef<HTMLDivElement, PlaceholderIdeaProps>(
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
    const command = TERMINAL_COMMANDS[seed % TERMINAL_COMMANDS.length];
    const chars = command.length;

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
        aria-label={`${label}: ${command}`}
        className={clsx("thumb terminal", className)}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        tabIndex={0}
        {...props}
      >
        <code
          className="terminal__line"
          style={{ "--chars": chars } as React.CSSProperties}
          aria-hidden="true"
        >
          {isHovered ? (
            <span className="terminal__line--typing">{command}</span>
          ) : (
            command
          )}
        </code>
      </div>
    );
  }
);

TerminalPlaceholder.displayName = "TerminalPlaceholder";