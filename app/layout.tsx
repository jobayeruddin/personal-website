import type { Metadata, Viewport } from "next";
import fs from "node:fs";
import path from "node:path";

import { Providers } from "@/app/providers";
import { fontDisplay, fontBody, fontFunky } from "@/config/fonts";
import "@/styles/globals.css";
import { LottieFilesProvider } from "@/components/visuals/LottieFilesProvider";

function getLottieFiles(): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "lottie");
    return fs
      .readdirSync(dir)
      .filter((f: string) => f.endsWith(".json"))
      .sort()
      .map((f: string) => `/lottie/${f}`);
  } catch {
    return [];
  }
}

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
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1F2A" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lottieFiles = getLottieFiles();

  return (
    <html className={`${fontDisplay.variable} ${fontBody.variable} ${fontFunky.variable}`} lang="en">
      <head />
      <body className="min-h-screen bg-bg text-ink antialiased">
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-bg focus:text-accent"
          href="#main-content"
        >
          Skip to main content
        </a>
        <Providers>
          <LottieFilesProvider files={lottieFiles}>
            <div className="flex flex-col min-h-screen">
              <header>{/* SiteHeader will be rendered in pages */}</header>
              <main className="grow" id="main-content">
                {children}
              </main>
              <footer>{/* SiteFooter will be rendered in pages */}</footer>
            </div>
          </LottieFilesProvider>
        </Providers>
      </body>
    </html>
  );
}
