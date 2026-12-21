import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";

// The const names become the CSS font-family names. Not "sans"/"serif": on Linux those are system font aliases,
// so Chrome would draw text in the wide DejaVu fonts while these load, and the page would shift when they arrive.
const dmSans = localFont({
  src: "../fonts/dm-sans-latin-opsz-normal.woff2",
  weight: "400 600", // subset by scripts/subset-fonts.sh; qa/run.mjs fails if a page uses a character outside it
  variable: "--font-sans",
  display: "swap",
  // Size-matched fallbacks are declared in globals.css (they also find Liberation Sans / Arimo on Linux);
  // next/font's own only looks for Arial and, coming later in the CSS, would replace them.
  adjustFontFallback: false,
  fallback: ["sans Fallback", "Helvetica", "Arial", "sans-serif"],
});
const instrumentSerif = localFont({
  src: [{ path: "../fonts/instrument-serif-latin-400-italic.woff2", style: "italic" }],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Instrument Fallback", "Georgia", "serif"], // next/font writes these unquoted: a name starting with "serif" would void the whole list
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, title: site.title, description: site.description, images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.png"] },
  robots: { index: true, follow: true },
  other: { "color-scheme": "light" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <body>
        <noscript><style>{`[data-loader]{display:none!important}[data-reveal] [data-w],[data-fade],[data-float]{opacity:1!important;transform:none!important}`}</style></noscript>
        {children}
        <script src="/focus.js" defer />
      </body>
    </html>
  );
}
