import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import PaperDefs from "@/components/PaperDefs";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Ahmed Messaad",
  description:
    "Medical imaging, computer vision, self-supervised learning and reinforcement learning projects by Ahmed Messaad.",
  openGraph: {
    title: "Ahmed Messaad",
    description:
      "PhD candidate in electronics researching self-supervised learning for medical images.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/dm-serif-display-latin-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/manrope-latin-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <PaperDefs />
        <SiteHeader />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
