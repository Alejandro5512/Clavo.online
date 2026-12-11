import { siteConfig } from "@/config/site";

/**
 * Ältere Einladungs- und Passwort-Links landen mit einem Anhang wie „#access_token=…“ oder
 * „#error=…“ auf der Startseite. Diese Anhänge gehören der App. Das Skript läuft vor dem ersten
 * Zeichnen und gibt die Adresse unverändert an https://clavo.online/beta weiter – dort macht die
 * App daraus eine Anmeldung. Die Website selbst liest, speichert und sendet davon nichts.
 */
const ZIEL = `${siteConfig.url}/beta`;

export const EINLADUNG_WEITER_SCRIPT = `(function(){try{var h=location.hash;if(h&&/[#&](access_token|refresh_token|error|error_code)=/.test(h)){location.replace(${JSON.stringify(ZIEL)}+h)}}catch(e){}})();`;
