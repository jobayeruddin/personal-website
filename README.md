# Jobayer Personal Website

Personal website for Jobayer Uddin — product-minded software engineer.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + CSS custom properties
- **UI**: Custom components (no HeroUI in final build)
- **Fonts**: Fraunces (display) + Instrument Sans (body) via `next/font`
- **Hosting**: Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint
npm run lint

# Content checks
npm run check:content      # Warn on placeholders
npm run check:release      # Fail on placeholders, missing permissions, missing CV
```

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── work/               # Work listing + case studies
│   ├── about/              # About page
│   ├── cv/                 # CV page (HTML + PDF download)
│   ├── contact/            # Contact page
│   ├── play/               # Game (holding page in M1)
│   └── not-found.tsx       # 404 page
├── components/
│   ├── layout/             # SiteHeader, MobileNav, SiteFooter
│   ├── ui/                 # Button, Section, Tag, Placeholder, PrintButton
│   ├── home/               # Homepage sections (Hero, SelectedWork, etc.)
│   ├── visuals/            # HeroModules (interactive SVG)
│   └── game/               # Game components (M2)
├── content/                # Data files (single source of truth)
│   ├── site.ts             # Site config (name, links, nav)
│   ├── projects.ts         # Project data + helpers
│   ├── capabilities.ts     # Capability groups
│   ├── process.ts          # How I work steps
│   ├── about.ts            # About content
│   └── cv.ts               # CV data
├── types/
│   └── content.ts          # TypeScript interfaces
├── styles/
│   └── globals.css         # Global styles + design tokens
├── scripts/
│   └── check-content.ts    # Placeholder/content validator
├── config/
│   └── fonts.ts            # Font configuration
└── public/
    ├── cv/                 # CV PDF goes here
    └── images/projects/    # Project images go here
```

## Design System

Colors, type scale, spacing, and motion defined in `styles/globals.css` as CSS custom properties. Tailwind `@theme` maps them to utility classes.

Key tokens:
- `--color-bg` `#F5F1E8` — page background
- `--color-surface` `#FFFDF8` — card background
- `--color-ink` `#1C1B18` — main text
- `--color-accent` `#A93610` — links, primary buttons
- `--color-dark-bg` `#171612` — dark sections

## Content Management

All content lives in `content/*.ts` files. Unknown values use `"TODO: ..."` placeholders.

- `npm run check:content` — warns on any `TODO:` in content files
- `npm run check:release` — fails if placeholders remain, client work lacks `permissionConfirmed: true`, or CV PDF is missing

Before public launch:
1. Replace all `TODO:` values with real content
2. Add project images to `public/images/projects/`
3. Add CV PDF to `public/cv/jobayer-uddin-cv.pdf`
4. Set real email, GitHub, LinkedIn in `content/site.ts`
5. Run `npm run check:release` — must pass

## Milestones

- **M1A** (current): Homepage with all sections, hero visual, holding pages
- **M1B**: Complete `/work`, case studies, `/about`, `/cv`, `/contact`, metadata, sitemap
- **M2**: "Build the Product" game
- **M3**: Optional 3D visual
- **M4**: Polish, performance, release

## Deployment

Push to GitHub, connect to Vercel. No environment variables required for v1.

## Accessibility

- WCAG 2.2 AA target
- Skip link, landmarks, proper heading hierarchy
- Focus-visible styles on all interactive elements
- Mobile nav: keyboard trap, Escape to close, focus return
- Reduced motion respected

## License

MIT