import type { MetadataRoute } from "next";

/**
 * Gilt nur für die eigene Vercel-Adresse dieser Website (z. B. clavo-website.vercel.app).
 * Dort soll nichts in Suchmaschinen landen – sonst gäbe es die Seiten doppelt.
 * Unter https://clavo.online liefert die App ihre eigene robots.txt aus.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
