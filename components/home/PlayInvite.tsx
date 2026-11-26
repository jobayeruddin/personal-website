import Link from "next/link";

export function PlayInvite() {
  return (
    <section
      aria-labelledby="play-heading"
      className="w-full py-24 px-5 sm:px-8 lg:px-16 text-center"
    >
      <div className="mx-auto max-w-[65ch]">
        <h2
          className="text-[clamp(1.875rem,1.4rem+2vw,3rem)] leading-[1.1] font-[600] font-serif tracking-tight text-ink mb-4"
          id="play-heading"
        >
          Take a short break. Play something.
        </h2>
        <p className="text-ink-muted leading-[1.6] mb-8 max-w-[65ch] mx-auto">
          The game is coming soon. For now, explore the work.
        </p>
        <Link
          className="inline-flex items-center gap-2 bg-accent text-on-accent hover:opacity-90 active:opacity-70 px-6 py-3 rounded-[4px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors duration-220"
          href="/work"
        >
          Explore my work
        </Link>
      </div>
    </section>
  );
}
