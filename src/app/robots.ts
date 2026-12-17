import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Seit 17.12.2026 kommt www.clavo.online (Startseite und Infoseiten) aus diesem Projekt.
 * Suchmaschinen dürfen alles lesen. Die eigenen Vercel-Adressen (…vercel.app) bekommen
 * per Header „noindex“ (next.config.ts), damit es die Seiten nicht doppelt gibt.
 * Die Sitemap (src/app/sitemap.ts) nennt alle öffentlichen Seiten.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.websiteUrl}/sitemap.xml`,
  };
}
