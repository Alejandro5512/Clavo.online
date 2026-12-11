import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} - die App für Dienstleister und Handwerk` },
  description:
    "Von der Anfrage bis zur Zahlung - alles an einem Ort. Einfach am Handy bedienbar und mit persönlichem Support.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

/** Öffentliche Startseite (https://clavo.online/) */
export default function Home() {
  return <LandingPage />;
}
