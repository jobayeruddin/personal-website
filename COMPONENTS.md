# Component Inventory

## Layout

### `SiteHeader`
**File:** `components/layout/SiteHeader.tsx`
**Props:** None (uses `siteConfig.navItems`)
**Features:**
- Sticky, translucent background with backdrop blur
- Logo + desktop nav (lg+)
- CTA buttons: "View CV" (outline), "Contact" (primary)
- Mobile hamburger → `MobileNav`
- ARIA: `role="menubar"`, `aria-current="page"`

### `SiteFooter`
**File:** `components/layout/SiteFooter.tsx`
**Props:** None (uses `siteConfig`)
**Features:**
- 3-column grid: brand, nav, connect
- Copyright + build note
- Responsive: stacks on mobile

### `MobileNav`
**File:** `components/layout/MobileNav.tsx`
**Props:** `isOpen`, `onClose`
**Features:**
- Full-screen overlay (mobile only)
- Keyboard trap, Escape closes, focus returns to hamburger
- Animates in/out

---

## Home Sections

### `Hero`
**File:** `components/home/Hero.tsx`
**Props:** None (uses `siteConfig`)
**Features:**
- Split layout: headline/CTAs left, decorative SVG right (desktop)
- Headline split across 3 lines for rhythm
- Availability badge (pulse dot) + location
- Responsive: image below text on mobile

### `SelectedWork`
**File:** `components/home/SelectedWork.tsx`
**Props:** None (uses `getFeaturedProjects()`)
**Features:**
- 3-col grid (lg), 2-col (sm), 1-col (mobile)
- Project cards: cover, category, title, summary, stack tags, "Case study" link
- Hover: cover scales, title color changes
- "View all projects" link

### `HowIWork`
**File:** `components/home/HowIWork.tsx`
**Props:** None (uses `processSteps` from `about.ts`)
**Features:**
- 6-step timeline with numbered circles
- Each step: number, title, description, optional dialogue card
- Dialogue: persona quote + your response
- Responsive: stacked on mobile, side-by-side on lg+

### `Capabilities`
**File:** `components/home/Capabilities.tsx`
**Props:** None (uses `capabilities` from `capabilities.ts`)
**Features:**
- 3-col card grid
- Each card: group title + bulleted items with check icons
- Hover: border highlight

### `AboutIntro`
**File:** `components/home/AboutIntro.tsx`
**Props:** None (uses `about`, `whatStandsOut`, `languages`, `interests` from `about.ts`)
**Features:**
- Bio paragraphs + "Read more" link
- "What stands me out" 3-col cards
- Languages with flags + proficiency
- Interests as pill chips

### `PlayInvite` (Products)
**File:** `components/home/PlayInvite.tsx`
**Props:** None (static product data)
**Features:**
- 3 product cards with status badges
- "View all products" link

### `ContactBlock`
**File:** `components/home/ContactBlock.tsx`
**Props:** None (uses `siteConfig`)
**Features:**
- Email + social links + "View CV" button
- Decorative visual on desktop

---

## UI Primitives

### `Button`
**File:** `components/ui/Button.tsx`
**Props:** `variant` (primary|secondary|outline|ghost|text), `size`, `children`, `href` (renders as `<a>`), `onClick`, standard button attrs
**Variants:**
- `primary`: bg-accent, white text
- `secondary`: text-accent, underline hover
- `outline`: border, hover bg-muted
- `ghost`: text-muted, hover text-ink
- `text`: no bg, minimal padding

### `Tag`
**File:** `components/ui/Tag.tsx`
**Props:** `variant` (default|muted), `children`, `className`
**Variants:**
- `default`: bg-muted-bg, border, text-ink
- `muted`: text-ink-muted only

### `Section`
**File:** `components/ui/Section.tsx`
**Props:** `size` (sm|md|lg|xl), `variant` (default|surface|dark), `children`, `className`
**Sizes:** padding scale
**Variants:** background color

### `Placeholder`
**File:** `components/ui/Placeholder.tsx`
**Props:** `label`, `className`
**Features:** Gray box with centered label, used for missing images

### `PrintButton`
**File:** `components/ui/PrintButton.tsx`
**Props:** `children`
**Features:** `window.print()` trigger

---

## Visuals

### `HeroScene`
**File:** `components/visuals/HeroScene.tsx`
**Purpose:** Full-width mountain/ocean SVG behind hero (decorative, `aria-hidden`)

### `HeroModules`
**File:** `components/visuals/HeroModules.tsx`
**Purpose:** Interactive waypoint modules over hero scene (desktop only)

---

## Icons

**File:** `components/icons.tsx`
**Exports:** SVG icon components (lucide-style)
**Usage:** Import individually, e.g. `import { ChevronRight } from "@/components/icons"`

---

## Adding New Components

1. Create in appropriate folder (`layout/`, `home/`, `ui/`, `visuals/`, `game/`)
2. Follow existing patterns:
   - TypeScript with explicit props interface
   - Tailwind classes (no arbitrary values unless token-mapped)
   - `focus-visible` styles on all interactive elements
   - `touch-target` on buttons/links
   - Semantic HTML + ARIA where needed
3. Export from folder `index.ts` if multiple
4. Document in this file