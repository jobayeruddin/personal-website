# DEVELOPMENT.md: Jobayer's Personal Website

**Owner:** Jobayer Uddin
**Source:** *Personal Website: Product & Design Brief*
**This file:** the build specification for the coding agent. It is self-contained.

**Goal:** a memorable personal website that makes people interested in the person and the software behind it. It does not need to be the most complicated portfolio.

---

## 0. Agent operating rules

### 0.1 How to read this file
- **MUST** is required. **SHOULD** is the default; explain any departure. **MAY** is optional.
- Values marked *(default)* were added to this spec to resolve gaps in the brief. The owner may change them.
- If instructions conflict, use this order: the owner's latest message, content integrity (0.2), usability and accessibility, performance, visual polish.

### 0.2 Content integrity (non-negotiable)
- MUST NOT invent metrics, user counts, revenue, performance gains, testimonials, awards, dates, client names, outcomes, links, technology stacks or roles.
- MUST NOT describe a dissolved startup as active. If a venture's status is unknown, use no tense or label that implies it is active ("current", "since", "now building").
- MUST NOT claim a product designer title unless the owner confirms it.
- MUST keep the owner's contributions separate from teammates' work.
- MUST NOT infer a project's stack from its name or from the owner's general skills.
- MUST NOT publish client work unless its `permissionConfirmed` field is `true`.
- Missing information MUST use the placeholder format in 6.1.

### 0.3 Working method
Before editing:
1. Inspect the repository and existing setup.
2. Summarize the current state. If the repository is empty, say so.
3. Propose a short plan for the current milestone only.
4. List missing content.

Then continue with the current milestone without waiting, unless existing work would be overwritten or replaced. In that case, stop and ask.

During and after each milestone:
- Work on one milestone at a time (section 13). **Stop at the end of each for owner review.**
- Run lint and production build, and fix errors.
- **A passing build or test does not prove a feature works.** Open every new or changed page in a browser and use it at mobile and desktop widths.
- If you cannot run a check, say so. Never report it as passed.
- Do not add dependencies, a backend, analytics or tracking without stating why and getting approval. Dependencies named in this spec are already approved for their milestone.
- Finish with the report in section 16.

---

## 1. Product definition

A **personal digital studio belonging to a curious software builder**: portfolio, professional website and small interactive playground.

**Audiences:** recruiters, founders and potential clients. The owner is interested in remote software engineering roles worldwide and in freelance or product development work.

**Within a few seconds, a visitor should know** what Jobayer does, where to see the work, and how to get the CV or make contact.

**Goals**
1. Showcase selected software projects.
2. Present experience and technical capabilities.
3. Make the CV viewable and downloadable.
4. Help recruiters, founders and clients understand what Jobayer can do.
5. Express personality through design and small interactions.
6. Work especially well on mobile.

**Character:** technical but approachable; creative but professional; minimal but not generic; interactive but not overwhelming; personal without becoming an autobiography.

**Out of scope for version 1:** backend, database, CMS, authentication, contact form, blog, analytics, theme toggle, sound, and the arcade game alternative. `/now` is deferred.

---

## 2. Owner background (source material)

Use only these facts, plus content the owner supplies later.

- Product-minded software engineer and startup co-founder with 4+ years of software-building experience.
- Has worked across product discovery and problem framing, UI/UX and interface development, frontend engineering, backend APIs, AI and LLM integration, startup product development, and taking features from idea to production.
- Strongest areas: JavaScript, TypeScript, React, Node.js. **Prefers JavaScript for application code.**
- Experience includes AI-powered document extraction, AI employee-management software, camera-based meal recognition and logging, ERP and inventory software, compliance platforms, startup products and independent projects.
- Has worked in founding teams and as an independent builder.
- Interests: product ideas, technical experiments, UI/UX, AI, research, creative internet culture.

**Positioning:** do not present him as someone who only writes frontend code. Show product thinking, engineering and implementation.

---

## 3. Voice and copy

**Tone:** clear, direct, human, curious, confident but not boastful. Short paragraphs.

**Banned:** "world-class developer", "passionate tech enthusiast", "innovative problem solver", "cutting-edge solutions", "revolutionizing the future", corporate buzzwords and unverified claims.

**Approved hero copy**
- H1: `Product-minded software engineer`
- Supporting line: `I build useful software from early ideas to working products.`
- Detail: `I work across product thinking, frontend, APIs, and AI integration.`
- Primary button: `Explore my work` → `/work`
- Secondary button: `View CV` → `/cv`

**Alternative headlines (do not use unless asked):** "Software engineer who thinks in products." / "I build software around real problems." / "From product ideas to working software." / "Software engineer, product thinker, independent builder." / "I design, build, and iterate on software products."

---

## 4. Technical architecture

### 4.1 Stack
| Area | Decision |
|---|---|
| Framework | Next.js App Router, current stable |
| Language | JavaScript (`.js` / `.jsx`), with JSDoc for data shapes. No TypeScript application code |
| Styling | CSS Modules plus global CSS custom properties *(default; chosen over Tailwind)* |
| Fonts | `next/font` |
| Animation | CSS first. GSAP only where section 9 allows |
| Game | DOM + SVG with plain state logic *(default)* |
| 3D | Three.js, optional, Milestone 3 only |
| Content | Static data files in the repository |
| CV | HTML page plus PDF in `public/cv/` |
| Hosting | Vercel *(default)* |

If the repository already uses a different setup, report it before changing it.

### 4.2 Suggested structure
```text
src/
  app/
    layout.js
    page.js
    not-found.js
    globals.css
    work/page.js
    work/[slug]/page.js
    about/page.js
    play/page.js
    cv/page.js
    contact/page.js
    sitemap.js
    robots.js
  components/
    layout/       SiteHeader, MobileNav, SiteFooter
    ui/           Button, Section, Tag, Placeholder
    home/         Hero, SelectedWork, HowIWork, Capabilities,
                  AboutIntro, PlayInvite, ContactBlock
    work/         ProjectCard, ProjectVisual, CaseStudy
    visuals/      HeroModules (static SVG), HeroScene (Milestone 3)
    game/         BuildTheProduct, gameReducer.js, levels.js
  content/
    site.js  projects.js  capabilities.js  process.js  about.js  cv.js
public/
  cv/  images/projects/
scripts/
  check-content.js
```

### 4.3 Rules
- Use Server Components by default. Add `"use client"` only to the smallest interactive part.
- Layout code MUST NOT hold project, CV or contact content. It comes from `content/`.
- Pre-render all routes where possible. Use `generateStaticParams` for case studies.
- Unknown or unpublished slugs return 404.
- No required environment secrets.

---

## 5. Routes and navigation

| Route | Content | Milestone |
|---|---|---|
| `/` | Homepage | 1A |
| `/work` | All published projects | 1B |
| `/work/[slug]` | Case study | 1B |
| `/about` | Background and working approach | 1B |
| `/cv` | HTML CV and PDF download | 1B |
| `/contact` | Contact methods | 1B |
| `/play` | Game | 1B holding page, 2 game |
| `/now` | Current interests | Deferred |

**Navigation:** wordmark `Jobayer` → `/`, then **Work | About | Play | CV | Contact**.

- CV and contact MUST be reachable from every page through the header and footer.
- In 1A, routes not yet built get simple, honest holding pages. No dead links.
- The `/play` holding page says the game is not ready and links to `/work`.
- Mark the active page with `aria-current="page"`.

**Mobile navigation**
- A real `<button>` with an accessible name, `aria-expanded` and `aria-controls`.
- Closes by button, `Escape` and selecting a link.
- After button or `Escape`, focus returns to the menu button.
- If it is a full-screen modal, contain focus and lock background scroll **only while open**.
- All items are usable on a short landscape screen.

---

## 6. Content model

### 6.1 Placeholders
- Store missing values as strings starting with `TODO:`, for example `"TODO: describe your exact role"`.
- In development and preview builds, `<Placeholder>` shows them with a visible dashed style.
- Never render a button or link whose URL is missing or a placeholder.
- `scripts/check-content.js` reports every `TODO:` in published content. `npm run check:content` warns. `npm run check:release` exits with an error if any remain, a published client project lacks permission, a required contact link is missing, or the CV PDF is absent. Use `check:release` before a public launch.

### 6.2 Project shape
```js
{
  slug: "meal-logging",
  name: "Meal recognition and logging",
  published: true,              // false = hidden everywhere
  featured: true,               // true = eligible for homepage
  isClientWork: null,           // true | false | null (unknown)
  permissionConfirmed: false,
  status: "TODO: active, completed, paused or ended",
  summary: "TODO: one-line description",
  role: "TODO: your exact role",
  teamContext: "TODO: what others owned",
  stack: [],                    // verified items only
  visual: null,                 // { src, alt, width, height }
  links: { demo: null, repo: null },
  caseStudy: {
    problem: "TODO:",
    audience: "TODO:",
    myRole: "TODO:",
    built: "TODO:",
    tradeoff: "TODO:",
    result: "TODO:",            // verified outcomes only
    next: "TODO:"
  }
}
```

An empty `stack` renders a placeholder in preview and counts as unresolved in `check:release` for published projects.

When `isClientWork` is `null`, release checks MUST fail for that published project. When it is `true`, `permissionConfirmed` MUST be `true`.

### 6.3 Candidate projects
Create entries for these. The owner chooses the final **3–4** based on verified information and professional relevance.

1. Project Photon compliance platform
2. ERP / POS and inventory software
3. Meal recognition and logging application
4. AI employee-management system
5. Document extraction product

For the first pass, feature entries 1, 2, 3 and 5 as **draft placeholders** *(default)*. This is a layout choice, not a verified ranking. Keep entry 4 unpublished. These names are working labels and need confirmation.

### 6.4 Visuals
- Without a real image, `ProjectVisual` draws a clearly abstract placeholder.
- MUST NOT create fake screenshots, dashboards or data that look like the real product.
- Real images need dimensions and useful alt text. Remove private or client data first.

### 6.5 Site data
`site.js` holds the name, headline, nav items, email, LinkedIn, GitHub, other profiles, CV path and closing line. All unknown values are placeholders.

---

## 7. Page specifications

### 7.1 Homepage, in this order

**1. Header:** see section 5.

**2. Hero**
- Copy from section 3, one H1, both buttons.
- A signature visual beside the text on wide screens and below it on small screens. See section 8.5.
- Text and buttons MUST appear without JavaScript animation or the visual.
- On a 360 × 740 viewport, the H1, supporting line and primary button SHOULD fit without scrolling.

**3. Selected work**
- 3–4 cards: name, one-line description, role, stack, visual, case study link.
- Demo and repository links only when real.
- Vary the editorial layout enough to separate projects. Collapse to one column on mobile.
- Do not nest links. If the whole card is clickable, other links remain separately usable.
- In 1A, a card links to a holding case study page.

**4. How I work:** four numbered steps. Each says what happens and what comes out of it. Use text, not a decorative diagram.

| Step | Draft explanation (owner to approve) |
|---|---|
| Understand the problem | Find out who has the problem and what makes it hard. |
| Define the solution and scope | Decide what the first version includes and what can wait. |
| Design and build the product | Work through the interface, APIs and data together. |
| Test, review, and iterate | Check how it behaves, review it, then improve the weak parts. |

Mark this copy in the content file with `needsOwnerReview: true`; `check:release` fails while it is `true`.

**5. Capabilities:** grouped by outcome. No logo cloud, skill bars or percentages.

| Group | Items |
|---|---|
| Product development | Problem framing, feature planning, product iteration |
| Frontend engineering | React, Next.js, responsive interfaces, accessibility |
| Backend engineering | Node.js, APIs, database integration |
| AI integration | LLM workflows, AI-powered features, document extraction |
| Engineering practice | API contracts, testing, code review, maintainability |

The owner MUST confirm he can discuss every item. Use the same `needsOwnerReview` flag.

**6. About:** one or two short paragraphs covering how he started coding (placeholder), interest in building real products, startup and independent experience, and interests in AI, product ideas, UI/UX and experiments. Link to `/about`.

**7. Play:** heading `Take a short break. Play something.` and an optional link to `/play`. Before Milestone 2, state that the game is coming. Load no game code or assets here.

**8. Contact:** email, LinkedIn, GitHub, CV, other real profiles and a short closing line. Draft closing line *(owner review)*: `If you're building something useful, I'd like to hear about it.`

### 7.2 `/work`
All published projects using the same card data. No filtering in version 1.

### 7.3 `/work/[slug]`
Header with name, summary, role, status, stack and real links, followed by:
1. What problem was being solved?
2. Who was it for?
3. What was my exact role?
4. What did I build or decide?
5. What challenge or trade-off did I face?
6. What was the result?
7. What would I improve next?

Show team context with the role. Use a readable text width. End with next project, back to work and contact links.

### 7.4 `/about`
Background, working approach, interests and contact link. Career detail belongs here or on `/cv`.

### 7.5 `/cv`
- Semantic HTML: summary, experience, projects, capabilities, education. Facts not in this file are placeholders.
- `View PDF` and `Download PDF` actions for `/cv/jobayer-uddin-cv.pdf`.
- Until the PDF exists, show a placeholder instead of the actions. Never create a fake CV.
- The HTML page must be readable on a phone without opening the PDF.
- Add a clean print style.
- The HTML and PDF MUST agree on titles, dates and roles. Report any mismatch.
- Do not copy a phone number or home address onto the site without owner approval.

### 7.6 `/contact`
A `mailto:` link, visible selectable email, and profile links. A copy-email button MAY be added. No form.

### 7.7 Footer and 404
Footer: contact links and CV. 404: short message with links to Home and Work.

---

## 8. Design system

Build and apply this **before** the pages.

**Direction: Editorial digital studio, where mountains meet the ocean.** The ocean and mountain mood is the owner's idea; the details below are *(default)*. Misty light pages, deep-ocean dark sections, strong type, generous whitespace, clear project separation and a few small details that reward exploring. It should feel calm and spacious, not like a travel or surf website.

**Scenery rules**
- Use original, flat inline SVG: two or three layered ridgelines and a few thin water lines. No stock photos, video backgrounds or WebGL water.
- Place the main scene in the hero. Elsewhere, at most use a simple ridge or wave edge between light and dark sections.
- The page may move from mountains (hero) to deep water (play and contact). Use ordinary scrolling only.
- Keep scenery behind or beside content, never reducing text contrast. Mark decoration `aria-hidden`.
- Motion is optional: at most one slow water-line movement, off under reduced motion and paused offscreen.
- On mobile, use a shorter crop that does not push the primary button off the first screen.
- Project cards, CV and case studies stay plain and easy to read.

### 8.1 Colors
| Token | Value | Use |
|---|---|---|
| `--bg` | `#F1F4F2` | Page (sea mist) |
| `--surface` | `#FBFDFC` | Cards |
| `--ink` | `#13262E` | Main text |
| `--ink-muted` | `#4A5F66` | Secondary text |
| `--accent` | `#0B5F73` | Links, primary button |
| `--on-accent` | `#FBFDFC` | Text on accent |
| `--rule` | `#CBD8D6` | Decorative dividers only |
| `--control-border` | `#657B80` | Input and control edges |
| `--dark-bg` | `#0A1F2A` | Deep-ocean sections |
| `--dark-ink` | `#EAF2F1` | Text on dark |
| `--dark-muted` | `#A3BBC0` | Secondary text on dark |
| `--dark-accent` | `#6FD0D6` | Accent on dark |

The two accent values are one ocean-teal accent tuned for each background. Re-check contrast after any change. Dark sections also set their own focus and control colors.

### 8.2 Type
- Display: **Fraunces**. Body and UI: **Instrument Sans**. Both come from Google Fonts.
- Load only the weights used: one display weight (600), body 400 and 600.

| Token | Value (mobile to desktop) |
|---|---|
| `--text-display` | `clamp(2.5rem, 1.5rem + 4.5vw, 5.5rem)`, line height 1.02 |
| `--text-h2` | `clamp(1.875rem, 1.4rem + 2vw, 3rem)`, line height 1.1 |
| `--text-h3` | `clamp(1.375rem, 1.2rem + 0.8vw, 1.75rem)`, line height 1.2 |
| `--text-body` | `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)`, line height 1.6 |
| `--text-small` | `0.875rem`, line height 1.5 |

Reading width: about `65ch`.

### 8.3 Space, shape and motion
- Spacing (px, expressed in rem): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Section padding: `clamp(4rem, 8vw, 8rem)`.
- Container: max 1200px; side padding `clamp(1.25rem, 5vw, 4rem)`.
- Radius: 4px controls, 8px cards. Borders: 1px solid.
- Durations: 120ms feedback, 220ms transitions, 500ms reveals.
- Easing: `cubic-bezier(0.2, 0.8, 0.2, 1)`.

### 8.4 Components
- **Buttons:** primary (filled accent), secondary (outline), text link. Include default, hover, focus-visible, active and disabled states. Use `<a>` for navigation and `<button>` for actions.
- **Touch targets:** at least 44 × 44px for buttons, nav items and game controls.
- **Focus:** visible 2px outline with offset.
- **Also required:** `Section`, `ProjectCard`, `Tag`, `Placeholder`.

### 8.5 Signature visual
**Milestone 1A** *(default)*: an inline SVG of four connected modules labelled **Interface, API, Data, AI**, shown as waypoints over the ridge and water scene. Labels sit on solid backgrounds. The modules, not the scenery, are interactive.
- This is the one small Phase 1 interaction: selecting a module highlights its connections and shows a one-line description.
- Works by tap, click and keyboard; nothing depends on hover.
- Use real buttons for interaction.
- Without JavaScript, the labelled diagram still makes sense.
- It introduces the game's four parts and can be the fallback for any later 3D scene.

### 8.6 Avoid
Gradient blobs, heavy glassmorphism, logo walls, random floating objects, cursor effects, complex scroll animation, full-screen 3D loaders, fake terminals, neon colors, animation on every element, an all-dark or all-3D site by default, and any game that blocks the portfolio.

---

## 9. Motion

**Layout first, motion second.**

| Tool | Allowed use |
|---|---|
| CSS | Button feedback, hover and focus, simple transitions |
| GSAP (optional, after 1A approval) | Hero text reveal, a few scroll transitions, project visual transitions, one signature interaction |
| Three.js (Milestone 3) | One small optional visual |

- Prefer `transform` and `opacity`. Avoid animating layout properties.
- No scroll hijacking and no loading gate.
- Content MUST NOT start hidden while waiting for JavaScript. The hero text must not delay Largest Contentful Paint.
- With `prefers-reduced-motion: reduce`, remove non-essential movement; keep every state change understandable.
- Import GSAP only where used, and clean up animations on unmount.
- Pause looping animation when offscreen or the tab is hidden.

---

## 10. Responsive, accessibility, SEO

### 10.1 Mobile first
- Write base styles for small screens, then enhance.
- Test at **320, 360, 390, 768, 1024 and 1440px**, plus phone landscape.
- No horizontal page overflow.
- Support 200% zoom; never disable pinch zoom.
- Respect safe-area insets for fixed or edge controls.
- Simplify motion on smaller or lower-powered devices without relying only on screen width.

### 10.2 Accessibility (target WCAG 2.2 AA) *(default)*
- Landmarks, one H1 per page, logical headings and a skip link.
- Full keyboard operation with visible focus and logical order.
- Text contrast at least 4.5:1 (3:1 for large text); essential control edges and focus indicators at least 3:1.
- Do not use color alone to show state.
- Text stays real, selectable text, never drawn into canvas.
- Decorative graphics are hidden from assistive technology; meaningful ones have text alternatives.

### 10.3 SEO and sharing *(default)*
- Unique title and description per page.
- Open Graph metadata and a simple original share image.
- Favicon, sitemap and robots file.
- Keep preview deployments and placeholder content out of search indexes.
- Use a placeholder for the production domain. Do not invent one.

---

## 11. Game: "Build the Product" (Milestone 2)

Start only after the owner approves Milestone 1B. It is a small, memorable detail, not the point of the site.

### 11.1 Concept
Connect product parts to make a request work. A session takes about **30–60 seconds**. No technical knowledge or tutorial should be needed.

Parts: **Interface** (what people see), **API** (passes requests), **Data** (remembers things), **AI** (reads or interprets input).

### 11.2 Interaction
- Tap or click one part, then another, to add a link. Repeat on an existing link to remove it.
- Links are undirected. Selecting the selected part again deselects it.
- Dragging MAY be added, but is never required.
- A `Check` button tests the build.
- `Hint` explains one missing or extra link in plain language.
- No failure screen, lives, score or countdown.

### 11.3 Rounds *(default design)*
These are simplified teaching puzzles, not rules for all software architecture. Each states its own constraint.

| Round | Prompt and on-screen rule | Required links (exact set) | Start state |
|---|---|---|---|
| 1. Save a note | "Let people save a note. In this app, the API handles all requests." | Interface–API, API–Data | No links |
| 2. Read a document | "Read an uploaded document and save the result. The API coordinates every part." | Interface–API, API–AI, API–Data | No links |
| 3. Fix the shortcut | "The screen reaches straight into the data. Route it through the API." | Interface–API, API–Data | Interface–Data, API–Data |

Round 1 shows Interface, API and Data. Round 2 adds AI. Round 3 hides AI.

After a correct check, show a short plain-language flow for that round, then `Next`.

### 11.4 States and controls
`intro → playing ⇄ paused → roundComplete → playing → complete`

- Intro: one-sentence instructions and `Start`.
- During play: round number, instructions, `Check`, `Hint`, `Pause`, `Restart`, `Exit`.
- Pause stops all animation and blocks board input. Resume, restart and exit remain usable.
- Auto-pause when the tab is hidden or the board is offscreen. Resume only by user action.
- `Restart` resets to round 1. `Exit` returns to the previous in-site page, or Home if opened directly.
- End: friendly message, `See my projects` → `/work`, and `Play again`.
- No saved progress in version 1.

### 11.5 Requirements
- DOM buttons for parts, SVG for lines. Rules live in `levels.js`; state in a pure reducer.
- Portrait first: the whole board and controls work at 360 × 640 or scroll naturally.
- Touch, mouse and keyboard all work. Tap targets at least 44px.
- Announce selection, link changes, hints and completion through a polite live region.
- Provide a text list of current links.
- Do not capture page scrolling or trap keyboard focus. Use `touch-action` only on the control being dragged, if dragging exists.
- No sound. Respect reduced motion.
- Game code loads only on `/play`. Disable link prefetch from other pages if it would load heavy game assets early.
- If the game fails or JavaScript is off, show a short explanation and a link to `/work`.
- Add focused tests for the reducer and round rules, **and** play all rounds in a browser.

---

## 12. Optional 3D visual (Milestone 3)

Start only when the portfolio and game are stable and the owner approves. **Skipping this milestone is acceptable** if 3D does not improve the experience.

- One small modular object based on the four-part hero visual. It may be a low-poly island or mountain carrying the four modules. No realistic water simulation.
- Dynamically import it on the client after main content is visible, when in view and the browser is idle.
- Keep the SVG as the fallback for: no WebGL, load error, context loss, reduced motion, data-saver where detectable, and devices that perform poorly.
- Cap device pixel ratio (1.5 suggested), keep geometry and textures small, and render only when something changes where possible.
- Stop rendering offscreen or in a hidden tab. Dispose of resources on unmount.
- It MUST NOT cause layout shift, block scrolling, hold essential text or be required for navigation.
- Report added transfer size and before/after performance. Recommend removal if targets regress.

---

## 13. Milestones and acceptance criteria

### M0: Inspect and plan
- [ ] Repository state summarized, plan proposed, missing content listed.

### M1A: Homepage first pass ← **START HERE**
Build a polished, responsive homepage with a coherent visual direction that the owner can open and judge.

Order: setup and scripts → tokens and fonts → content files and placeholder handling → base components → header, mobile nav, footer → homepage sections → static hero visual, then its interaction → holding pages → QA.

- [ ] All homepage sections exist in the specified order.
- [ ] Project content comes only from data files.
- [ ] Placeholders are obvious; nothing is invented.
- [ ] Mobile nav works by touch and keyboard and closes correctly.
- [ ] No horizontal overflow at listed widths.
- [ ] No dead links.
- [ ] Content stays readable if animation or JavaScript fails. Without JavaScript, navigation links remain reachable.
- [ ] Lint and build pass; page checked in a browser.
- [ ] **No game, no Three.js.** Architecture leaves room for both and for case studies.

**Stop for owner review.**

### M1B: Complete core portfolio
- [ ] `/work`, case studies, `/about`, `/cv`, `/contact`, `/play` holding page and 404.
- [ ] CV can be viewed and downloaded once the PDF is supplied. Otherwise report it as blocked.
- [ ] Real contact links tested once supplied.
- [ ] Metadata, sitemap and robots added.
- [ ] Content check scripts work.

**Stop for owner review.**

### M2: Game
- [ ] All of section 11.
- [ ] A first-time player can finish with on-screen instructions only (owner to test with a person).
- [ ] Homepage loads no game assets.

**Stop for owner review.**

### M3: Optional 3D
- [ ] All of section 12, or a recorded decision to skip.

### M4: Polish and release
- [ ] Sections 14 and 15 completed.
- [ ] `check:release` passes.
- [ ] Owner has approved all content.

---

## 14. Performance

These are **targets to measure**, not guarantees.

| Metric | Target |
|---|---|
| Largest Contentful Paint | ≤ 2.5s |
| Interaction to Next Paint | ≤ 200ms |
| Cumulative Layout Shift | ≤ 0.1 |

- Measure a **production build**, not the dev server.
- Lighthouse page-load tests give lab results. Use Total Blocking Time and manual interaction traces as lab checks. **Do not report them as INP field data.**
- Test desktop, mobile with CPU and network throttling, reduced motion, JavaScript failure and, from M3, WebGL unavailable.
- Record the homepage's JavaScript transfer size at M1A as a baseline. Explain significant increases.
- Optimize images and reserve their space. Dynamically import heavy components.
- No full-screen loader. Main content appears immediately.

---

## 15. Release QA

**Content**
- [ ] No unresolved placeholders or invented claims.
- [ ] Venture statuses, titles, dates and contributions confirmed.
- [ ] Client permission recorded and images checked for private data.
- [ ] HTML CV, PDF and case studies agree.

**Function**
- [ ] Every link works; CV opens and downloads on a real phone.
- [ ] Keyboard-only pass on every page.
- [ ] Touch pass on a real phone.
- [ ] Current Chrome, Firefox, Safari and mobile Safari/Chrome checked, or untested ones listed.

**Quality**
- [ ] Automated accessibility check plus manual focus, zoom and screen-reader spot checks.
- [ ] Reduced-motion pass.
- [ ] Performance results recorded.
- [ ] No console errors.

**Done means:** visitors quickly understand what Jobayer does; projects are easy to find; CV and contact links work; the site works on mobile and desktop by touch and keyboard; it stays useful without animation or WebGL; there are no fake claims or loading gates; performance has been tested; and it feels personal, professional and technically thoughtful.

---

## 16. Report format (end of every milestone)

1. **Built:** what now works.
2. **Files changed:** grouped, with one line each.
3. **Run it:** install, development, lint, build and production commands.
4. **Verified:** each check, how it was done and the result.
5. **Not verified:** what could not be tested and why.
6. **Decisions:** departures from this spec and the reasons.
7. **Content needed:** remaining placeholders.
8. **Next:** the next milestone. Do not start it.

Also keep a short `README.md` with run commands and instructions for editing content.

---

## 17. Owner inputs

These do not block M1A. Use placeholders.

- [ ] Email, LinkedIn, GitHub and other profile URLs
- [ ] CV PDF, with only the personal details intended to be public
- [ ] Employment titles, dates and education
- [ ] How you started learning to code
- [ ] Final 3–4 projects and, for each: the seven case study answers, role, teammates' work, stack, status, links and images
- [ ] Which projects are client work and what you may show
- [ ] Current status of each startup or venture
- [ ] Approval of capabilities, process copy and closing line
- [ ] Production domain
- [ ] Approval of colors, fonts and the ocean/mountain scene after seeing M1A

---

## 18. Inspiration

Borrow **qualities only**. Do not copy layouts, branding, assets or complete interactions. Visiting these is not required.

| Reference | Quality |
|---|---|
| https://rauno.me/ | Identity, experiments, small interactions |
| https://blog.maximeheckel.com/ | Creative engineering and writing |
| https://paco.me/ | Minimalism and typography |
| https://leerob.io/ | Developer identity and clear content |
| https://brittanychiang.com/ | Projects, experience, structure |
| https://bruno-simon.com/ | Portfolio as an experience (do not copy the driving game) |
| https://www.joshwcomeau.com/ | Playful, approachable engineering |
| https://antfu.me/ | Experiments and open source |
| https://teenage.engineering/ | Playful visual personality |
| https://linear.app/ | Polish and precise interaction |
| https://nothing.tech/ | Consistent visual language |
| https://www.are.na/ | Research and living collections |

**Motion and storytelling:** https://locomotive.ca/ · https://resn.co.nz/ · https://activetheory.net/ · https://studiofreight.com/ · https://instrument.com/

**Galleries:** https://www.awwwards.com/ · https://recent.design/ · https://www.siteinspire.com/ · https://hoverstat.es/ · https://landing.love/ · https://folios.gallery/ · https://threejs.org/examples/ · https://gsap.com/showcase/