"use client";

import { BlueprintPlaceholder } from "./placeholders/BlueprintPlaceholder";
import { GradientPlaceholder } from "./placeholders/GradientPlaceholder";
import { SkeletonPlaceholder } from "./placeholders/SkeletonPlaceholder";
import { TerminalPlaceholder } from "./placeholders/TerminalPlaceholder";
import { CaptionsPlaceholder } from "./placeholders/CaptionsPlaceholder";
import { HoverGridPlaceholder } from "./placeholders/HoverGridPlaceholder";
import { RecommendedPlaceholder } from "./placeholders/RecommendedPlaceholder";

export function PlaceholderLab() {
  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 text-center">
          <h2 className="font-display font-semibold leading-[1.1] tracking-tight text-ink text-[clamp(1.875rem,1.4rem+2vw,3rem)]">
            Placeholder Idea Lab
          </h2>
          <p className="text-ink-muted mt-3 max-w-[60ch] mx-auto">
            Each card below demonstrates a different placeholder idea from the guide.
            Comment/uncomment to test individually. All use the same `.thumb` box (16:10 aspect).
          </p>
        </header>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* 1. Blueprint */}
          <BlueprintPlaceholder label="Blueprint idea" index={1} />

          {/* 2. Gradient */}
          <GradientPlaceholder label="Gradient idea" index={2} />

          {/* 3. Skeleton */}
          <SkeletonPlaceholder label="Skeleton idea" index={3} />

          {/* 4. Terminal */}
          <TerminalPlaceholder label="Terminal idea" index={4} />

          {/* 5. Captions */}
          <CaptionsPlaceholder label="Captions idea" index={5} />

          {/* 6. Hover Grid */}
          <HoverGridPlaceholder label="Hover Grid idea" index={6} />

          {/* 7. Recommended Combo */}
          <RecommendedPlaceholder label="Recommended idea" index={7} />

          {/* 8. Recommended with different index */}
          <RecommendedPlaceholder label="Recommended idea 2" index={8} />

          {/* 9. Blueprint with different index */}
          <BlueprintPlaceholder label="Blueprint idea 2" index={9} />

          {/* 10. Gradient with different index */}
          <GradientPlaceholder label="Gradient idea 2" index={10} />

          {/* 11. Terminal with different index */}
          <TerminalPlaceholder label="Terminal idea 2" index={11} />

          {/* 12. Skeleton with different index */}
          <SkeletonPlaceholder label="Skeleton idea 2" index={12} />
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-muted-bg border border-muted-border rounded-[12px] p-6">
            <h3 className="font-display font-semibold text-ink mb-4">How to test</h3>
            <ol className="space-y-2 text-sm text-ink-muted font-mono">
              <li>Open <code>components/ui/PlaceholderLab.tsx</code></li>
              <li>Comment out all cards except one</li>
              <li>Save — page hot reloads</li>
              <li>Hover/focus cards to see micro-animations</li>
              <li>Test with <em>prefers-reduced-motion</em> in DevTools</li>
            </ol>
          </div>
          <div className="bg-muted-bg border border-muted-border rounded-[12px] p-6">
            <h3 className="font-display font-semibold text-ink mb-4">Design tokens</h3>
            <ul className="space-y-2 text-sm text-ink-muted font-mono">
              <li>Aspect: <code>16/10</code> (via <code>.thumb</code>)</li>
              <li>Radius: <code>12px</code></li>
              <li>Anims: <code>transform</code> / <code>opacity</code> only</li>
              <li>Reduced: static</li>
              <li>Hue: deterministic from label + index</li>
            </ul>
          </div>
          <div className="bg-muted-bg border border-muted-border rounded-[12px] p-6">
            <h3 className="font-display font-semibold text-ink mb-4">Integration</h3>
            <p className="text-sm text-ink-muted font-mono">
              <code>&lt;Placeholder label="…" variant="blueprint" /&gt;</code>
            </p>
            <p className="text-sm text-ink-muted font-mono mt-2">
              Variants: text | blueprint | gradient | skeleton | terminal | captions | hover-grid | recommended | lottie
            </p>
          </div>
          <div className="bg-muted-bg border border-muted-border rounded-[12px] p-6">
            <h3 className="font-display font-semibold text-ink mb-4">Real images</h3>
            <p className="text-sm text-ink-muted font-mono">
              Pass <code>src="/path.jpg"</code> to any variant — placeholder disappears, real image fills the same box.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

PlaceholderLab.displayName = "PlaceholderLab";