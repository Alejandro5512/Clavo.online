import type { NextConfig } from "next";
import { ASSET_PREFIX } from "./src/config/site";

/**
 * Website von Clavo als eigene „Zone“ (offizieller Next.js-Weg „Multi-Zones“).
 *
 * Die App unter https://clavo.online leitet nur diese Adressen hierher weiter:
 *   /                      → Startseite
 *   /info und /info/…      → weitere Website-Seiten
 *   /clavo-website-static/… → Dateien dieser Website (JavaScript, CSS, Schriften, Videos)
 * Alles andere gehört der App. Deshalb liegen ALLE Dateien unter `assetPrefix` –
 * so beißen sie sich nie mit den Dateien der App.
 */

/** Sicherheits-Header – wie in der App. Einbetten in fremde Seiten ist verboten. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  assetPrefix: ASSET_PREFIX,
  poweredByHeader: false,
  // „1“ nur in Vercel-Vorschauen: Links zur Startseite bleiben dann in der Vorschau (siehe siteConfig.startseite)
  env: { NEXT_PUBLIC_VORSCHAU: process.env.VERCEL_ENV === "preview" ? "1" : "" },
  // Nur für den Testserver (npm run dev): Handy im selben WLAN darf die Seite samt JavaScript laden.
  // Wirkt nicht auf die veröffentlichte Website.
  allowedDevOrigins: ["192.168.178.149"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Die eigenen Vercel-Adressen (…vercel.app) sollen nicht in Suchmaschinen landen – nur www.clavo.online.
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  /** Häufiger Tippfehler (ein „s“ zu wenig) → richtige Adresse */
  async redirects() {
    return [{ source: "/info/angebotsoftware", destination: "/info/angebotssoftware", permanent: true }];
  },
  /**
   * Startseite `/` (seit 17.12.2026): fertige Seite aus public/clavo-website-static/startseite/
   * (eigenes HTML mit 3D-Nagel, kein React). Die Adresse im Browser bleibt `/`.
   */
  async rewrites() {
    return [{ source: "/", destination: `${ASSET_PREFIX}/startseite/index.html` }];
  },
};

export default nextConfig;
