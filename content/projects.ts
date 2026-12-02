import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "photon-compliance",
    name: "Project Photon compliance platform",
    category: "SaaS ∙ Web App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "completed",
    summary: "Compliance automation platform for regulated industries.",
    role: "Full-stack lead",
    teamContext: "2 engineers, 1 designer, 1 PM",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/photon-compliance/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "TODO:",
      audience: "TODO:",
      myRole: "TODO:",
      built: "TODO:",
      tradeoff: "TODO:",
      result: "TODO:",
      next: "TODO:",
    },
  },
  {
    slug: "erp-pos-inventory",
    name: "ERP / POS and inventory software",
    category: "B2B ∙ Web App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "completed",
    summary: "End-to-end inventory and point-of-sale system for retail.",
    role: "Full-stack engineer",
    teamContext: "3 engineers, 1 designer",
    stack: ["React", "Node.js", "PostgreSQL", "Redis", "Docker"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/erp-pos-inventory/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "TODO:",
      audience: "TODO:",
      myRole: "TODO:",
      built: "TODO:",
      tradeoff: "TODO:",
      result: "TODO:",
      next: "TODO:",
    },
  },
  {
    slug: "meal-logging",
    name: "Meal recognition and logging application",
    category: "HealthTech ∙ Mobile App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "active",
    summary: "AI-powered meal tracking with photo recognition.",
    role: "Full-stack lead & AI integration",
    teamContext: "2 engineers, 1 ML engineer, 1 designer",
    stack: ["React Native", "Expo", "Python", "FastAPI", "TensorFlow"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/meal-logging/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "TODO:",
      audience: "TODO:",
      myRole: "TODO:",
      built: "TODO:",
      tradeoff: "TODO:",
      result: "TODO:",
      next: "TODO:",
    },
  },
  {
    slug: "ai-employee-management",
    name: "AI employee-management system",
    category: "HRTech ∙ Web App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "active",
    summary: "Intelligent HR platform with LLM-powered workflows.",
    role: "Full-stack engineer",
    teamContext: "2 engineers, 1 PM",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "LangChain", "OpenAI"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/ai-employee-management/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "TODO:",
      audience: "TODO:",
      myRole: "TODO:",
      built: "TODO:",
      tradeoff: "TODO:",
      result: "TODO:",
      next: "TODO:",
    },
  },
  {
    slug: "document-extraction",
    name: "Document extraction product",
    category: "AI ∙ Web App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "completed",
    summary: "Automated document parsing and data extraction pipeline.",
    role: "Backend & AI engineer",
    teamContext: "1 ML engineer, 1 backend engineer",
    stack: ["Python", "FastAPI", "PostgreSQL", "Tesseract", "LayoutLM"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/document-extraction/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "TODO:",
      audience: "TODO:",
      myRole: "TODO:",
      built: "TODO:",
      tradeoff: "TODO:",
      result: "TODO:",
      next: "TODO:",
    },
  },
  {
    slug: "startup-toolkit",
    name: "Startup product toolkit",
    category: "SaaS ∙ Web App",
    published: true,
    featured: true,
    isClientWork: null,
    permissionConfirmed: false,
    status: "completed",
    summary: "Component library and starter kit for early-stage founders.",
    role: "Full-stack lead",
    teamContext: "1 engineer, 1 designer",
    stack: ["Next.js", "TypeScript", "Tailwind", "Storybook"],
    visual: null,
    placeholderSrc: "https://picsum.photos/seed/startup-toolkit/800/800",
    links: { demo: null, repo: null },
    caseStudy: {
      problem: "TODO:",
      audience: "TODO:",
      myRole: "TODO:",
      built: "TODO:",
      tradeoff: "TODO:",
      result: "TODO:",
      next: "TODO:",
    },
  },
];

export function getPublishedProjects(): Project[] {
  return projects.filter((p) => p.published);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.published && p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug && p.published);
}

export function getProjectsByCategory(): Record<string, Project[]> {
  return getPublishedProjects().reduce(
    (acc, project) => {
      if (!acc[project.category]) acc[project.category] = [];
      acc[project.category].push(project);

      return acc;
    },
    {} as Record<string, Project[]>,
  );
}
