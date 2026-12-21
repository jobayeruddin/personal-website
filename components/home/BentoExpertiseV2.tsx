
import { LottieLight, LottieInteractions, lottieInView } from "lottie-react";
import { ScrollReveal } from "../ui/ScrollReveal";
import { capabilities } from "@/content/capabilities";

type Variant = "chips" | "list" | "grid";
type Tile = {
  group: string;
  span: string;
  variant?: Variant;
  tone?: "light" | "dark";
};

const layout: Tile[] = [
  { group: "Product development",          span: "",                                variant: "chips" },
  { group: "AI engineering & integration", span: "md:col-span-2",                   variant: "grid", tone: "dark" },
  { group: "Infrastructure & deployment",  span: "",                                variant: "chips" },
  { group: "Frontend engineering",         span: "lg:row-span-2",                   variant: "list" },
  { group: "LOTTIE",                       span: "md:col-span-2 lg:row-span-2" },
  { group: "Backend engineering",          span: "lg:row-span-2",                   variant: "list" },
  { group: "Mobile development",           span: "md:col-span-2",                   variant: "grid" },
  { group: "Automation & integrations",    span: "md:col-span-2",                   variant: "grid" },
];
// type Variant = "chips" | "list" | "grid";
const expertiseIcons = [
  <svg
    key="icon-0"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <rect
      height="32"
      rx="8"
      stroke="currentColor"
      strokeWidth="2"
      width="32"
      x="4"
      y="4"
    />
    <path
      d="M12 16h16M12 20h12M12 24h8"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
  </svg>,
  <svg
    key="icon-1"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <rect
      height="32"
      rx="4"
      stroke="currentColor"
      strokeWidth="2"
      width="28"
      x="6"
      y="4"
    />
    <path
      d="M8 10h24M8 16h20M8 22h16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <circle cx="20" cy="30" fill="currentColor" r="2" />
  </svg>,
  <svg
    key="icon-2"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <path
      d="M20 4C12.268 4 6 10.268 6 18c0 4.963 3.552 9.067 8.238 10.61.177.07.26.23.26.405v1.985c0 .22-.178.4-.4.4H11.9c-.222 0-.4-.18-.4-.4V29.015c0-.175.083-.335.26-.405C16.448 27.067 20 22.963 20 18c0-7.732 6.268-14 14-14S34 10.268 34 18c0 4.279-2.868 7.878-6.738 9.412.245.072.37.263.37.448v2.14c0 .22-.178.4-.4.4h-2.924c-.222 0-.4-.18-.4-.4v-1.842c0-.237-.12-.45-.303-.557C24.81 23.714 20 19.52 20 14c0-5.514 4.486-10 10-10s10 4.486 10 10c0 4.592-2.902 8.317-7.075 9.531-.02.008-.039.017-.058.026l-.001.001v2.167c0 .22-.178.4-.4.4h-2.923c-.222 0-.4-.18-.4-.4v-2.05c0-.183.094-.356.248-.448C26.732 26.14 28 22.542 28 18c0-7.732-6.268-14-14-14z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>,
  <svg
    key="icon-3"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <path
      d="M12 16l8-8 8 8M20 8v24M8 24h24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
    <circle
      cx="20"
      cy="20"
      r="10"
      stroke="currentColor"
      strokeDasharray="8 4"
      strokeWidth="1.5"
    />
  </svg>,
  <svg
    key="icon-4"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <path
      d="M8 20h24M20 8v24M12 12l16 16M28 12l-16 16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <circle cx="20" cy="20" r="10" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  <svg
    key="icon-5"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <path
      d="M8 28h24M8 20h24M8 12h24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <path
      d="M12 8l8 8 8-8"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
    <circle cx="20" cy="20" r="6" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  <svg
    key="icon-6"
    aria-hidden="true"
    className="expertise-icon text-ink"
    fill="none"
    viewBox="0 0 40 40"
  >
    <rect
      height="32"
      rx="6"
      stroke="currentColor"
      strokeWidth="2"
      width="32"
      x="4"
      y="4"
    />
    <path
      d="M12 12h16M12 20h16M12 28h16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <circle cx="27" cy="12" fill="currentColor" r="1.5" />
    <circle cx="27" cy="20" fill="currentColor" r="1.5" />
    <circle cx="27" cy="28" fill="currentColor" r="1.5" />
  </svg>,
];

function BentoCard({
  group,
  index,
  icon,
  variant,
}: {
  group: { group: string; items: string[] };
  index: number;
  icon: React.ReactNode;
  variant: Variant;
}) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[rgb(202,211,220)] bg-white p-6 transition-colors hover:border-accent/40">
      {/* top row: icon left, index right */}
      <div className="flex items-start justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 [&_svg]:h-6 [&_svg]:w-6">
          {icon}
        </div>
        <span className="font-mono text-xs text-ink/30">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* title */}
      <h3 className="mt-6 font-display text-xl font-semibold leading-tight text-ink">
        {group.group}
      </h3>

      {/* items pinned to the bottom */}
      <div className="mt-auto pt-6">
        {variant === "chips" && (
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item} className="rounded-full bg-ink/5 px-3 py-1 text-sm text-body">
                {item}
              </li>
            ))}
          </ul>
        )}

        {variant === "list" && (
          <ul className="divide-y divide-ink/10 text-sm text-body">
            {group.items.map((item) => (
              <li key={item} className="flex items-center justify-between py-2">
                {item}
                <span className="text-ink/30">→</span>
              </li>
            ))}
          </ul>
        )}

        {variant === "grid" && (
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-body">
            {group.items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function BentoExpertiseV2() {
  return (
    <section aria-labelledby="expertise-heading" className="w-full px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        {/* header unchanged */}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-flow-dense lg:grid-cols-4 lg:grid-flow-row lg:auto-rows-[minmax(190px,auto)]">
          {layout.map((tile, i) => {
            if (tile.group === "LOTTIE") {
              return (
                <ScrollReveal key="lottie" delay={i * 80} className={tile.span}>
                  <div className="relative h-full min-h-[260px] overflow-hidden rounded-[28px] border border-[rgb(202,211,220)] bg-linear-to-br from-accent/10 via-white to-accent/5">
                    <LottieLight
                      src="/lottie/rolling-cubes.json"
                      loop
                      autoplay
                      className="absolute inset-0 h-100! w-full"
                    />
                  </div>
                </ScrollReveal>
              );
            }

            const idx = capabilities.findIndex((c) => c.group === tile.group);
            const group = capabilities[idx];

            return (
              <ScrollReveal key={group.group} delay={i * 80} className={tile.span}>
                <BentoCard
                  group={group}
                  index={idx}
                  icon={expertiseIcons[idx]}
                  variant={tile.variant!}
                  // tone={tile.tone}
                />
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}