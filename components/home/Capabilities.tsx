import { capabilities } from "@/content/capabilities";
import { Tag } from "@/components/ui/Tag";

export function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="w-full py-24 px-5 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 max-w-[65ch]">
          <h2
            className="text-[clamp(1.875rem,1.4rem+2vw,3rem)] leading-[1.1] font-[600] font-serif tracking-tight text-ink mb-4"
            id="capabilities-heading"
          >
            Capabilities
          </h2>
          <p className="text-ink-muted leading-[1.6]">
            Grouped by outcome. No skill bars, no percentages — just what I can
            deliver.
          </p>
        </header>

        <dl className="space-y-10 lg:space-y-12 max-w-[1200px]">
          {capabilities.map((group) => (
            <div
              key={group.group}
              className="border-t border-rule pt-8 lg:pt-10 first:border-0 first:pt-0"
            >
              <dt className="text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-[1.2] font-[600] font-serif text-ink mb-4 flex items-center gap-3">
                {group.group}
                {group.needsOwnerReview && (
                  <span className="text-xs text-accent/70 font-mono ml-auto">
                    [needs owner review]
                  </span>
                )}
              </dt>
              <dd className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <Tag key={item} className="text-sm" variant="default">
                    {item}
                  </Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
