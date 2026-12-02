# Content Management

All content lives in `content/*.ts` files. This is the single source of truth — components import from here, never hardcode copy.

---

## File Map

| File | Purpose | Key Exports |
|------|---------|-------------|
| `site.ts` | Global config | `siteConfig` (name, nav, links, email, copy) |
| `projects.ts` | Portfolio projects | `projects[]`, `getPublishedProjects()`, `getFeaturedProjects()`, `getProjectBySlug()` |
| `about.ts` | About page + home intro | `about`, `whatStandsOut`, `processSteps`, `languages`, `interests` |
| `capabilities.ts` | Expertise groups | `capabilities[]` |
| `cv.ts` | CV data | `cv` (summary, experience, projects, capabilities, education) |
| `services.ts` | Services page | `services[]` |
| `testimonials.ts` | Home/testimonials | `testimonials[]` |
| `certificates.ts` | About/certificates | `certificates[]` |

---

## Placeholder Convention

Unknown values use `"TODO: description"` format.

```ts
// Good
summary: "TODO: one-line description"

// Avoid
summary: "TBD"
summary: ""
```

Run `npm run check:content` to list all TODOs.
Run `npm run check:release` to fail build if any remain.

---

## Content Types

Defined in `types/content.ts`.

### Project
```ts
interface Project {
  slug: string;                    // URL slug, unique
  name: string;                    // Display title
  category: string;                // e.g. "SaaS ∙ Web App"
  published: boolean;              // Show on /work
  featured: boolean;               // Show on homepage
  isClientWork: boolean | null;    // Client vs side project
  permissionConfirmed: boolean;    // Required if client work
  status: string;                  // "active" | "completed" | "paused" | "ended"
  summary: string;                 // One-line for cards
  role: string;                    // Your exact role
  teamContext: string;             // Team composition
  stack: string[];                 // Tech tags
  visual: { src, alt, w, h } | null; // Cover image
  links: { demo, repo } | null;    // External URLs
  caseStudy: {                     // /work/[slug] content
    problem: string;
    audience: string;
    myRole: string;
    built: string;
    tradeoff: string;
    result: string;
    next: string;
  };
}
```

### CapabilityGroup
```ts
interface CapabilityGroup {
  group: string;      // Category title
  items: string[];    // Skills/deliverables
  needsOwnerReview?: boolean;
}
```

### ProcessStepDetailed
```ts
interface ProcessStepDetailed {
  step: number;
  title: string;
  description: string;
  dialogue?: {
    persona: string;    // e.g. "Frontend Developer"
    quote: string;      // Their question
    response: string;   // Your answer
  };
}
```

### Service
```ts
interface Service {
  title: string;
  description: string;
  needsOwnerReview?: boolean;
}
```

### Testimonial
```ts
interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  needsOwnerReview?: boolean;
}
```

### Certificate
```ts
interface Certificate {
  name: string;
  issuer: string;
  year: string;
  credentialId?: string;
  verifyUrl?: string;
  needsOwnerReview?: boolean;
}
```

---

## Adding Content

1. Edit the relevant `content/*.ts` file
2. Replace `TODO:` with real values
3. Add images to `public/images/projects/`
4. Add CV PDFs to `public/cv/`
5. Run `npm run check:release` — must pass before deploy

---

## Pre-launch Checklist

- [ ] All `TODO:` values replaced
- [ ] Project images in `public/images/projects/`
- [ ] CV PDFs in `public/cv/` (`jobayer-uddin-cv-en.pdf`, `jobayer-uddin-cv-bn.pdf`)
- [ ] Real email in `siteConfig.email`
- [ ] Real GitHub/LinkedIn in `siteConfig.links`
- [ ] `permissionConfirmed: true` for all client work
- [ ] `npm run check:release` passes
- [ ] `npm run build` passes
- [ ] `npm run lint` passes