import type { Metadata, Viewport } from "next";

import { Providers } from "@/app/providers";
import { fontSans, fontMono } from "@/config/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Jobayer Uddin — Product-minded software engineer",
    template: "%s | Jobayer Uddin",
  },
  description:
    "Product-minded software engineer. I build useful software from early ideas to working products.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Jobayer Uddin — Product-minded software engineer",
    description:
      "I build useful software from early ideas to working products.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1F4F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1F2A" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${fontSans.variable} ${fontMono.variable}`} lang="en">
      <head />
      <body className="min-h-screen bg-bg text-ink antialiased">
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-bg focus:text-accent"
          href="#main-content"
        >
          Skip to main content
        </a>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <header>{/* SiteHeader will be rendered in pages */}</header>
            <main className="flex-grow" id="main-content">
              {children}
            </main>
            <footer>{/* SiteFooter will be rendered in pages */}</footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
