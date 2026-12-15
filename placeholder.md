# Portfolio Thumbnail Placeholders: Implementation Guide

Lightweight, creative placeholders for project cards that don't have images yet. Everything is plain HTML and CSS, so it works in React or Next.js too (swap `class` for `className`).

Why not Lottie per card: many animations running at once make the page slow and laggy. These ideas cost almost nothing to render.

---

## Shared base (use for all ideas)

Every placeholder sits in the same box. This fixes the alignment problem and prevents layout shift when real images arrive.

```css
.thumb {
  aspect-ratio: 16 / 10;
  display: grid;
  place-items: center;
  overflow: hidden;
  position: relative;
  border-radius: 12px;
}
```

---

## 1. Blueprint / wireframe card

```html
<div class="thumb blueprint">
  <span class="tag">FIG. 03 — IN PROGRESS</span>
</div>
```

```css
.blueprint {
  background-color: #0b1220;
  background-image:
    linear-gradient(rgba(120,160,255,.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(120,160,255,.12) 1px, transparent 1px);
  background-size: 24px 24px;
  border: 1px dashed rgba(120,160,255,.5);
}

/* corner crosshairs */
.blueprint::before,
.blueprint::after {
  content: "+";
  position: absolute;
  font: 16px/1 monospace;
  color: rgba(120,160,255,.7);
}
.blueprint::before { top: 8px; left: 10px; }
.blueprint::after  { bottom: 8px; right: 10px; }

.tag {
  font: 12px/1 ui-monospace, monospace;
  letter-spacing: .12em;
  color: rgba(180,200,255,.85);
}
```

Tip: number the figures (FIG. 01, 02, 03...) so it reads like a set of technical drawings.

---

## 2. Generated gradient per project

```html
<div class="thumb gradient" style="--h: 220">
  <span class="gradient__num">03</span>
</div>
```

```css
.gradient {
  background:
    radial-gradient(at 20% 20%, hsl(var(--h) 80% 60%), transparent 60%),
    radial-gradient(at 80% 80%, hsl(calc(var(--h) + 60) 80% 55%), transparent 60%),
    hsl(var(--h) 40% 14%);
}

.gradient__num {
  font-size: clamp(4rem, 12vw, 8rem);
  font-weight: 700;
  color: #fff;
  opacity: .22;
  line-height: 1;
}
```

Give each project a different `--h` (0 to 360) so the grid looks varied and deliberate. Store it in your project data as `hue`.

---

## 3. Styled skeleton shimmer

```html
<div class="thumb skeleton" role="img" aria-label="Preview coming soon"></div>
<p class="status">Preview loading…</p>
```

```css
.skeleton {
  background: linear-gradient(110deg, #17171c 30%, #26262e 50%, #17171c 70%);
  background-size: 200% 100%;
  animation: shimmer 3s linear infinite;
}

@keyframes shimmer {
  to { background-position: -200% 0; }
}

.status {
  font: 12px ui-monospace, monospace;
  opacity: .6;
  margin-top: 8px;
}
```

Keep it slow (3s). A fast shimmer looks anxious and cheap.

---

## 4. Terminal / code card

```html
<div class="thumb terminal">
  <code class="terminal__line">&gt; building preview</code>
</div>
```

```css
.terminal { background: #0d1117; }

.terminal__line {
  font: 14px ui-monospace, monospace;
  color: #7ee787;
  overflow: hidden;
  white-space: nowrap;
  width: 0;
  border-right: 2px solid #7ee787;
  animation:
    type 3.5s steps(18) infinite alternate,
    blink .8s steps(1) infinite;
}

@keyframes type  { to { width: 18ch; } }   /* 18 = number of characters */
@keyframes blink { 50% { border-color: transparent; } }
```

The text length must match both the `steps()` count and the `ch` width. To make it cheaper, run the animation only on `.terminal:hover .terminal__line` and leave the text fully visible at rest.

---

## 5. Varied captions

Add a caption field to your data instead of hard-coding text:

```js
const captions = [
  "Pixels arriving soon",
  "Still being polished",
  "Screenshot shy",
  "Warming up the shutter",
  "Almost camera-ready",
];

// inside your map:
const caption = project.caption ?? captions[index % captions.length];
```

```html
<span class="tag">{caption}</span>
```

Keep them short and in the same tone. Three or four good ones beat ten forced ones.

---

## 6. Hover micro-animation

Move one layer using `transform` only (compositor-friendly, no lag):

```css
.thumb .grid-layer {
  position: absolute;
  inset: -24px;               /* oversize so movement never shows an edge */
  background-image:
    linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px);
  background-size: 24px 24px;
  transition: transform .8s ease;
}

.thumb:hover .grid-layer {
  transform: translate(12px, 12px);
}

@media (prefers-reduced-motion: reduce) {
  .thumb .grid-layer { transition: none; }
}
```

---

## Recommended: gradient + grid + number + mono tag + hover

Combines ideas 2, 1, 5 and 6. It looks designed rather than unfinished, costs nothing in performance, and every card is distinct.

```html
<div class="thumb placeholder" style="--h: 220">
  <div class="grid-layer"></div>
  <span class="placeholder__num">03</span>
  <span class="placeholder__tag">Pixels arriving soon</span>
</div>
```

```css
.placeholder {
  background:
    radial-gradient(at 20% 20%, hsl(var(--h) 80% 60%), transparent 60%),
    radial-gradient(at 80% 80%, hsl(calc(var(--h) + 60) 80% 55%), transparent 60%),
    hsl(var(--h) 40% 14%);
}

.placeholder__num {
  position: relative;
  font-size: clamp(4rem, 12vw, 8rem);
  font-weight: 700;
  color: #fff;
  opacity: .22;
  line-height: 1;
}

.placeholder__tag {
  position: absolute;
  left: 14px;
  bottom: 12px;
  font: 11px/1 ui-monospace, monospace;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: rgba(255,255,255,.8);
}

/* reuse .grid-layer and the hover rules from idea 6 */
```

---

## Swapping in real images later (React)

```jsx
function Thumb({ project, index }) {
  if (project.image) {
    return (
      <img
        className="thumb"
        src={project.image}
        alt={project.title}
        loading="lazy"
        style={{ objectFit: "cover" }}
      />
    );
  }

  return (
    <div className="thumb placeholder" style={{ "--h": project.hue ?? index * 47 }}>
      <div className="grid-layer" />
      <span className="placeholder__num">{String(index + 1).padStart(2, "0")}</span>
      <span className="placeholder__tag">{project.caption ?? "Pixels arriving soon"}</span>
    </div>
  );
}
```

When you add an `image` to a project, the placeholder disappears automatically and the card size stays identical.

---

## Quick checklist

- [ ] Same `.thumb` box for every card; real images use `object-fit: cover`
- [ ] Animate only `transform` and `opacity`
- [ ] Respect `prefers-reduced-motion`
- [ ] At most one animated thing per card, and only on hover
- [ ] If you keep Lottie, use it once (hero or footer), never per card
