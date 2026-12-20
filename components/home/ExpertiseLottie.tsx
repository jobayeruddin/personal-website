"use client";

import { LottieLight, LottieInteractions, lottieInView } from "lottie-react";
import { useReducedMotion } from "framer-motion";

const LOTTIE_SRC = "/lottie/rolling-cubes.json";

export function ExpertiseLottie({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();

  const animation = (
    <LottieLight
      loop
      aria-hidden="true"
      autoplay={!prefersReduced}
      src={LOTTIE_SRC}
      style={{ width: "100%", height: "100%" }}
    />
  );

  if (prefersReduced) {
    return <div className={className}>{animation}</div>;
  }

  return (
    <LottieInteractions interactions={[lottieInView({ margin: "100px" })]}>
      <div className={className}>{animation}</div>
    </LottieInteractions>
  );
}
