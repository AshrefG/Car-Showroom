import type { Metadata, Viewport } from "next";
import { archivo, plexMono } from "@/lib/fonts";
import { AppProviders } from "@/providers/app-providers";
import { SITE, IS_PRODUCTION_DEPLOY } from "@/constants/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.shortName}: A Cinematic Showroom`,
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  keywords: [
    "BMW",
    "BMW Tunisia",
    "test drive",
    "BMW showroom",
    "BMW Tunis",
    "configurateur BMW",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.shortName}: A Cinematic Showroom`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.shortName}: A Cinematic Showroom`,
    description: SITE.description,
  },
  // Staging (dev branch) and local builds must never be indexed;
  // see docs/deployment.md and src/app/robots.ts.
  robots: IS_PRODUCTION_DEPLOY
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
      }
    : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#050708",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body className="min-h-[100dvh] antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
