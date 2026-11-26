"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      menuRef.current?.focus();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
        if (e.key === "Tab") {
          const focusableElements =
            menuRef.current?.querySelectorAll<HTMLElement>(
              'a[href], button, [tabindex]:not([tabindex="-1"])',
            );

          if (focusableElements && focusableElements.length > 0) {
            const first = focusableElements[0];
            const last = focusableElements[focusableElements.length - 1];

            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
        previousActiveElement.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      aria-label="Navigation menu"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-bg flex flex-col items-center justify-center gap-8 p-8"
      role="dialog"
      tabIndex={-1}
    >
      <nav className="flex flex-col items-center gap-6">
        {siteConfig.navItems.map((item) => (
          <Link
            key={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className={clsx(
              "text-2xl font-medium transition-colors duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)] touch-target py-2",
              pathname === item.href
                ? "text-accent"
                : "text-ink hover:text-accent",
            )}
            href={item.href}
            onClick={onClose}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="flex flex-col items-center gap-4 text-sm text-ink-muted">
        <a
          className="hover:text-accent transition-colors"
          href={siteConfig.email}
          onClick={onClose}
        >
          {siteConfig.email}
        </a>
        <div className="flex gap-4">
          {siteConfig.links.github && (
            <a
              className="hover:text-accent transition-colors"
              href={siteConfig.links.github}
              rel="noopener noreferrer"
              target="_blank"
              onClick={onClose}
            >
              GitHub
            </a>
          )}
          {siteConfig.links.linkedin && (
            <a
              className="hover:text-accent transition-colors"
              href={siteConfig.links.linkedin}
              rel="noopener noreferrer"
              target="_blank"
              onClick={onClose}
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
      <Button variant="secondary" onClick={onClose}>
        Close menu
      </Button>
    </div>
  );
}
