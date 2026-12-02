import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { products } from "@/content/products";

export default function ProductsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          aria-labelledby="products-heading"
          className="w-full py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-[1200px]">
            <header className="mb-12 max-w-[65ch]">
              <h1
                className="font-display font-semibold leading-[1.02] tracking-tight text-ink text-[clamp(2.5rem,1.5rem+4.5vw,5.5rem)] mb-4"
                id="products-heading"
              >
                Products
              </h1>
              <p className="text-ink-muted leading-[1.6] text-lg">
                Side projects and experiments I&apos;m building in public.
              </p>
            </header>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-[900px]">
              {products.map((product) => (
                <article
                  key={product.name}
                  className="bg-bg border border-rule rounded-[12px] p-6 lg:p-8 text-left"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <h2 className="font-display font-semibold text-ink text-xl">
                      {product.name}
                    </h2>
                    <span
                      className={`ml-auto px-2 py-0.5 text-xs font-medium rounded-[4px] ${
                        product.status === "live"
                          ? "bg-green-100 text-green-800"
                          : product.status === "beta"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-muted-bg text-ink-muted"
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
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
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
