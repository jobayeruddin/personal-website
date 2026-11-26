export interface Project {
  slug: string;
  name: string;
  published: boolean;
  featured: boolean;
  isClientWork: boolean | null;
  permissionConfirmed: boolean;
  status: string;
  summary: string;
  role: string;
  teamContext: string;
  stack: string[];
  visual: { src: string; alt: string; width: number; height: number } | null;
  links: { demo: string | null; repo: string | null };
  caseStudy: {
    problem: string;
    audience: string;
    myRole: string;
    built: string;
    tradeoff: string;
    result: string;
    next: string;
  };
}

export interface CapabilityGroup {
  group: string;
  items: string[];
  needsOwnerReview?: boolean;
}

export interface ProcessStep {
  step: number;
  title: string;
  explanation: string;
  needsOwnerReview?: boolean;
}

export interface SiteContent {
  name: string;
  headline: string;
  supportingLine: string;
  detail: string;
  primaryButton: { label: string; href: string };
  secondaryButton: { label: string; href: string };
  closingLine: string;
  needsOwnerReview?: boolean;
}

export interface AboutContent {
  paragraphs: string[];
  needsOwnerReview?: boolean;
}

export interface CVContent {
  summary: string;
  experience: Array<{
    title: string;
    company: string;
    dates: string;
    bullets: string[];
  }>;
  projects: Array<{
    name: string;
    description: string;
    role: string;
    stack: string[];
  }>;
  capabilities: string[];
  education: Array<{
    degree: string;
    school: string;
    year: string;
  }>;
  needsOwnerReview?: boolean;
}
