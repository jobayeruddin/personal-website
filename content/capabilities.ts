import type { CapabilityGroup } from "@/types/content";

export const capabilities: CapabilityGroup[] = [
  {
    group: "Product development",
    items: ["Problem framing", "Feature planning", "Product iteration"],
    needsOwnerReview: true,
  },
  {
    group: "Frontend engineering",
    items: ["React", "Next.js", "Responsive interfaces", "Accessibility"],
    needsOwnerReview: true,
  },
  {
    group: "Backend engineering",
    items: ["Node.js", "APIs", "Database integration"],
    needsOwnerReview: true,
  },
  {
    group: "AI integration",
    items: ["LLM workflows", "AI-powered features", "Document extraction"],
    needsOwnerReview: true,
  },
  {
    group: "Engineering practice",
    items: ["API contracts", "Testing", "Code review", "Maintainability"],
    needsOwnerReview: true,
  },
];
