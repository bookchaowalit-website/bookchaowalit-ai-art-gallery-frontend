import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Art Gallery — Transmission 302 | Bookchaowalit",
  description: "A local visual archive for browsing, revealing, and favoriting generated art studies.",
  keywords: ["ai-art-gallery", "demo"],
  authors: [{ name: "Bookchaowalit", url: "https://bookchaowalit.com" }],
  creator: "Bookchaowalit",
  metadataBase: new URL("https://bookchaowalit.com"),
  openGraph: {
    type: "website",
    title: "AI Art Gallery — Transmission 302 | Bookchaowalit",
    description: "A local visual archive for browsing, revealing, and favoriting generated art studies.",
    siteName: "Bookchaowalit",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {/* THESIS: the artwork leads a teletext transmission, refusing a generic gallery grid. OWN-WORLD: fixed broadcast black, cyan signal, yellow headlines, red reveal, numbered pages, and mono broadcast labels. STORY: scan the art, filter the signal, reveal a prompt, and favorite a study. FIRST VIEWPORT: masthead, selected art screen, page metadata, and direct controls share the first transmission frame. FORM: preserved teletext world, candidate 7 of 7, seed 52159fd7. FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance */}
        <Analytics />
        <SpeedInsights />
        {children}
      </body>
    </html>
  );
}
