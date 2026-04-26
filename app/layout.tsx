import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { StickyMobileCta } from "@/components/shared/sticky-mobile-cta";
import { siteConfig } from "@/services/site-config";
import { SmoothScroll } from "@/components/animation/smooth-scroll";

const monaSans = localFont({
  src: "./fonts/MonaSansVF.woff2",
  variable: "--font-ui",
  display: "swap",
  weight: "200 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: siteConfig.schoolName,
    template: `%s | ${siteConfig.schoolName}`,
  },
  description:
    "A trusted CBSE-focused school experience from nursery to class 12 with strong academics, modern facilities, and a clear admissions journey.",
  keywords: [
    siteConfig.schoolName,
    "CBSE school",
    "school admissions",
    "nursery to 12th",
    "public school",
  ],
  applicationName: siteConfig.schoolName,
  openGraph: {
    title: siteConfig.schoolName,
    description:
      "Premium, parent-friendly school website for admissions, academics, and contact.",
    url: siteConfig.baseUrl,
    siteName: siteConfig.schoolName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.schoolName,
    description:
      "Admissions, academics, facilities, and school updates in one fast, mobile-first experience.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${monaSans.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-[var(--canvas)] font-sans text-[var(--ink)] antialiased">
        <SmoothScroll>
          <div className="page-grid">
            <SiteHeader />
            <main id="content" className="pb-24 md:pb-0">
              {children}
            </main>
            <SiteFooter />
            <StickyMobileCta />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
