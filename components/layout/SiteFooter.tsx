import Link from "next/link";

import { siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-bg" role="contentinfo">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-16 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div>
            <p className="font-semibold text-ink mb-4">Jobayer Uddin</p>
            <p className="text-ink-muted text-sm leading-relaxed max-w-xs">
              Product-minded software engineer. I build useful software from
              early ideas to working products.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-medium text-ink mb-4">Navigate</h3>
            <ul className="space-y-2 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    className="text-ink-muted hover:text-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] inline-block py-1"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-medium text-ink mb-4">Connect</h3>
            <address className="not-italic space-y-2 text-sm">
              <a
                className="block text-ink-muted hover:text-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] inline-block py-1"
                href={siteConfig.email}
              >
                {siteConfig.email}
              </a>
              {siteConfig.links.github && (
                <a
                  className="block text-ink-muted hover:text-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] inline-block py-1"
                  href={siteConfig.links.github}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  GitHub
                </a>
              )}
              {siteConfig.links.linkedin && (
                <a
                  className="block text-ink-muted hover:text-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] inline-block py-1"
                  href={siteConfig.links.linkedin}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              )}
              <Link
                className="block text-ink-muted hover:text-accent transition-colors duration-220 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-[4px] inline-block py-1"
                href="/cv"
              >
                View CV
              </Link>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-rule flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ink-muted text-sm">
            &copy; {new Date().getFullYear()} Jobayer Uddin. All rights
            reserved.
          </p>
          <p className="text-ink-muted text-sm">
            Built with Next.js and CSS variables.
          </p>
        </div>
      </div>
    </footer>
  );
}
