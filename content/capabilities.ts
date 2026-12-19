import type { CapabilityGroup } from "@/types/content";

export const capabilities: CapabilityGroup[] = [
  {
    group: "Product development",
    items: [
      "Problem framing",
      "Requirements analysis",
      "Feature planning",
      "Product thinking",
      "User-focused decision making"
    ],
    needsOwnerReview: false,
  },
  {
    group: "Frontend engineering",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "Responsive interfaces",
      "Component-based architecture",
      "Accessibility",
      "API integration",
    ],
    needsOwnerReview: false,
  },
  {
    group: "Mobile development",
    items: [
      "React Native",
      "Expo",
      "Cross-platform development",
      "Mobile UI implementation",
      "Push notifications",
      "Android builds (APK/AAB)",
    ],
    needsOwnerReview: false,
  },
  {
    group: "Backend engineering",
    items: [
      "Node.js",
      "Express.js",
      "Next.js",
      "REST API development",
      "Database integration",
      "MySQL",
      "Supabase",
    ],
    needsOwnerReview: false,
  },
  {
    group: "AI engineering & integration",
    items: [
      "LLM API integration",
      "Retrieval-Augmented Generation (RAG)",
      "AI-powered features",
      "Document extraction",
      "Prompt engineering",
      "Vector search integration",
      "AI agent integration",
      "AI Chatbots",
    ],
    needsOwnerReview: false,
  },
  {
    group: "Automation & integrations",
    items: [
      "n8n workflow automation",
      "AI-powered workflows",
      "API integrations",
      "Third-party service integration",
      "Facebook Graph API",
      "Workflow orchestration",
    ],
    needsOwnerReview: false,
  },
  {
    group: "Infrastructure & deployment",
    items: [
      "Docker",
      "Self-hosted services",
      "VPS deployment",
      "Portainer",
      "Application deployment",
      "Environment configuration",
    ],
    needsOwnerReview: false,
  },
];
