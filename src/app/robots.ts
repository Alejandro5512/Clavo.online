import type { MetadataRoute } from "next";

/**
 * Seit 17.12.2026 kommt www.clavo.online (Startseite und Infoseiten) aus diesem Projekt.
 * Suchmaschinen dürfen alles lesen. Die eigenen Vercel-Adressen (…vercel.app) bekommen
 * per Header „noindex“ (next.config.ts), damit es die Seiten nicht doppelt gibt.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" } };
}
