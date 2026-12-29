import { siteConfig } from "@/config/site";

/**
 * Links auf Seiten der App. Sie liegen NICHT in dieser Website, sondern in der App unter clavo.online.
 * Deshalb immer volle Adressen und ein normales <a>, nie <Link> von Next.js.
 */
const APP = siteConfig.url;

export const AUSPROBIEREN_LINK = `${APP}/ausprobieren`;
export const BETA_LINK = `${APP}/beta`;
export const ANMELDEN_LINK = `${APP}/anmelden`;
export const IMPRESSUM_LINK = `${APP}/impressum`;
export const DATENSCHUTZ_LINK = `${APP}/datenschutz`;
export const NUTZUNGSBEDINGUNGEN_LINK = `${APP}/nutzungsbedingungen`;
export const AVV_LINK = `${APP}/avv`;

/** Beta-Platz per E-Mail anfragen */
export const BETA_MAIL_LINK = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`Beta-Platz für ${siteConfig.name}`)}`;

/** Clavo Studio (eigene Website, eigenes Projekt): individuell gestaltete Websites. Immer als <a>. */
const STUDIO = "https://studio.clavo.online";
export const STUDIO_LINK = `${STUDIO}/`;
export const STUDIO_KONTAKT_LINK = `${STUDIO}/kontakt`;
export const STUDIO_CHECK_LINK = `${STUDIO}/website-check`;
export const STUDIO_BEISPIELE_LINK = `${STUDIO}/referenzen`;
