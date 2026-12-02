import Link from "next/link";

import { products } from "@/content/products";

export function ProductsSection() {
  return (
    <section
      aria-labelledby="products-heading"
      className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-muted-bg border-y border-muted-border"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 text-center max-w-[65ch] mx-auto">
          <h2
            className="font-display font-semibold leading-[1.1] tracking-tight text-ink text-[clamp(1.875rem,1.4rem+2vw,3rem)] mb-4"
            id="products-heading"
          >
            Products
          </h2>
          <p className="text-ink-muted leading-[1.6] text-lg">
            Side projects and experiments I&apos;m building in public.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-[900px] mx-auto">
          {products.map((product) => (
            <article
              key={product.name}
              className="bg-bg border border-rule rounded-[12px] p-6 lg:p-8 text-left"
            >
              <h3 className="font-display font-semibold text-ink mb-2 text-xl">
                {product.name}
              </h3>
              <p className="text-ink-muted leading-[1.6] mb-4">
                {product.description}
              </p>
              {product.href ? (
                <Link
                  className="inline-flex items-center gap-2 text-accent hover:underline font-medium text-sm"
                  href={product.href}
                >
                  {product.status === "live" ? "View live" : "Coming soon"}
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M9 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </Link>
              ) : (
                <span className="inline-flex items-center gap-2 text-ink-muted font-medium text-sm">
                  {product.status === "live" ? "View live" : "Coming soon"}
                  <svg
                    aria-hidden="true"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M9 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </span>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2 py-1"
            href="/products"
          >
            View all products
            <svg
              aria-hidden="true"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M9 5l7 7-7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
