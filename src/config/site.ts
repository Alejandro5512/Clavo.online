/**
 * Zentrale Einstellungen der Website.
 *
 * Diese Website ist eine eigene „Zone“ (Next.js Multi-Zones): Die App unter https://clavo.online
 * leitet nur die Startseite `/` und alles unter `/info/…` hierher weiter. Alle anderen Adressen
 * (Anmeldung, Beta, Impressum, Datenschutz …) gehören der App.
 */
export const APP_NAME = "Clavo";

export const siteConfig = {
  name: APP_NAME,
  /** Öffentliche Adresse, unter der Besucher die Website sehen (die App leitet hierher weiter). */
  url: "https://clavo.online",
  /** Adresse der Infoseiten seit 16.12.2026: www.clavo.online leitet /info/… und /clavo-website-static/… hierher weiter
      (Routing-Regel im Vercel-Projekt der Startseite). Für canonical und Vorschauen der Infoseiten. Links in die App nutzen weiter `url`. */
  websiteUrl: "https://www.clavo.online",
  /** Link zur Startseite. In einer Vercel-Vorschau bleibt man in der Vorschau, sonst immer die volle Adresse. Immer als <a>. */
  startseite: process.env.NEXT_PUBLIC_VORSCHAU ? "/" : "https://www.clavo.online/",
  /** Öffentliche Kontaktadresse */
  contactEmail: "info@clavo.online",
} as const;

/**
 * Eigener Ordner für alle Dateien dieser Website (Multi-Zones: `assetPrefix`).
 * Muss mit `assetPrefix` in next.config.ts und dem Ordner public/clavo-website-static/ übereinstimmen –
 * und mit der Weiterleitung in der App. Nicht ändern, ohne die App anzupassen.
 */
export const ASSET_PREFIX = "/clavo-website-static";

/** Kurzname, damit bestehende Bausteine unverändert bleiben */
export const appConfig = siteConfig;
