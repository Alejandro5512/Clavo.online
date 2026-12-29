# Clavo – Website: Regeln für Claude Code

Öffentliche Website von Clavo (Startseite `/` und Infoseiten `/info/…` unter https://clavo.online).
Eigenes Next.js-Projekt, getrennt von der App. Bedienung und Grundlagen: `README.md`.

## 1. Zusammenarbeit
- Antworten auf Deutsch, einfach erklärt. Die Betreiberin und Alex programmieren nicht.
- Eine Aufgabe pro Prompt. Bei größeren Aufgaben zuerst ein kurzer Plan, dann auf Okay warten.
- Nach jeder Änderung `npm run check` ausführen und ehrlich berichten: was lief, was schlug fehl, was wurde nicht ausgeführt.
- Keine erfundenen Testergebnisse. Pushen nur auf Ansage.

## 2. Sicherheit – Pflicht
Die Website läuft unter derselben Adresse wie die App. Code von hier läuft im Browser mit den Rechten der App
und könnte Anmeldungen von Nutzern auslesen. Deshalb:
- **Schreibrechte im Repo nur für zwei Personen (Alex und die Betreiberin), beide mit 2FA bei GitHub und Vercel.**
- **Keine fremden Skripte** (Analyse, Tracking, Chat, Werbung, Einbettungen von fremden Servern), keine Schriften
  oder Bilder von fremden Servern, **keine neuen Pakete** ohne Absprache mit der Betreiberin.
- Nie Cookies, `localStorage` oder `sessionStorage` der App lesen oder schreiben. Ausnahme: der eigene Merker des
  Intros (`clavo-intro-gesehen`).
- Nie Formulare bauen, die Daten sammeln oder an fremde Adressen senden. Eingaben von Besuchern gehören in die App.
- **Keine Schlüssel, Passwörter, Tokens, `.env`-Dateien, Supabase-Zugänge.** Die Website braucht keine. Das Repo ist öffentlich.
- **Keine echten Kundendaten, keine internen Notizen** (Arbeitslisten, Pläne, Preise in Planung, Namen von Testern).
- Die Sicherheits-Header in `next.config.ts` (u. a. `X-Frame-Options: DENY`) nicht entfernen.

## 3. Adressen (Multi-Zones)
- Der Website gehören **nur** `/`, `/info/…` und `/clavo-website-static/…` (Dateien). Alles andere gehört der App.
- **Seit 17.12.2026:** www.clavo.online (Startseite **und** Infoseiten) kommt komplett aus diesem Projekt (Vercel-Projekt `clavo-online`).
  Die Startseite `/` ist fertiges HTML in `public/clavo-website-static/startseite/` (3D-Nagel, Three.js/GSAP/Lenis als Dateien in `vendor/`),
  eingebunden per `rewrites()` in `next.config.ts`. `robots.txt` erlaubt alles und nennt die Sitemap; …vercel.app-Adressen bekommen `noindex`.
  `sitemap.xml` (`src/app/sitemap.ts`) listet `/` und jede Infoseite unter `src/app/info/` automatisch (Ordner mit `_` nicht).
  Canonical der Infoseiten: `siteConfig.websiteUrl` (https://www.clavo.online). Links zur Startseite immer mit voller Adresse `${siteConfig.websiteUrl}/` als `<a>`, nicht `<Link>` und nicht `/`.
- **Tabu** (nie hier anlegen): `/anmelden`, `/registrieren`, `/passwort-…`, `/auth/…`, `/einrichtung/…`,
  `/willkommen`, `/beta/…`, `/ausprobieren`, `/impressum`, `/datenschutz`, `/nutzungsbedingungen`, `/avv`,
  `/anfrage/…`, `/einbetten/…`, `/dashboard` und alle anderen App-Seiten, `/api/…`.
- Neue Seiten nur unter `src/app/info/<name>/page.tsx` (Vorlage: `src/app/info/_vorlage`). Die App braucht dafür keine Änderung.
- **Startseite kurz halten (29.12.2026):** Details gehören auf Unterseiten. Funktionen → `/info/funktionen` (Sprungmarken `#start #kunden #auftraege #geld`), Beispiele für wen → `/info/fuer-wen`, alle Fragen → `/info/fragen`; auf der Startseite stehen nur fünf davon.
- **Menü:** Punkte in `src/config/menue.ts` (Infoseiten) und doppelt in der Startseite (`index.html`, Computer- und Handy-Menü).
- **Anleitungen** („So fängst du an“): Liste in `src/config/menue.ts`, Rahmen in `src/components/website/nacht/anleitung.tsx`.
  Recht und Steuern nur mit offizieller Quelle und „Stand“; Inhalte regelmäßig neu prüfen (E-Rechnung: Übergangsfrist endet 31.12.2027).
- **Clavo Studio** (studio.clavo.online) ist eine eigene Website in einem eigenen Projekt. Hier nur die Unterseite `/info/clavo-studio`,
  die dorthin führt (verlinkt auf der Startseite und in den Fußzeilen). Beispielbilder dort immer als erfundene Entwürfe kennzeichnen.
- `assetPrefix` (`/clavo-website-static`, `src/config/site.ts`) nie ändern – die App leitet genau diesen Pfad weiter.
- Bilder und Videos nach `public/clavo-website-static/…`, ansprechen mit `ASSET_PREFIX`.
- Links in die App: nur aus `src/config/links.ts`, volle Adresse `https://clavo.online/…`, als `<a>` (nie `<Link>`).
  Innerhalb der Website (`/`, `/info/…`) ist `<Link>` erlaubt.
- Alte Einladungslinks (`#access_token=…`) gibt `src/components/website/einladung-weiter.ts` an die App weiter – nicht entfernen.

## 4. Textregeln
- **Ansprache:** Betriebe (die Leser der Website) immer mit **„du“** – wie in der App. „Sie“ nur in Texten an
  deren Kunden und in Rechtstexten (die liegen in der App).
- **Keine erfundenen Zahlen.** Jede Zahl braucht eine Quelle. Beispielzahlen nur, wenn sie klar als „Beispiel“ markiert sind.
- **Keine Garantien.** Nie „rechtssicher“, nie „steuerlich konform“, nie „Pflicht erfüllt“, nie „GoBD-konform“.
  Eine PDF-Rechnung ist keine E-Rechnung.
- **Keine Preise** auf der Website.
- **Keine erfundenen Kundenstimmen**, Bewertungen, Logos oder Nutzerzahlen.
- Nie „klein“ in Werbetexten (Zielgruppe seit 28.12.2026: alle, die ein eigenes Business starten, vor allem allein; Teams erst, wenn die App das kann).
- Clavo ist **kein Kassensystem** – nie Bargeld-Erfassung bewerben.
- Clavo sendet nie selbst etwas – Formulierungen wie „schickt automatisch“ vermeiden.
- **Gründung:** Clavo bereitet vor (Businessplan-Entwurf, Preis pro Stunde, Angaben für die Gewerbeanmeldung) – anmelden tut der Nutzer selbst.
  Nie versprechen, dass jede Idee sofort erlaubt ist. Kein Online-Shop, keine Hilfe bei der Ideensuche behaupten.
- Nur Funktionen zeigen, die es in der App wirklich gibt; Unfertiges als „Demnächst verfügbar“.
- Oberfläche komplett Deutsch.

## 5. Design
- Mobile zuerst: Seiten zuerst bei **375–390 px** Breite prüfen, Tippflächen mindestens **44 px**, nichts nur per Hover.
- **Infoseiten `/info/…`: Design „Nacht“** (seit 16.12.2026, passend zu www.clavo.online): fast schwarzer Grund,
  Elfenbein-Text, Messing als Akzent und Hauptknopf. Farben nur aus `src/app/globals.css` (Töne `--color-nacht-*`),
  Bausteine aus `src/components/website/nacht/nacht.tsx` (Kopf, Fuß, Eyebrow, Badge, Knöpfe), Beispiel: `src/app/info/handwerkersoftware`.
  - Messing als **Textfarbe nur** im Messing-Verlauf großer Überschriften (`.nacht-gold`) und in den Nummern der Eyebrows – nie im Fließtext.
  - Schriften: Geist (Text und Überschriften), JetBrains Mono (kleine Labels), Bricolage Grotesque (nur Logo) – über `next/font`, geladen nur in `src/app/info/layout.tsx`.
  - Am Handy keine Glas-Unschärfe (backdrop-filter), keine ans Scrollen gekoppelten Bewegungen.
- **Startseite `/`:** Design „Nacht“ mit 3D-Nagel, fertiges HTML/CSS/JS in `public/clavo-website-static/startseite/` (kein React).
  Änderungen direkt dort; Pfade sind relativ zum `<base href>` in `index.html`, Sprunglinks als `/#abschnitt`.
- Die Website sieht immer gleich aus (kein Hell/Dunkel-Umschalten nach Handy-Einstellung).
- Bewegung per CSS; ein kleines eigenes Skript (`nacht-bewegung.tsx`) darf nur Merker setzen (Einblenden, Kopfzeile).
  GSAP nur für den Messing-Faden und nur dynamisch geladen. Bei „Bewegung reduzieren“ alles aus.
- Kontrast WCAG AA.

## 6. Technik
Next.js 16.4 (App Router, Turbopack) · React 19 · TypeScript strict · Tailwind 4. Nur echte, kompatible Paketversionen.
Doku zu Next.js: `node_modules/next/dist/docs/` (Multi-Zones: `01-app/02-guides/multi-zones.md`).
