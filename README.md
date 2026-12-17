# Clavo – Website

Die öffentliche Website von Clavo (Startseite und Infoseiten unter https://clavo.online).
Ein eigenes, kleines Next.js-Projekt. Die App selbst (Anmeldung, Beta, Dashboard, Rechtstexte …) liegt **nicht** hier.

## ⚠️ Pflicht für alle, die hier schreiben dürfen

Die Website läuft unter derselben Adresse wie die App (clavo.online). Code aus diesem Repo läuft deshalb
im Browser **mit denselben Rechten wie die App** – er könnte die Anmeldung eingeloggter Nutzer auslesen.
Darum gilt ohne Ausnahme:

1. **Schreibrechte im Repo haben nur zwei Personen** (Alex und die Betreiberin von Clavo). Keine weiteren
   Mitwirkenden, keine Apps oder Bots mit Schreibrecht, keine Pull Requests von Fremden übernehmen, ohne jede
   Zeile zu lesen.
2. **Beide haben die Zwei-Faktor-Anmeldung (2FA) eingeschaltet – bei GitHub und bei Vercel.**
3. **Keine fremden Skripte** (Analyse, Chat-Widgets, Tracking, Schriften oder Bilder von fremden Servern) und
   **keine neuen Pakete** ohne Absprache mit der Betreiberin.
4. **Keine Schlüssel, Passwörter, Tokens oder `.env`-Dateien.** Die Website braucht keine. Dieses Repo ist öffentlich.

## Lokal starten

Voraussetzung: Node.js 20.9 oder neuer.

```
npm install
npm run dev
```

Dann im Browser: http://localhost:3100 (Startseite) bzw. http://localhost:3100/info/… (Infoseiten).

Vor jedem Hochladen prüfen:

```
npm run check
```

(Typprüfung, Lint und Build – muss ohne Fehler durchlaufen.)

## Veröffentlichen

Die Website liegt auf dem Vercel-Konto von Alex und ist dort mit diesem GitHub-Repo verbunden.

- Push auf `main` → Vercel baut und veröffentlicht automatisch.
- Wer einen Stand erst ansehen will: eigenen Zweig pushen → Vercel zeigt eine Vorschau-Adresse.
- Zurück zu einer älteren Version: in Vercel unter „Deployments“ die alte Version „Promote to Production“.

Die App unter clavo.online leitet `/`, `/info/…` und `/clavo-website-static/…` an die Vercel-Adresse dieser
Website weiter. Diese Adresse ist in der App an **einer** Stelle eingetragen (`WEBSITE_URL`). Ändert sich die
Vercel-Adresse, muss die Betreiberin sie dort anpassen.

## Welche Adressen gehören der Website?

| Adresse | Gehört | Datei |
|---|---|---|
| `/` | Website | `src/app/page.tsx` |
| `/info/…` | Website | `src/app/info/<name>/page.tsx` |
| `/clavo-website-static/…` | Website (Dateien) | automatisch + `public/clavo-website-static/` |
| **alles andere** | **App** | – nicht hier – |

### Tabu – diese Adressen gehören der App, nie hier anlegen

`/anmelden`, `/registrieren`, `/passwort-…`, `/auth/…`, `/einrichtung/…`, `/willkommen`, `/beta/…`,
`/ausprobieren`, `/impressum`, `/datenschutz`, `/nutzungsbedingungen`, `/avv`, `/anfrage/…`, `/einbetten/…`,
`/dashboard` und alle weiteren App-Seiten, `/api/…`.
`/robots.txt` und `/sitemap.xml` kommen aus diesem Projekt (`src/app/robots.ts`, `src/app/sitemap.ts`).
Eine Seite außerhalb von `/` und `/info/…` wäre unter clavo.online sowieso nicht sichtbar.

## Neue Unterseite anlegen

1. Ordner `src/app/info/_vorlage` kopieren und umbenennen, z. B. `src/app/info/fuer-friseure`
   → Adresse `https://clavo.online/info/fuer-friseure`.
   Nur Kleinbuchstaben, Zahlen, Bindestriche; keine Umlaute (ä → ae).
2. In `page.tsx` Titel, Beschreibung und Text ersetzen.
3. `npm run dev` → ansehen, auch schmal (Handy, 390 px breit).
4. `npm run check` → pushen.

Die App muss dafür **nicht** geändert werden.

## Links in die App

Links auf App-Seiten (Ausprobieren, Beta, Anmelden, Impressum, Datenschutz …) stehen gesammelt in
`src/config/links.ts` – immer mit voller Adresse `https://clavo.online/…` und als normales `<a>`, nie als
`<Link>` von Next.js. Innerhalb der Website (`/` und `/info/…`) darf `<Link>` benutzt werden.

## Dateien (Bilder, Videos)

Alle Dateien gehören nach `public/clavo-website-static/…` und werden mit `ASSET_PREFIX` aus
`src/config/site.ts` angesprochen, z. B. `` `${ASSET_PREFIX}/brand/intro/clavo-intro-mobile.mp4` ``.
Dateien direkt in `public/` wären unter clavo.online nicht erreichbar.

## Textregeln (kurz – ausführlich in CLAUDE.md)

- Betriebe immer mit **„du“** ansprechen.
- **Keine erfundenen Zahlen**, jede Zahl mit Quelle.
- **Keine Garantien**, nie „rechtssicher“, nie „steuerlich konform“, nie „Pflicht erfüllt“.
- **Keine Preise** auf der Website.
- **Keine erfundenen Kundenstimmen** oder Bewertungen.
- Nicht Fertiges nur als „Demnächst verfügbar“.
