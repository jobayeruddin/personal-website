export interface PlaceholderIdeaProps {
  label: string;
  src?: string;
  className?: string;
  _aspectRatio?: string;
  index?: number;
  hue?: number;
  caption?: string;
}

export type PlaceholderVariant =
  | "text"
  | "blueprint"
  | "gradient"
  | "skeleton"
  | "terminal"
  | "captions"
  | "hover-grid"
  | "recommended"
  | "lottie";

export interface PlaceholderCommonProps extends PlaceholderIdeaProps {
  variant?: PlaceholderVariant;
}