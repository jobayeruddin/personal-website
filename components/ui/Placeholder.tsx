"use client";

import { forwardRef } from "react";
import { TextPlaceholder } from "@/components/ui/TextPlaceholder";
import { LottiePlaceholder } from "@/components/ui/LottiePlaceholder";
import { BlueprintPlaceholder } from "@/components/ui/placeholders/BlueprintPlaceholder";
import { GradientPlaceholder } from "@/components/ui/placeholders/GradientPlaceholder";
import { SkeletonPlaceholder } from "@/components/ui/placeholders/SkeletonPlaceholder";
import { TerminalPlaceholder } from "@/components/ui/placeholders/TerminalPlaceholder";
import { CaptionsPlaceholder } from "@/components/ui/placeholders/CaptionsPlaceholder";
import { HoverGridPlaceholder } from "@/components/ui/placeholders/HoverGridPlaceholder";
import { RecommendedPlaceholder } from "@/components/ui/placeholders/RecommendedPlaceholder";

type PlaceholderVariant =
  | "text"
  | "blueprint"
  | "gradient"
  | "skeleton"
  | "terminal"
  | "captions"
  | "hover-grid"
  | "recommended"
  | "lottie";

interface PlaceholderProps {
  label: string;
  src?: string ;
  className?: string;
  _aspectRatio?: string;
  variant?: PlaceholderVariant;
}

export const Placeholder = forwardRef<HTMLDivElement, PlaceholderProps>(
  ({ variant = "text", ...props }, ref) => {
    switch (variant) {
      case "blueprint":
        return <BlueprintPlaceholder ref={ref} {...props} />;
      case "gradient":
        return <GradientPlaceholder ref={ref} {...props} />;
      case "skeleton":
        return <SkeletonPlaceholder ref={ref} {...props} />;
      case "terminal":
        return <TerminalPlaceholder ref={ref} {...props} />;
      case "captions":
        return <CaptionsPlaceholder ref={ref} {...props} />;
      case "hover-grid":
        return <HoverGridPlaceholder ref={ref} {...props} />;
      case "recommended":
        return <RecommendedPlaceholder ref={ref} {...props} />;
      case "lottie":
        return <LottiePlaceholder ref={ref} {...props} />;
      case "text":
      default:
        return <TextPlaceholder ref={ref} {...props} />;
    }
  }
);

Placeholder.displayName = "Placeholder";