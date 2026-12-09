"use client";

import {
  forwardRef,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
} from "react";
import clsx from "clsx";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline-invert";
  size?: "large" | "small";
  asChild?: boolean;
  withStars?: boolean;
}

const starfield = (
  <svg
    aria-hidden="true"
    className="absolute inset-0"
    fill="none"
    viewBox="0 0 173 173"
  >
    <circle cx="5.19" cy="5.19" fill="white" opacity="0.49" r="2" />
    <circle cx="24.23" cy="5.19" fill="white" opacity="0.8" r="2" />
    <circle cx="53.63" cy="12.11" fill="white" opacity="0.88" r="2" />
    <circle cx="76.29" cy="15.57" fill="white" opacity="0.97" r="2" />
    <circle cx="98.95" cy="10.38" fill="white" opacity="0.8" r="2" />
    <circle cx="126.49" cy="20.76" fill="white" opacity="0.92" r="2" />
    <circle cx="143.59" cy="10.38" fill="white" opacity="0.73" r="2" />
    <circle cx="160.69" cy="12.11" fill="white" opacity="0.83" r="2" />
    <circle cx="15.57" cy="32.95" fill="white" opacity="0.73" r="2" />
    <circle cx="31.14" cy="39.87" fill="white" opacity="0.83" r="2" />
    <circle cx="60.83" cy="41.6" fill="white" opacity="0.8" r="2" />
    <circle cx="81.51" cy="32.95" fill="white" opacity="0.92" r="2" />
    <circle cx="96.66" cy="31.22" fill="white" opacity="0.8" r="2" />
    <circle cx="128.25" cy="38.14" fill="white" opacity="0.83" r="2" />
    <circle cx="31.14" cy="63.53" fill="white" opacity="0.83" r="2" />
    <circle cx="46.3" cy="54.88" fill="white" opacity="0.73" r="2" />
    <circle cx="81.51" cy="66.99" fill="white" opacity="0.8" r="2" />
    <circle cx="96.66" cy="46.3" fill="white" opacity="0.83" r="2" />
    <circle cx="128.25" cy="81.04" fill="white" opacity="0.8" r="2" />
    <circle cx="15.57" cy="86.23" fill="white" opacity="0.83" r="2" />
    <circle cx="32.87" cy="93.15" fill="white" opacity="0.73" r="2" />
    <circle cx="72.85" cy="96.61" fill="white" opacity="0.73" r="2" />
    <circle cx="96.66" cy="77.35" fill="white" opacity="0.8" r="2" />
    <circle cx="135.17" cy="84.49" fill="white" opacity="0.92" r="2" />
    <circle cx="158.99" cy="72.85" fill="white" opacity="0.8" r="2" />
    <circle cx="17.3" cy="122.51" fill="white" opacity="0.8" r="2" />
    <circle cx="39.96" cy="113.86" fill="white" opacity="0.83" r="2" />
    <circle cx="58.48" cy="120.78" fill="white" opacity="0.97" r="2" />
    <circle cx="84.59" cy="117.32" fill="white" opacity="0.8" r="2" />
    <circle cx="106.37" cy="113.86" fill="white" opacity="0.83" r="2" />
    <circle cx="128.25" cy="108.67" fill="white" opacity="0.83" r="2" />
    <circle cx="150.14" cy="105.21" fill="white" opacity="0.92" r="2" />
    <circle cx="3.46" cy="163.97" fill="white" opacity="0.8" r="2" />
    <circle cx="26.12" cy="153.59" fill="white" opacity="0.83" r="2" />
    <circle cx="56.94" cy="160.51" fill="white" opacity="0.83" r="2" />
    <circle cx="72.85" cy="153.59" fill="white" opacity="0.92" r="2" />
    <circle cx="94.74" cy="151.86" fill="white" opacity="0.8" r="2" />
    <circle cx="113.26" cy="146.67" fill="white" opacity="0.83" r="2" />
    <circle cx="128.25" cy="148.4" fill="white" opacity="0.8" r="2" />
    <circle cx="145.34" cy="153.59" fill="white" opacity="0.92" r="2" />
    <circle cx="168.87" cy="155.32" fill="white" opacity="0.97" r="2" />
  </svg>
);

const smallStarfield = (
  <svg
    aria-hidden="true"
    className="absolute inset-0"
    fill="none"
    viewBox="0 0 139 139"
  >
    <circle cx="4.17" cy="4.17" fill="white" opacity="0.49" r="2" />
    <circle cx="19.49" cy="4.17" fill="white" opacity="0.8" r="2" />
    <circle cx="43.15" cy="9.73" fill="white" opacity="0.88" r="2" />
    <circle cx="61.35" cy="12.49" fill="white" opacity="0.97" r="2" />
    <circle cx="79.55" cy="8.34" fill="white" opacity="0.8" r="2" />
    <circle cx="101.7" cy="16.68" fill="white" opacity="0.92" r="2" />
    <circle cx="115.4" cy="8.34" fill="white" opacity="0.73" r="2" />
    <circle cx="129.1" cy="9.73" fill="white" opacity="0.83" r="2" />
    <circle cx="12.52" cy="26.5" fill="white" opacity="0.73" r="2" />
    <circle cx="25.04" cy="32.06" fill="white" opacity="0.83" r="2" />
    <circle cx="48.92" cy="33.45" fill="white" opacity="0.8" r="2" />
    <circle cx="65.54" cy="26.5" fill="white" opacity="0.92" r="2" />
    <circle cx="77.74" cy="25.11" fill="white" opacity="0.8" r="2" />
    <circle cx="103.13" cy="30.67" fill="white" opacity="0.83" r="2" />
    <circle cx="25.04" cy="51.09" fill="white" opacity="0.83" r="2" />
    <circle cx="37.24" cy="44.17" fill="white" opacity="0.73" r="2" />
    <circle cx="65.54" cy="53.85" fill="white" opacity="0.8" r="2" />
    <circle cx="77.74" cy="37.24" fill="white" opacity="0.83" r="2" />
    <circle cx="103.13" cy="67.83" fill="white" opacity="0.8" r="2" />
    <circle cx="12.52" cy="69.35" fill="white" opacity="0.83" r="2" />
    <circle cx="26.42" cy="74.91" fill="white" opacity="0.73" r="2" />
    <circle cx="58.58" cy="77.67" fill="white" opacity="0.73" r="2" />
    <circle cx="77.74" cy="62.19" fill="white" opacity="0.8" r="2" />
    <circle cx="108.69" cy="68.37" fill="white" opacity="0.92" r="2" />
    <circle cx="127.93" cy="58.58" fill="white" opacity="0.8" r="2" />
    <circle cx="13.91" cy="98.55" fill="white" opacity="0.8" r="2" />
    <circle cx="32.11" cy="91.63" fill="white" opacity="0.83" r="2" />
    <circle cx="47.02" cy="97.19" fill="white" opacity="0.97" r="2" />
    <circle cx="68.06" cy="94.43" fill="white" opacity="0.8" r="2" />
    <circle cx="85.58" cy="91.63" fill="white" opacity="0.83" r="2" />
    <circle cx="103.13" cy="87.37" fill="white" opacity="0.83" r="2" />
    <circle cx="120.65" cy="84.61" fill="white" opacity="0.92" r="2" />
    <circle cx="2.78" cy="131.43" fill="white" opacity="0.8" r="2" />
    <circle cx="20.98" cy="123.53" fill="white" opacity="0.83" r="2" />
    <circle cx="45.77" cy="129.09" fill="white" opacity="0.83" r="2" />
    <circle cx="58.58" cy="123.53" fill="white" opacity="0.92" r="2" />
    <circle cx="76.1" cy="122.14" fill="white" opacity="0.8" r="2" />
    <circle cx="91.0" cy="117.95" fill="white" opacity="0.83" r="2" />
    <circle cx="103.13" cy="119.34" fill="white" opacity="0.83" r="2" />
    <circle cx="116.83" cy="123.53" fill="white" opacity="0.92" r="2" />
    <circle cx="135.57" cy="124.92" fill="white" opacity="0.97" r="2" />
  </svg>
);

export const ActionButton = forwardRef<HTMLButtonElement, ActionButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "large",
      asChild = false,
      withStars = false,
      children,
      ...props
    },
    ref,
  ) => {
    const isLarge = size === "large";
    const height = isLarge ? 64 : 48;
    const radius = isLarge ? 24 : 20;
    const padding = isLarge ? "0 40px" : "0 24px";

    const baseStyles = `
      inline-flex items-center justify-center gap-8 font-medium transition-all duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg
      disabled:opacity-50 disabled:pointer-events-none touch-target relative overflow-hidden
      min-h-[${height}px] min-w-[${height}px] rounded-[${radius}px] ${padding}
    `;

    const variants = {
      primary: `
        bg-accent text-on-accent hover:opacity-90 active:opacity-70
        before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-b from-[#323232] to-black before:opacity-0
        hover:before:opacity-100
      `,
      secondary: `
        bg-white border border-[rgb(202,211,220)] text-ink hover:bg-rule active:bg-rule/50
      `,
      "outline-invert": `
        bg-transparent border border-white/30 text-white hover:bg-white/10
      `,
    };

    const Component = asChild ? "span" : "button";

    return (
      <Component
        ref={ref}
        className={clsx(baseStyles, variants[variant], className)}
        {...props}
      >
        {withStars &&
          variant === "primary" &&
          (isLarge ? starfield : smallStarfield)}
        <span className="relative z-10">{children}</span>
      </Component>
    );
  },
);

ActionButton.displayName = "ActionButton";

interface LinkActionButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "outline-invert";
  size?: "large" | "small";
  withStars?: boolean;
}

export const LinkActionButton = forwardRef<
  HTMLAnchorElement,
  LinkActionButtonProps
>(
  (
    {
      className,
      variant = "primary",
      size = "large",
      withStars = false,
      children,
      ...props
    },
    ref,
  ) => {
    const isLarge = size === "large";
    const height = isLarge ? 64 : 48;
    const radius = isLarge ? 24 : 20;
    const padding = isLarge ? "0 40px" : "0 24px";

    const baseStyles = `
      inline-flex px-4 items-center justify-center gap-8 font-medium transition-all duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg
      disabled:opacity-50 disabled:pointer-events-none touch-target relative overflow-hidden
      min-h-[${height}px] min-w-[${height}px] rounded-[${radius}px] ${padding}
    `;

    const variants = {
      primary: `
        bg-accent text-on-accent hover:opacity-90 active:opacity-70
        before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-b from-[#323232] to-black before:opacity-0
        hover:before:opacity-100
      `,
      secondary: `
        bg-white border border-[rgb(202,211,220)] text-ink hover:bg-rule active:bg-rule/50
      `,
      "outline-invert": `
        bg-transparent border border-white/30 text-white hover:bg-white/10
      `,
    };

    return (
      <a
        ref={ref}
        className={clsx(baseStyles, variants[variant], className)}
        {...props}
      >
        {withStars &&
          variant === "primary" &&
          (isLarge ? starfield : smallStarfield)}
        <span className="relative z-10">{children}</span>
      </a>
    );
  },
);

LinkActionButton.displayName = "LinkActionButton";
