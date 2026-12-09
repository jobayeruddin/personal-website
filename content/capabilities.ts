import type { CapabilityGroup } from "@/types/content";

export const capabilities: CapabilityGroup[] = [
  {
    group: "Product development",
    items: ["Problem framing", "Feature planning", "Product iteration"],
    needsOwnerReview: false,
  },
  {
    group: "Frontend engineering",
    items: ["React", "Responsive interfaces", "Accessibility"],
    needsOwnerReview: false,
  },
  {
    group: "Backend engineering",
    items: ["Node.js", "Next.js", "APIs", "Database integration"],
    needsOwnerReview: false,
  },
  {
    group: "AI integration",
    items: ["AI Automation", "LLM workflows", "AI-powered features", "Document extraction"],
    needsOwnerReview: false,
  },
  // {
  //   group: "Engineering practice",
  //   items: ["API contracts", "Testing", "Code review", "Maintainability"],
  //   needsOwnerReview: true,
  // },
];
