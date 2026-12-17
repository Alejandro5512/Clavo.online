import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Sitemap für Suchmaschinen: https://www.clavo.online/sitemap.xml
 *
 * Listet die Startseite `/` und jede Infoseite unter src/app/info/<name>/page.tsx.
 * Neue Infoseiten kommen automatisch dazu. Ordner, die mit „_“ beginnen (z. B. `_vorlage`),
 * sind keine echten Seiten und werden übersprungen.
 * Die Liste wird beim Bauen (npm run build) erstellt.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const infoOrdner = path.join(process.cwd(), "src", "app", "info");

  const infoSeiten = readdirSync(infoOrdner, { withFileTypes: true })
    .filter((eintrag) => eintrag.isDirectory() && !eintrag.name.startsWith("_"))
    .filter((eintrag) => existsSync(path.join(infoOrdner, eintrag.name, "page.tsx")))
    .map((eintrag) => eintrag.name)
    .sort();

  return [
    { url: `${siteConfig.websiteUrl}/` },
    ...infoSeiten.map((name) => ({ url: `${siteConfig.websiteUrl}/info/${name}` })),
  ];
}
