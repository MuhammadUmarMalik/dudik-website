import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: "200 800",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A2644",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Tampa Bay & Remote Bookkeeping`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Personal, flat-rate bookkeeping for small businesses in Tampa Bay and remote nationwide. Monthly bookkeeping, catch-up and clean-up, payroll support, and 1099 preparation by Kim Dudik.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Clean, Clear & Tax-Ready Books`,
    description:
      "Kim Dudik handles your bookkeeping personally with flat monthly packages, no long contracts, and clear financial reports.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Clean, Clear & Tax-Ready Books`,
    description:
      "Personal, flat-rate bookkeeping for small businesses in Tampa Bay and remote nationwide.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="flex min-h-screen flex-col bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <ScrollProgressBar />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileStickyBar />
        </MotionProvider>
      </body>
    </html>
  );
}
