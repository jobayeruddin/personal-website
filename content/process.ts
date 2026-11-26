import type { ProcessStep } from "@/types/content";

export const process: ProcessStep[] = [
  {
    step: 1,
    title: "Understand the problem",
    explanation: "Find out who has the problem and what makes it hard.",
    needsOwnerReview: true,
  },
  {
    step: 2,
    title: "Define the solution and scope",
    explanation: "Decide what the first version includes and what can wait.",
    needsOwnerReview: true,
  },
  {
    step: 3,
    title: "Design and build the product",
    explanation: "Work through the interface, APIs and data together.",
    needsOwnerReview: true,
  },
  {
    step: 4,
    title: "Test, review, and iterate",
    explanation:
      "Check how it behaves, review it, then improve the weak parts.",
    needsOwnerReview: true,
  },
];
