"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { siteConfig } from "@/content/site";
import { MobileNav } from "@/components/layout/MobileNav";
import { LinkActionButton } from "@/components/ui/ActionButton";

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[rgb(202,211,220)] bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-4">
          <Link
            aria-label="Jobayer Uddin - Home"
            className="text-xl font-display font-semibold text-ink hover:text-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2"
            href="/"
          >
            Jobayer
          </Link>

          <ul className="hidden lg:flex gap-[48px]" role="menubar">
            {siteConfig.navItems.map((item) => (
              <li key={item.href} role="none">
                <Link
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={clsx(
                    "px-3 py-2 text-sm font-medium transition-colors duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                    pathname === item.href
                      ? "text-accent"
                      : "text-ink-muted hover:text-ink",
                  )}
                  href={item.href}
                  role="menuitem"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <LinkActionButton
            withStars
            className="min-w-0"
            href="/contact"
            size="large"
            variant="primary"
          >
            Get in touch
          </LinkActionButton>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <button
            aria-controls="mobile-nav"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="p-2 text-ink hover:text-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  d="M6 18L18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              ) : (
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}
