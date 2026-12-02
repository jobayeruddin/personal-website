# Design System

**Direction:** Clean, editorial software engineering portfolio. Light pages, generous whitespace, strong type hierarchy, clear project separation. Subtle decorative elements never reduce text contrast.

---

## Color Tokens

Defined in `styles/globals.css` as CSS custom properties.

### Light Mode (default)
| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg` | `#FFFFFF` | Page background |
| `--color-surface` | `#FFFFFF` | Card backgrounds |
| `--color-ink` | `#181D21` | Primary text |
| `--color-ink-muted` | `#627486` | Secondary text |
| `--color-accent` | `#000000` | Links, primary buttons |
| `--color-on-accent` | `#FFFFFF` | Text on accent |
| `--color-rule` | `#E8ECEF` | Dividers, borders |
| `--color-control-border` | `#627486` | Input/control edges |
| `--color-muted-bg` | `#F2F4F6` | Subtle backgrounds |
| `--color-muted-border` | `#E8ECEF` | Muted borders |

### Dark Mode
| Token | Value | Usage |
|-------|-------|-------|
| `--color-dark-bg` | `#0A1F2A` | Deep sections |
| `--color-dark-ink` | `#EAF2F1` | Text on dark |
| `--color-dark-muted` | `#A3BBC0` | Secondary text on dark |
| `--color-dark-accent` | `#6FD0D6` | Accent on dark |

---

## Typography

### Fonts
- **Display (headlines):** `Bricolage Grotesque` — weights 500, 600, 700
- **Body/UI:** `Lato` — weights 400, 700; styles normal, italic
- **Mono:** `Lato` (fallback)

Loaded via `next/font/google` in `config/fonts.ts`.

### Type Scale
| Size | Token | Value | Line Height |
|------|-------|-------|-------------|
| xs | `--text-xs` | 12px | 1.5 |
| sm | `--text-sm` | 14px | 1.5 |
| base | `--text-base` | 16px | 1.5 |
| lg | `--text-lg` | 18px | 1.6 |
| xl | `--text-xl` | 20px | 1.5 |
| 2xl | `--text-2xl` | 24px | 1.3 |
| 3xl | `--text-3xl` | 28px | 1.2 |
| 4xl | `--text-4xl` | 32px | 1.2 |
| 5xl | `--text-5xl` | 36px | 1.1 |
| 6xl | `--text-6xl` | 48px | 1.02 |
| 7xl | `--text-7xl` | 61px | 1.02 |

### Heading Styles
- Font family: `--font-display` (Bricolage Grotesque)
- Weight: 600
- Letter-spacing: `-0.02em` (h1–h3), `-0.01em` (h4)

### Body Styles
- Font family: `--font-sans` (Lato)
- Line height: 1.5–1.6
- Color: `--color-ink` / `--color-ink-muted`

---

## Spacing Scale

| Token | Value |
|-------|-------|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-20` | 80px |
| `--space-24` | 96px |
| `--space-26` | 104px |

---

## Container

```css
.container-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;           /* mobile */
}
@media (min-width: 810px) {
  padding: 0 48px;           /* tablet */
}
@media (min-width: 1200px) {
  padding: 0 104px;          /* desktop */
}
```

---

## Breakpoints

| Name | Media Query |
|------|-------------|
| Mobile | `<= 809px` |
| Tablet | `810px – 1199px` |
| Desktop | `>= 1200px` |

Matches Framer's breakpoints from ngulak.com.

---

## Components Patterns

### Buttons
| Variant | Styles |
|---------|--------|
| Primary | `bg-accent text-on-accent hover:opacity-90 active:opacity-70` |
| Secondary | `text-accent hover:underline` |
| Outline | `border border-rule text-ink hover:bg-muted-bg` |
| Ghost | `text-ink-muted hover:text-accent` |

All: `rounded-[4px]`, `touch-target` (44×44px min), focus-visible ring.

### Cards
- Background: `--color-surface` / `--color-bg`
- Border: `--color-rule` / `--color-muted-border`
- Radius: `12px` (large), `8px` (medium)
- Hover: `border-accent/30` transition

### Tags
| Variant | Styles |
|---------|--------|
| Default | `bg-muted-bg text-ink border border-rule` |
| Muted | `text-ink-muted` (no bg/border) |

### Links
- Color: `--color-accent`
- Hover: `text-ink-muted` (text), `underline` (inline)
- Focus: visible ring

### Form Controls
- Border: `--color-control-border`
- Focus: ring `--color-accent`
- Radius: `4px`

---

## Motion

### Transitions
- Default: `150ms ease` (colors), `220ms ease-[cubic-bezier(0.2,0.8,0.2,1)]` (transforms)
- Scale hover: `transform scale(1.02–1.05)`, duration 300–500ms

### Reveal Animations
- Fade in + slide up (20px) on scroll intersection
- Stagger: 80ms per item
- Respect `prefers-reduced-motion: reduce` → instant, no transform

---

## Accessibility

- WCAG 2.2 AA target
- Skip link on every page
- Semantic landmarks: `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>`
- Heading hierarchy: h1 → h2 → h3
- Focus-visible on all interactive elements
- Color contrast ≥ 4.5:1 (text), ≥ 3:1 (UI)
- Mobile nav: keyboard trap, Escape closes, focus returns to trigger
- `aria-hidden` on decorative SVG/icons
- Alt text on all content images

---

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## Selection Styles

```css
::selection {
  background-color: var(--color-accent);
  color: var(--color-on-accent);
}
```