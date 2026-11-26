"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { siteConfig } from "@/content/site";
import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-rule bg-bg/90 backdrop-blur-sm">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:px-16"
      >
        <div className="flex items-center gap-4">
          <Link
            aria-label="Jobayer Uddin - Home"
            className="text-xl font-semibold text-ink hover:text-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] px-2"
            href="/"
          >
            Jobayer
          </Link>

          <ul className="hidden lg:flex gap-1" role="menubar">
            {siteConfig.navItems.map((item) => (
              <li key={item.href} role="none">
                <Link
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={clsx(
                    "px-3 py-2 text-sm font-medium rounded-[4px] transition-colors duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
                    pathname === item.href
                      ? "text-accent bg-rule/30"
                      : "text-ink-muted hover:text-ink hover:bg-rule/20",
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
          <Link
            className="touch-target px-4 py-2 text-sm font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px]"
            href="/cv"
          >
            View CV
          </Link>
          <Link
            className="touch-target px-4 py-2 text-sm font-medium bg-accent text-on-accent hover:opacity-90 active:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px]"
            href="/contact"
          >
            Contact
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <Button
            aria-controls="mobile-nav"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="p-2"
            variant="text"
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
          </Button>
        </div>
      </nav>

      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}
