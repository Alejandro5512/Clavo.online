import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

// Die Schriften werden beim Bauen heruntergeladen und von der eigenen Adresse
// ausgeliefert – Besucher laden nichts von Google-Servern.
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  // Links in Suchmaschinen und Vorschauen zeigen immer auf clavo.online, nie auf die Vercel-Adresse
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
};

export const viewport: Viewport = {
  themeColor: "#15171c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: das Intro-Skript setzt vor dem ersten Zeichnen <html data-intro>
    <html data-scroll-behavior="smooth" lang="de" className={`${figtree.variable} ${bricolage.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
