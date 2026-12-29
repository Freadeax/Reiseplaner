# Projektstand · 29.12.2026

## Korrektur: Beträge mit Tausenderpunkt (Claude, 29.12. nachts)

- Zahlungen der Unterkunft, feste Stornogebühren und feste Raten im Zahlungsplan lasen „1.250“ und „1.250,00“ als 1,25 € (seit 16.11.). Solche Eingaben werden jetzt mit Hinweis abgelehnt und nicht gespeichert, auch im Prozentfeld.
- Früher falsch gespeicherte Beträge werden nicht geändert: Die ursprüngliche Eingabe ist nicht erhalten. Erkennbar sind sie an auffällig kleinen Beträgen (ein Tausendstel, z. B. 1 € statt 1.250 €) in „Zahlungen“, „Stornobedingungen“ oder „Zahlungsplan“.

Test: `tests/format5-more.cjs`.

## Überarbeitung mit PAIEF, zweite Runde (Claude, 29.12. abends)

- **Unterkunft am Handy:** gewählte Unterkunft zuerst, Alternativen, Filter, Arten und Sicherung in Ebenen; 4,4 statt 11 Bildschirmhöhen (390 × 844, Beispielreise). Nicht mehr auffindbare Inserate stehen zuletzt.
- **Ortsfilter der Angebote:** „Oberjoch / Bad Hindelang“ trifft auch ein Angebot in „Oberjoch“; vorher galt es als unpassend.
- **Oberflächenprüfung `audit:ui`:** parallel, alle Ansichten mit aufgeklappten Ebenen, in „Tests & Pages“ (meldet, blockiert noch nicht). Gefunden und behoben: Textfelder unter 44 px, unbeschrifteter Reisename.
- **Klicktest:** 47 Teile parallel (`TEILE=1` nacheinander, `NUR=…` einzelne Teile).

Tests (29.12., Cloud-Container): `npm test`, `build`, `check:artifact`, ganzer Klicktest und `audit:ui` (0 Befunde) grün; Gegenproben mit absichtlichen Fehlern schlagen an. Nicht getestet: iPhone, Safari.

## Überarbeitung mit PAIEF, erste Runde (Claude, 29.12.)

Auftrag Philipp 29.12.: ganzes Projekt mit PAIEF überarbeiten und in die Tiefe bringen. Plan für alle Bereiche: `docs/PAIEF_ROADMAP.md`, Einzelheiten je Punkt: `docs/PAIEF_ROADMAP_TIEFE.md`.
- **Prüfungen:** `npm test` läuft parallel und findet Tests selbst, `npm run test:zukunft` prüft mit späterem Datum (auch in „Tests & Pages“).
- **Tagesplan:** Öffnungszeiten zählen nicht mehr als Dauer (Silvester-Beispiel 7 statt 20 Std.).
- **Budget:** Überblick, Kosten und Fußleiste nutzen dasselbe Urteil; mit offenen Angaben nie „im Budget“ und nie grün.
- **Gebuchte Unterkunft:** gilt nach Ablauf der Angebotsfrist nicht mehr als abgelaufen.
- **Entdecken:** Einzelwünsche und Rahmen starten zugeklappt, am Handy 3,5 statt 7,3 Bildschirmhöhen.
- **Heute:** ab drei Tagen vor der Reise mit offenen Punkten und Anreisetag, auch neben einer laufenden Reise.
- **Seitentitel** je Bereich, Manifest in den Farben des Reisetagebuchs.
- **Offene Kostenangaben klären (Roadmap A4, ändert das Budget-Urteil):** Parken/Maut, Gebühren, Strecke und Tarife lassen sich mit Betrag oder ausdrücklich ohne zusätzliche Kosten abschließen; erst dann ist eine Autoreise „im Budget“. Fehlende Preise sind nicht abhakbar. Änderungen an Ort, Unterkunft, Zeitraum oder Personen öffnen den Punkt wieder. Speicherung in `deadlineAck`, keine Migration. Philipp hat die Funktion noch nicht beurteilt.

Tests (29.12., Cloud-Container): `npm test`, `test:zukunft` (20.01.2027, 01.07.2027, 29.02.2028), `build`, `check:artifact` grün; Klicktest-Teile „entdecken“ und „completion“ in Chromium grün (Desktop, 320 px dunkel). Jede Änderung von einem getrennten Prüf-Agenten durchgesehen, Befunde behoben. Nicht getestet: iPhone, Safari, Anmeldung in Produktion.

## Test „Storno heute“ mit festem Stichtag (Claude, 29.12.)

`tests/format5-more.cjs` verglich eine Frist vom 10.12.2026 mit der echten Uhr und scheiterte seit dem 11.12., damit wäre jede Veröffentlichung über „Tests & Pages“ blockiert gewesen. Jetzt fester Stichtag, geprüft vor und nach Ablauf der Frist (kostenlos, danach 50 % = 120 €). App-Code unverändert.
Tests (29.12., Cloud-Container): `npm test`, `build`, `check:artifact`, `test:format5-browser` grün. Nicht getestet: übrige Browser-Tests, Datenbank, iPhone.

## Gemeinsam planen: Stimmen ohne eigene Echtzeit-Tabelle (Claude, 17.11.)

Migration `20261117190000_stimmen_echtzeit.sql` (PLAN_GEMEINSAM §9d, Freigabe Philipp 17.11.): Realtime prüft RLS bei DELETE nicht, zurückgenommene Stimmen meldeten Konto-IDs an fremde Abonnenten. Stimmen-Tabellen raus aus der Publikation, Stimme berührt Idee bzw. Abstimmung.
Tests (17.11., Cloud-Container, lokaler Supabase): `db lint` ohne Befund, `test:db` grün (Fremder erhält keine Ereignisse, Mitglied erhält Stimmen über Idee/Abstimmung), `npm test` grün; `test:e2e` am 16.11. mit derselben Änderung grün. Nicht getestet: iPhone, Safari, Produktion.

## Startseite für Suchmaschinen und Link-Vorschauen (Claude, 16.11. abends)

Auftrag Philipp 16.11. (SEO und Ladezustand: vorher stand vor dem JavaScript nur „Reiseplaner lädt …“ im Quelltext).
- **Kopf von `index.html`:** Titel jetzt im `<head>` („Reiseplaner – Ausflüge, Wochenenden und Urlaub entspannt planen“), Beschreibung, `canonical`, Open Graph und Twitter-Karte mit Vorschaubild, strukturierte Daten (`WebApplication`, kostenlos), `<html data-layout="book">`, damit schon vor dem Skript der Reisetagebuch-Stil gilt.
- **Vorab-Startseite in `#view`:** sieht aus wie die echte Startseite (Kompass, „Die Vorfreude beginnt hier.“), mit Text zum Planer, zwei Links (`#planen`, `#entdecken`), Abschnitt „Was der Reiseplaner kann“ und Ladezustand „Dein Reisetagebuch wird aufgeschlagen …“ (Tintenpunkte, nur bei erlaubter Bewegung). Nach 8 s erscheint ein Hinweis, falls die App nicht startet; ohne JavaScript ein klarer Hinweis statt ewigem Laden. Die App ersetzt den Inhalt beim ersten Zeichnen wie bisher. Keine Reisedaten im Quelltext. CSS: Abschnitt „Vorab-Startseite“ am Ende von `app.css`.
- **Vorschaubild `og-image.png`** (1200 × 630, 110 KB), Quelle `scripts/og-bild.html` mit Befehl zum Neuerzeugen.
- **Build:** `og-image.png` im Artefakt, neu `robots.txt` und `sitemap.xml`. Neue optionale Variable `RP_PUBLIC_URL` (sonst `RP_SITE_URL`, wenn es auf `/` endet, sonst GitHub Pages) setzt die öffentliche Adresse überall ein, z. B. für Cloudflare Pages. `check-artifact` kennt die drei Dateien.
- Grenze: Auf GitHub Pages (Projektseite unter `/Reiseplaner/`) lesen Suchmaschinen `robots.txt` nur im Domain-Wurzelpfad; die Sitemap kann in der Google Search Console eingetragen werden. Kein Seitentitel je Ansicht (alle Ansichten heißen gleich). `manifest.webmanifest` hat noch die alten grünen Farben.

Tests (16.11. abends, Cloud-Container): `npm test` grün (neu `tests/startseite.cjs`: Kopf, Vorschaubild, statischer Inhalt ohne persönliche Angaben, Build mit Adresswechsel), `npm run build` + `check:artifact`, `test:offline-browser` grün, Chromium-Ansicht ohne JavaScript (390 px hell/dunkel, 1280 px) und mit JavaScript (Vorab-Inhalt verschwindet, keine Konsolenfehler, `og-image.png`/`robots.txt`/`sitemap.xml` werden ausgeliefert). Voller Klicktest läuft auf GitHub. Keine echte WhatsApp-Vorschau und kein iPhone-Test.
## Hauptbereiche: Rückblick in Erinnerungen, „Frisch zurück“, Konto › Meine Daten (Claude, 16.11. abends)

Auftrag Philipp 16.11. (Hauptbereiche Reisen, Entdecken, Erinnerungen, Konto vertiefen). Code `app/rueckblick.js`, Test `tests/rueckblick.cjs`. Kein neues Speicherfeld, rp-trips unverändert.
- **Bestandsaufnahme:** Reisen solide, Entdecken am weitesten (aber am Handy sehr lang), Erinnerungen am schwächsten (nur Leseliste), Konto angemeldet vollständig, ohne Ort für Sicherung und allgemeine Vorlieben.
- **Erinnerungen** = Rückblick: „Frisch zurück“ (bis 60 Tage nach Reiseende, solange etwas offen ist) mit Nachbereitung Tagebuch x von n Tagen, Bewertungen x von y, Kosten (ohne Erfassung kein Ist, nie 0 €), Fotos, Reisebuch (freiwillig). Darunter alle begonnenen/vergangenen Reisen nach Jahren mit Kennzahlen, Highlights (5 Sterne), Tagebuch und Bewertungen zum Aufklappen. Kommende Reisen nur gezählt. Leerzustände: ohne Reise / ohne begonnene Reise.
- **Nochmal so eine Reise:** füllt nur den Entwurf „Neue Reise“ (Art, Ziel, Startort, Personen, Budget, Nächte, Anreise) mit Hinweis; keine Termine, Angebote, Buchungen, Zahlungen, Notizen, Unterlagen.
- **Reisen:** Hinweis „Frisch zurück“ über der nächsten Reise, Zeile „Rückblick: …“ auf vergangenen Karten. „Reisen sichern & übertragen“ ist ins Konto gezogen (Philipp per Karte 16.11.), Kurzlink bleibt; leere Startseite behält den Import.
- **Konto › Meine Daten:** Sicherung (auch mit Fotos), Import, allgemeine Vorlieben aus Entdecken (Startort, Reisegefühl, Merkliste) nur lesend mit Weg zum Ändern. Angemeldet heißt der bisherige Block jetzt „Kontodaten“ (Export, Löschen).

Tests (16.11. abends, Cloud-Container, nach Merge mit fd8adda): `npm test` grün (neu `tests/rueckblick.cjs`; `tests/navigation.cjs` an Rückblick angepasst), `tests/format4-browser.cjs` grün (Weg über Kurzlink ins Konto), Klickprobe Chromium 390 px hell und dunkel (Reisen, Erinnerungen, Konto, Nochmal, Reisebuch aus der Karte), kein Querüberlauf, keine Skriptfehler. `tests/browser.cjs` angepasst (Sicherung im Konto), läuft in „Tests & Pages“. Kein iPhone-Test.
Nächster Schritt: Entdecken am Handy stufen (Ergebnis zuerst, Einstellungen zuklappbar); Reisestatus nach der Reise („Vorbei“) anbieten.

## Planungswege: sechs Einstiege, Schritt für Schritt, Wünsche & Grenzen (Claude, 16.11. abends)

Auftrag Philipp 16.11. („Planmodule in die Tiefe, Planmöglichkeiten und Oberfläche“). Details `docs/PLANUNGSWEGE.md`, Code `app/planungswege.js`.
- **Sechs Wege** auf der Startseite und unter `#planen`: Schritt für Schritt, Alles auf einer Seite, Ziel finden, Unterkunft steht schon, Erlebnis zuerst, Vorlage. Alle legen dieselbe Reise an (gleiche Kostenrechnung, im Test verglichen).
- **Schritt für Schritt:** 7 Schritte mit Fortschritt, Zurück, Sprung zu jedem Schritt, Prüfen-Seite mit „Ändern“, Eingaben bleiben beim Neuladen und beim Wechsel zum Formular erhalten, „Neu beginnen“ ist rückgängig zu machen.
- **Wünsche & Grenzen** (Format 5 `criteria`): Muss/Gern/Lieber nicht, Wunschbudget unter Obergrenze, Fahrzeit, Heimkehr, Storno; im Überblick Abgleich mit dem Plan, Unbekanntes nie als Treffer.
- **Unbekannter Unterkunftspreis** bleibt offen statt 0 € (neue Einstiege).

Tests (16.11. abends, Cloud-Container, auf `cde1345`): `npm test` grün (neu `tests/planungswege.cjs`, 48 Prüfungen), `npm run build` + `check:artifact`, Klickprobe in Chromium 390 px (alle drei neuen Wege bis zur angelegten Reise, Neuladen behält Eingaben, Wünsche im Blatt geändert und als Format 5 gespeichert, keine Konsolenfehler). Voller Klicktest läuft auf GitHub. Kein iPhone-Test.



## Format 5, zweite Runde: Aufgaben, Teilzahlungen, Storno für alle Buchungen, Gästekarte (Claude, 16.11. abends)

Auftrag Philipp 16.11. abends („alle Threads komplett weiterentwickeln“). Alles über den gemeinsamen Schreibweg `f5Commit`.
- **Eigene Aufgaben (M02.4, neu `app/aufgaben.js`)**: Abschnitt „Aufgaben“ oben in der Checkliste. Titel, optional Datum und Uhrzeit, Zuständigkeit aus den Mitreisenden; abhaken, ändern, entfernen. Datierte Aufgaben erscheinen unter „Als Nächstes“ und im Kalender (`task:<id>`).
- **Teilzahlungen einzeln (M08.2)**: im Block „Unterkunft: Buchung & Zahlungen“ unter „Zahlungen“: Datum, Betrag, optional wer. „Bereits bezahlt“ ist danach immer die Summe (im Angebotsformular nur noch lesbar). Eine bisher nur als Summe erfasste Zahlung wird mit Datum als erste Zahlung übernommen, nichts geht verloren. Raten im Zahlungsplan folgen automatisch.
- **Stornobedingungen für gebuchte Buchungsbuch-Posten** (Kurs, Skipass, Anreise …): Knopf je Posten unter „Buchungen & Zahlungen“, Anzeige „Storno heute: …“, Fristen `cancel:<key>:<n>`.
- **Gästekarte je Unterkunft (M09.3)**: Status enthalten / noch nicht bestätigt / nicht enthalten mit Beleg (Datum, wie bestätigt) ersetzt das Häkchen. Nur „enthalten“ senkt die Kosten (wie bisher über `cardConfirmed`, das gespiegelt wird); „nicht enthalten“ beendet den Hinweis „bestätigen lassen“. `candidate5` erlaubt den Statuswechsel beim Anheben nur diesem Schreibweg (`ctx.allowCardChange`).

Tests (16.11. abends, Cloud-Container): `npm test` (neu `format5-more`, 4 Prüfgruppen), `test:format5-browser` erweitert (Aufgabe, Teilzahlung, Gästekarte, Desktop und 390 px), `test:browser`, `test:format4-browser`, `test:fotos-browser`, `build`, `check:artifact` grün. Nicht getestet: iPhone, Safari. Offen in diesem Bereich: Varianten-Vergleich (M05.2), Kriterien/Obergrenze (M10), Teilzahlungen für Buchungsbuch-Posten.
## Wege, Schritt 2: kürzere Reihenfolge, Tagesroute speichern, Reisemappe (Claude, 16.11. abends)

Auftrag Philipp 16.11. abends („komplett weiterentwickeln“). Details `docs/WEGE.md` „Schritt 2“.
- **Kürzere Reihenfolge** als Vorschlag im Abschnitt Wege (spart mindestens 10 Min.): nur Punkte ohne Uhrzeit, Buchung oder Fixpunkt, nur innerhalb ihrer Tageszeit; Übernehmen ändert nur die Reihenfolge.
- **Tagesroute in der Reise speichern** (Format 5 `dayRoutes`, über `f5Commit` mit Bestätigung): Mitreisende und andere Geräte sehen dieselbe Wegsumme, die Tageslast nutzt sie, solange die Reihenfolge gleich ist. Entfernen möglich.
- **Reisemappe:** Wegsumme und Skizze je Tag (druckbar).
- Geteilte Dateien: eine abgesicherte Zeile in `tMappe` (`app/ansichten.js`), `app/start.js` (Exporte), `package.json`, `app.css` (Wege-Abschnitt). Kein neuer Teil, `sw.js` unverändert.

Tests (16.11. abends, Cloud-Container, auf Stand `a1d5dc2` mit Neugestaltung „Reisetagebuch“): `npm test` (neu `tests/wege-schreiben.cjs`, 4 Prüfungen), Sichtprüfung in Chromium 390 px hell/dunkel (Vorschlag übernommen: 2 Std. 10 Min. → 1 Std. 45 Min., Mappe mit Skizze), `test:browser` mit CI-Schrift grün. Nicht getestet: echtes Routing, iPhone, Safari.


## Checkliste anpassen: Ausblenden, eigene Packpunkte, Ausweise, Reiseland (Claude, 16.11. abends)

Thread „Check- und Packlisten nach Ziel und Wetter“ (Auftrag Philipp 16.11. abends: Bereiche fertig ausbauen). Nutzt den Format-5-Schreibweg (`f5Commit`), Anheben nur nach Bestätigung.
- Neue Ebene „Liste anpassen“ am Ende der Checkliste (zugeklappt): Reiseland bestätigen/ergänzen (`t.countries`), Ausweise je Mitreisender mit Art und Ablaufdatum ohne Nummer (`t.idDocs`, Prüfung „läuft vor der Rückkehr ab“ in „Dokumente & Einreise“), eigene Packpunkte mit Gruppe, Menge und Person (`t.packing.custom`), ausgeblendete Punkte wieder zeigen.
- Je abgeleitetem Pack- oder Dokumentpunkt „Ausblenden“ (`t.packing.hidden`, Schlüssel stabil); Buchungsaufgaben lassen sich nicht ausblenden. Ohne Schreibrecht bleibt die Liste wie bisher.
- Reisestile Camping, Aktivurlaub, Fernreise mit eigenen Packpunkten (Hinweis Reisestil-Thread).
- Geteilte Dateien: je eine Zeile in `app/kosten.js` (`checklist` → `packFilter`) und `app/ansichten.js` (Zeilenwerkzeuge, Ebene, eigene Packgruppen offen). `app.css` unverändert.

Tests (16.11. abends, Cloud-Container, auf Stand der Neugestaltung „Reisetagebuch“): `npm test` (neu `packliste5`, 2 Prüfungsgruppen: Bestätigung, Ausblenden, eigene Packpunkte, unbekannte Person abgelehnt, Ausweis ohne Nummer, Reiseland, ohne Schreibrecht), `test:browser` grün; in Chromium 390 px hell/dunkel von Hand: Packpunkt anlegen mit Umstell-Bestätigung, Ausweis eintragen, Punkt ausblenden, kein Überlauf, keine Konsolenfehler. Nicht getestet: iPhone, Safari, echte Open-Meteo-Abfrage.

## Offline O4/O5: „Für unterwegs bereit?“ in der Reisemappe (Claude, 16.11. abends)

Auftrag Philipp 16.11. abends („komplett weiterentwickeln“). Neuer Abschnitt in Unterlagen → Mappe (`readySection` in `app/offline.js`, eine Zeile in `tMappe`), nur Darstellung, kein Speicherformat. Prüft, was die App prüfen kann, mit Zeichen und Wort (✓ Erledigt, ! Zu tun, ○ Hinweis): App ohne Internet startbar, dauerhafter Speicher (Knopf anfragen, Home-Bildschirm-Hinweis am iPhone), mit Konto Abgleich dieser Reise (ausstehend, Konflikt, Stand) bzw. ohne Konto Sicherungsdatei, Fotos dieser Reise auf dem Gerät (x von y), Tickets und Unterlagen auf dem Gerät (aus `docstore.js`), Reisemappe als PDF (nicht prüfbar: nur „Druckdialog zuletzt am …“, Merker `rp-mappe-druck:<Bereich>:<Reise>` in localStorage). Dazu der Weg zum PDF am iPhone/iPad („In Dateien sichern“) und am Computer.

Tests (16.11., Cloud-Container, auf Stand `a1d5dc2` mit Neugestaltung „Reisetagebuch“): `npm test`, `test:browser`, `test:offline-browser` (neu: Bereit-Prüfung zeigt Offline-Start, Sicherung, PDF-Weg; Druckknopf setzt den Merker) grün; 390 px hell/dunkel angesehen. Nicht getestet: iPhone, iPad, Safari.
## Gemeinsam planen G7: Abstimmungen und Kommentare (Claude, 16.11. abends)

Freigabe Philipp 16.11. („Beides nacheinander“). Migration `20261116220000_abstimmungen.sql`, Details `docs/PLAN_GEMEINSAM.md` §9c.
- **Abstimmungen** auf der Pinnwand: 2–8 Antworten, Einfach- oder Mehrfachwahl, Balken und Namen, Schließen/Wiederöffnen, Zurückziehen. Auch Leser stimmen ab.
- **Kommentare** an der Reise, an jedem Tag (💬 im Tageskopf des Tagesplans) und an jeder Unternehmung (im Blatt). Ändern nur selbst, Zurückziehen selbst oder Eigentümer.
- Echtzeit für Abstimmungen, Stimmen und Kommentare; Kontoexport Version 3.

Tests (16.11. abends, Cloud-Container, lokaler Supabase): `supabase db lint` ohne Befund, `test:db` grün (neu `tests/db/abstimmungen.cjs`: Rechte, Grenzen, Einfach-/Mehrfachwahl, Ändern nur ohne Stimmen, Realtime, Export, Kontolöschung), `test:e2e` grün (neu: Ben startet Abstimmung, Anna stimmt ab und Ben sieht es live, Kommentar an Reise und Tag), `npm test` grün; Pinnwand bei 390 px angesehen. Nicht getestet: iPhone, Safari, Produktion.

## Gemeinsam planen G6:## Gemeinsam planen G6: „Ich bin Mitreisende/r X“ (Claude, 16.11. abends)

Freigabe Philipp 16.11. („Beides nacheinander“). Migration `20261116200000_mitreisende.sql`, Details `docs/PLAN_GEMEINSAM.md` §9b.
- **Datenbank:** Trigger `trips_party_guard` schützt `party[].member` (nur das eigene Konto verknüpfbar, fremde Verknüpfungen bleiben, Eigentümer darf lösen), Funktion `claim_party` (auch für Leser, ab Format 5).
- **Oberfläche:** Block „Du in der Reisegruppe“ im Überblick geteilter Reisen: „Wer bist du?“ → „Du bist Ben“ mit eigenen offenen Aufgaben und eigenem Saldo.
- **Sync:** Setzt der Server beim Speichern etwas zurück, übernimmt die App den Serverstand (`Sync.push`).
- **Behoben:** Format-5-Felder an Mitreisenden, Ausgaben und Anreise-Abschnitten wurden von den Format-3-Prüfungen abgelehnt (`app/v3.js` `v3Plain`).

Tests (16.11. abends, Cloud-Container, lokaler Supabase): `supabase db lint` ohne Befund, `test:db` grün (neu `tests/db/mitreisende.cjs`), `test:e2e` grün (neu: Ben ordnet sich zu und hebt auf Format 5, Anna sieht Bens Platz nicht, Bens alter Stand lässt Annas Verknüpfung online stehen), `npm test` grün (`sync-merge` 8 Abläufe). Nicht getestet: iPhone, Safari, Produktion.

## Gemeinsam planen: Anwesenheit, Rückfall-Takt, Namensfrage (Claude, 16.11. abends)

Ohne Datenbankänderung (nutzt die Kanalregeln der Migration `20261116120000`). `app/gemeinsam.js`, `cloud.js` (`presence`, `watch` meldet Verbindungsstatus), `app.css` (3 Regeln).
- **Gerade in der Reise:** privater Kanal `trip:<id>` nur für Mitglieder, solange die Reise offen ist; zeigt die anderen mit Anzeigename (sonst „Mitglied n“). Übertragen werden nur Name und Zeitpunkt.
- **Rückfall-Takt:** Ist Echtzeit nicht verbunden, gleicht eine offene geteilte Reise alle 15 s ab (sonst 60 s) und lädt die Pinnwand neu.
- **Namensfrage:** Ohne Anzeigenamen fragt die Pinnwand in geteilten Reisen direkt „Wie sollen dich die anderen sehen?“ (z. B. gleich nach Annahme einer Einladung), freiwillig.

Tests (16.11., Cloud-Container, lokaler Supabase, auf Stand `a1d5dc2`): `test:e2e` (zweimal; neu: Namensfrage, Anwesenheit in beide Richtungen), `npm test`, `test:browser` grün; Pinnwand im neuen Stil „Reisetagebuch“ bei 390 px angesehen. Nicht getestet: iPhone, Safari, Produktion.
## Fixpunkte und Puffer, Runde 2: Tempo, Aufbruch spätestens, Blatt (Claude, 16.11. abends)

Auftrag Philipp 16.11. abends („Threads komplett weiterentwickeln“). Aufbauend auf der Neugestaltung „Reisetagebuch“, nur `app/fixpunkte.js` plus abgesicherte Einhängezeilen.
- **Tempo wählbar:** im Abschnitt „Fixpunkte & Puffer“ (Ebene im Tagesplan) Auswahl „Wie Reisestil (…)“ / ruhig / normal / aktiv, speichert `t.pace` über `f5Commit` (`fixSetPace`); „Wie Reisestil“ entfernt das Feld.
- **Aufbruch spätestens:** Beginn − Puffer − Weg (Weg aus `dayWays`, sonst `transferGaps`). Unbekannter Weg wird als „Weg dorthin unbekannt“ gezeigt, nie als 0. Im Abschnitt je Fixpunkt und in der **Heute-Ansicht** als „Nächster Fixpunkt“ (`fixTodayLine`, eine Zeile in `todayBlock`), dort auch „! n× Puffer knapp oder Überschneidung heute“.
- **Blatt eines Programmpunkts** (`sheetItem`, eine Zeile in `app/blaetter.js`): gebuchter Fixpunkt mit Hinweis „Verschieben ändert die Buchung nicht“, sonst „Als Fixpunkt markieren“ / „Nicht mehr fix“ (nur mit Uhrzeit).
- **Reisemappe und Heute-Liste** (`dayList`): Kennzeichen „Fix“ vor dem Titel.

Tests (16.11. abends, Cloud-Container): `npm test` (fixpunkte 8, fixpunkte-write 4 Prüfungen), `test:browser` grün; in Chromium Ebene „Fixpunkte & Puffer“ und Blatt „Massage“ angesehen. Nicht getestet: iPhone, Safari.

## Tickets Stufe 2: Eintrag in der Reise, zweites Gerät, Notizen-Assistent (Claude, 16.11. abends)

Fortsetzung von „Buchungen & Tickets“ (`docs/UNTERLAGEN.md` §3), nur `app/unterlagen.js`, `docstore.js` und je eine Zeile in `app/ansichten.js` (Löschhinweis) und `app/ereignisse.js` (Aufräumen nach dem Löschen).
- Unterlagen lassen sich ohne Datei und ohne Code in der Reise vermerken (`t.docs`, über `f5Commit`, Anheben auf Format 5 nur nach zweitem Klick). Andere Geräte und Mitreisende sehen „Datei auf einem anderen Gerät“ und können die Datei dort nachtragen.
- Löschen einer Unterlage entfernt auch den Eintrag; Reise löschen nennt Anzahl und Größe der Unterlagen und räumt sie auf.
- Notizen-Assistent: Buchungsnummern aus den Notizen verdeckt anzeigen und einzeln in „Tickets“ übernehmen.

Tests (Cloud-Container): `npm test` grün (`tests/unterlagen.cjs` jetzt 21 Prüfungen: Bestätigung vor dem Anheben, kein Code/Dateiname in der Reise, `validateV5`, zweites Gerät, Datei nachtragen, Löschen, Notizen, Reise löschen), `node tests/unterlagen-browser.cjs` und `node tests/browser.cjs` grün. Nicht getestet: Safari, iPhone, zwei echte Konten.


## Neugestaltung „Reisetagebuch“ (Claude, 16.11. abends)

Philipp hat per Auswahlkarte entschieden: Stil **B Reisetagebuch**, Handy-Navigation **schwebendes Dock**, Bewegung **verspielt**, Veröffentlichung freigegeben.

- **Geändert:** `app.css` (neuer letzter Abschnitt „Reisetagebuch (Neugestaltung 16.11.2026“, nur `html[data-layout=book]` und nur Bildschirm; Farbsatz hell/dunkel, Schriften Newsreader und Source Sans 3, Rahmen mit hartem Schatten, Dock, Bewegung), `index.html` (Schriften, theme-color), `app/bewegung.js` (`feiern`, `konfettiPlan`: Konfetti beim Status „Gebucht“, rein dekorativ), `app/ansichten.js` (`data-art` am Reisekopf für Schnee bei Winterreisen), `tests/bewegung.cjs`, `tests/browser.cjs` (Dock darf bis 24 px über dem Rand schweben).
- **Unverändert:** Daten, Berechnung, Speicherung, Druck, Darstellungen „studio“ und „compact“. `--spruce` bleibt der Name der Hauptfarbe (jetzt Rostrot).
- **Geprüft:** `npm test` grün; voller Klicktest auf GitHub grün (Lauf 156, Commit 5f236b3); Kontrast, Tippflächen und Überlauf in 14 Ansichten bei 390 hell, 320 dunkel, 1280 hell/dunkel mit der Prüf-Funktion aus `tests/ui-audit.cjs`. **Nicht geprüft:** iPhone/Safari.
- **Bewusst nicht gebaut:** hochzählende Beträge (ein Geldbetrag zeigt nie einen falschen Zwischenwert).
- **Bekannt:** `tests/ui-audit.cjs` erreicht die Reise-Ansichten nicht mehr (wartet auf `.tabs`); App-Symbole und `manifest.webmanifest` tragen noch das alte Grün.
- **Nächster Schritt:** Symbole/Manifest an den neuen Farbsatz anpassen, `ui-audit.cjs` reparieren, Rückmeldung von Philipp vom iPhone einarbeiten.

## Integrations-Prüfung aller Module (Claude, 16.11.)

Thread „Alle Module prüfen und live bringen“. Bericht: `docs/PRUEFBERICHT_2026-11-16.md`. Geprüft `64bcfbd`: `npm test` grün, Actions-Lauf 150 komplett grün inkl. Deploy, GitHub Pages liefert `64bcfbd61615` (SW-Stand `d9e8175caccb`) aus.
- **Fehler behoben:** „Reise duplizieren“ einer Format-5-Reise mit Teilzahlungen ergab eine ungültige Reise (`payments` ≠ `paid`); Format-5-Planfelder gingen bei Varianten verloren. `app/varianten.js` korrigiert.
- **Neu `tests/integration-f5.cjs`:** eine Format-5-Reise mit Angaben aller Module durch Export/Import, Sync-Form, Drei-Wege-Abgleich, Variante, Fristen, Kosten und Reisebuch.
- Nicht getestet: echte Open-Meteo-/OSM-Abfragen, Produktions-Supabase, iPhone.

## Check- und Packlisten nach Ziel, Reiseart und Wetter (Claude, 16.11.)

Thread „Check- und Packlisten nach Ziel und Wetter“ (Auftrag Philipp 16.11.), Konzept `docs/CHECK_PACKLISTE.md` (M03/M04).
- **Neu `packlogic.js` (`window.RPPack`, rein) und `app/packliste.js`** (App 28 Teile). `checklist(t)` bekommt bis zu drei Zusatzgruppen; Grundliste und bestehende Schlüssel bleiben, Häkchen weiter in `t.check`.
- **Dokumente & Einreise:** nur bei Ausland. Reiseland wird abgeleitet (Format-5-`countries`, Katalog-`country` von Ziel/Etappen, Tannheimer Tal, Ortssuche auf dem Gerät), sonst unbekannt. Prüfpunkte zu Ausweis-Gültigkeit bis Rückkehr (mit Datum), Dokumentart, Einreise/Visum außerhalb EU/Schengen, Impfungen, Krankenversicherung, Währung, Roaming außerhalb EWR, mit Auto Führerschein/Vignette/Ausrüstung. **Keine Visa-, Impf- oder Gültigkeitsregeln im Code**, Links aufs Auswärtige Amt (Reise- und Sicherheitshinweise, Reisen und Gesundheit; am 16.11. erreichbar). Format-5-Ausweise zeigen das Ergebnis von `RPV5.idDocCheck`.
- **Packliste: passend zur Reise:** Kleidung für N Tage, Wäsche ab 8 Nächten, Medikamente, je Anreise (Auto/Bahn/Flug), je Reiseart ohne eigene Grundliste, je Merkmal des Katalogziels; keine Dubletten zur Grundliste.
- **Wetter (Open-Meteo):** Karte „Wetter am Ziel“ oben in der Checkliste, Abruf nur auf Knopfdruck mit Hinweis (gerundete Lage + Reisedaten, kein Startort). Bis 16 Tage: Vorhersage je Tag; weiter weg: Durchschnitt der letzten drei Jahre aus dem Archiv, ausdrücklich „keine Vorhersage“. Quelle, Abrufzeit, „veraltet“ ab 12 Std.; nur auf dem Gerät gespeichert (`rp-wetter`), nie in der Reise. Gruppe „Packliste: wegen Wetter“ mit Grund je Punkt (Regen ab 60 %, Kälte < 5 °C, Frost < −5 °C, Wärme ≥ 25 °C, UV ≥ 6, Wind ≥ 50 km/h, Schnee, mit Auto Winterausrüstung).
- Geteilte Dateien: je eine Zeile in `app/kosten.js` (`checklist`) und `app/ansichten.js` (`tCheck`: Wetterkarte, Quellenlink je Punkt), `index.html`, `sw.js` (`reiseplaner-v34`), Build-Listen. `app.css` unverändert.

Tests (16.11., Cloud-Container): `npm test` (neu `packliste`, 9 Prüfungen mit Open-Meteo-Attrappen), `test:browser`, `build`, `check:artifact` grün; Wetterkarte in Chromium 390 px hell/dunkel mit abgefangener Antwort angesehen (keine Konsolenfehler, Wetter nicht in `rp-trips`). **Nicht getestet:** echte Abfrage an Open-Meteo (Proxy des Containers sperrt sie), iPhone, Safari.

Nachtrag (16.11. mittags, Bedienbarkeit auf Hinweis des Oberflächen-Threads): Gruppen der Checkliste starten zugeklappt außer „Buchen & Anfragen“, der ersten weiteren Gruppe mit offenen Punkten und „Eigene Punkte“; Zustand je Gruppe über `data-fold` gemerkt, bei Suche/Filter alles offen. „Wetter am Ziel“ ist eine zugeklappte Ebene mit Einzeiler (z. B. „Vorhersage · −7 bis 4 °C“). Suche und Filter erst ab 15 Punkten. Reisestil Wellness/Familie mit eigenen Packpunkten. Tests: `npm test`, `test:browser` grün (Browsertest-Reise bekommt dafür 12 weitere eigene Punkte).

Nächster Schritt: echte Abfrage auf Philipps Gerät prüfen; Format 5 schreibt seit heute (`F5_WRITE = true`), daher als Nächstes Ausblenden und eigene Packpunkte je Person (`t.packing`, M03.4) sowie Ausweis-Eingabe (M04.3); Wetter auch im Tagesplan (M03.2).


## Gemeinsam planen, Oberfläche G2–G5 (Claude, 16.11.)

Neuer Teil `app/gemeinsam.js` (Script-Zeile nach `app/konto.js`), Aufruf als ein Block im Überblick (`tUeber`, `gemeinsamBlock`), Zugriffe nur über `cloud.js` (neu: `profile`, `setProfile`, `ideas`, `addIdea`, `setIdea`, `vote`, `changes`, `markSeen`, `watch`). Nur für online gespeicherte Reisen eines angemeldeten Kontos; Gastmodus unverändert.
- **Ideen von allen:** Eingabe (≤ 500 Zeichen, Link nur https), Karten nach Stimmen sortiert, 👍 mit Zähler und `aria-pressed`, Eigentümer/Bearbeiter setzen „Eingeplant“, „Verwerfen“, „Wieder offen“, „In den Plan …“ (öffnet Unternehmungen, kopiert den Text; der Plan ändert sich nie automatisch), Autor oder Eigentümer ziehen zurück. Erledigte unter „Erledigt (n)“.
- **Anzeigename** unter der Pinnwand festlegen/ändern/entfernen. Mitgliederliste beim Teilen zeigt Name, sonst E-Mail (nur Eigentümer), sonst „Mitglied n“.
- **Seit deinem letzten Besuch:** Änderungen anderer mit Name, Zeit und Bereich (ohne Inhalte), „Gesehen“ setzt die Marke.
- **Echtzeit:** ein Kanal je Konto; geänderte Reise → Abgleich nach 0,3 s, geänderte Idee/Stimme → Pinnwand neu laden. Rückfall bleibt der 60-s-Takt.

Tests (16.11., Cloud-Container, lokaler Supabase): `test:e2e` erweitert um zwei Konten im Browser (Name festlegen, Idee eintragen, beim anderen sichtbar mit Namen statt E-Mail, Änderungshinweis und „Gesehen“, Stimme, Stimme erscheint beim anderen ohne Neuladen, Status „eingeplant“, Titeländerung erscheint per Echtzeit ohne Synchronisieren-Klick) grün; `npm test`, `test:browser`, `build`, `check:artifact` grün; Pinnwand bei 390 px angesehen. Nicht getestet: iPhone, Safari, Produktion.

## Gemeinsam planen, Datenbank G2–G5 (Claude, 16.11.)

Migration `20261116120000_gemeinsam.sql` nach Freigabe Philipp (16.11., „live bringen der neuen Sachen“): Realtime-Publikation für `trips`, `trip_ideas`, `trip_idea_votes` und private Kanäle `trip:<id>` nur für Mitglieder (G2); `profiles` mit freiwilligem Anzeigenamen, `trip_member_list` zeigt fremde E-Mails nur dem Eigentümer (G3); Ideen-Pinnwand `trip_ideas`/`trip_idea_votes`, Leser dürfen eintragen und abstimmen (Philipp 16.11.), Status nur Eigentümer/Bearbeiter (G4); Verlauf `trip_events` ohne Inhalte (90 Tage), `trip_seen`, `mark_trip_seen`, `trip_changes_since` (G5); Kontoexport Version 2 mit Profil und eigenen Ideen. Bestehende Tabellen unverändert. Die App nutzt das noch nicht; die Oberfläche folgt.

Tests (16.11., Cloud-Container, lokaler Supabase frisch mit allen Migrationen, auf Stand `64bcfbd`): `supabase db lint --level warning --fail-on warning` ohne Befund, `REQUIRE_DB=1 npm run test:db` (neu `tests/db/gemeinsam.cjs`: Anzeigename und E-Mail-Sichtbarkeit, Ideen mit Rechten, Status, Zurückziehen und Grenzen, Stimmen, Realtime nur für Mitglieder, Verlauf ohne Inhalte, Gelesen-Marke, Export, Kontolöschung; dreimal hintereinander grün), `test:e2e`, `npm test` grün. `supabase/config.toml`: Realtime lokal an. Ob die Migration in Produktion angekommen ist, ist von hier nicht prüfbar (Supabase-Dashboard → Database → Migrations).

## Gemeinsam planen, Stufe G1: Drei-Wege-Abgleich (Claude, 16.11.)

Thread „Gemeinsam mit Mitreisenden planen“ (Auftrag Philipp 16.11.). Konzept und Stufen G1–G7 in `docs/PLAN_GEMEINSAM.md`.
Bisher wurde **jede** gleichzeitige Änderung derselben Reise zum Konflikt der ganzen Reise. Jetzt:
- **Neu `merge3.js` (`window.RPMerge`, rein):** führt Basis, eigene und Online-Fassung zusammen. Oberste Felder einzeln, gekoppelte Gruppen (Zeitraum, Zeiten, Ort/Unterkunft, Anreise/Fahrtkosten) nur zusammen, Listen mit `id` je Eintrag (ein Eintrag als Ganzes, Betrag und „bezahlt“ werden nie gemischt), Objekte wie `check` je Schlüssel, alles andere als Ganzes. Löschen gegen Ändern ist ein Widerspruch. Unbekannte und Format-5-Felder laufen durch, das Format sinkt nie.
- **`app/speicher.js`:** `Store.put` merkt sich beim ersten Bearbeiten einer online gespeicherten Reise den Server-Stand als `meta.base` (nur bis zum erfolgreichen Speichern). `Sync.merge` läuft, wenn der Server „Version geändert“ meldet: ohne Widerspruch wird das Ergebnis geprüft (`validateExtras`, ID, kein niedrigeres Format) und gespeichert, Meldung „Änderungen von anderen übernommen, eure bleiben erhalten“; mit Widerspruch Konflikt mit Einzelwahl. Ohne Basis, ohne `merge3.js` oder bei ungültigem Ergebnis gilt der bisherige Konflikt der ganzen Reise. `Sync.resolve(id,'pick',wahl)` verlangt eine Wahl je Punkt und prüft das Ergebnis.
- **`app/konto.js` `mergeBlock`:** Liste der Widersprüche, je Punkt „Meine: …“ / „Online: …“ (Daten lesbar, Felder benannt), „Auswahl übernehmen“; die drei bisherigen Wege unter „Andere Wege“. `app.css` kleiner Abschnitt `.merge-pick` (Ziele ≥ 44 px).
- `index.html` lädt `merge3.js` nach `v5logic.js`; Service Worker `reiseplaner-v33`; Build- und Artefaktliste ergänzt. Keine Migration, kein Speicherformat geändert (`meta.base` liegt nur im Kontospeicher des Geräts).

Tests (16.11., Cloud-Container, auf Stand `6eaee41`): `npm test` (neu `merge3` mit 14 Prüfgruppen, neu `sync-merge` mit 7 Abläufen zweier Mitglieder gegen nachgebildeten Server: zusammengeführt ohne Konflikt, Widerspruch mit Wahl „meine“ und „online“, Löschen gegen Ändern, ohne Basis, ohne `merge3.js`, gleicher Inhalt ohne erneutes Speichern, ungültiges Ergebnis → kein Abgleich), `test:browser`, `build`, `check:artifact` grün; Wahl-Ansicht in Chromium bei 390 px angesehen. Nicht getestet: echte Supabase-Datenbank mit zwei Konten (`test:e2e` läuft in CI), iPhone, Safari.

Nächster Schritt: Migration G2–G5 (Realtime-Auslöser, Anzeigename, Ideen-Pinnwand, Verlauf) lokal mit Supabase testen, dann **Philipps Freigabe**.

## Wege und Tageskarte im Tagesplan (Claude, 16.11.)

Thread „Routen und Karten in Tagesplanung“ (Auftrag Philipp 16.11., Punkt „Visuelle Routen- und Tagesplanung“). Konzept und Regeln: `docs/WEGE.md`.
- **Neuer Teil `app/wege.js`** (nach `app/tagesplan.js`): Stationen eines Tages (Unterkunft bzw. Etappe → Punkte in Planreihenfolge → zurück), Wege je Abschnitt mit km und Minuten. Verkehrsmittel vor Ort wählbar (Auto, zu Fuß, Fahrrad; je Reise nur auf diesem Gerät gemerkt, Standard Auto bei Anreise mit dem Auto, sonst zu Fuß).
- **Schätzung** aus Luftlinie × 1,3 (Auto Ø 50 km/h, ab 30 km Ø 70 km/h, plus 10 Min. Parken/Fußweg; zu Fuß 4,5 km/h; Rad 15 km/h plus 5 Min.), immer als „geschätzt“ gekennzeichnet. Punkte ohne Lage ergeben „Lage unbekannt“, nie 0 Min.; die Summe heißt dann „mindestens“. Unter 300 m gilt „am selben Ort“. Ohne Unterkunftslage dient die Ortsmitte als Ausgangspunkt (sichtbar).
- **„Wege berechnen“** nur auf Knopfdruck: fehlende Orte über Nominatim (vorhandener Takt ≥ 1,1 s, höchstens 8 je Klick, „nicht gefunden“ wird gemerkt), dann eine Anfrage an routing.openstreetmap.de (`routed-car/-foot/-bike`) für den ganzen Tag, mit Linienverlauf. Orte und Routen nur im Gerätespeicher (`rp-wege-cache-v1`, höchstens 300 Orte/60 Routen), nicht in der Reise; geänderte Reihenfolge = wieder Schätzung. Netzfehler: Meldung, Schätzung bleibt.
- **Darstellung:** Wegzeile im Zeitstrahl vor jedem Punkt („↓ ≈ 20 km · ca. 35 Min. Auto, geschätzt“, bei zu wenig Zeit zwischen zwei Uhrzeiten „! knapp“). Abschnitt „Wege am <Tag>“ unter dem Board: Summe, SVG-Skizze ohne Kartenkacheln (Unterkunft ⌂, Nummern wie in der Liste, berechnete Linie oder gestrichelte Luftlinie, Maßstab), Liste der Abschnitte mit OSM-Link je Abschnitt, „In Karten-App öffnen“ (URL mit Koordinaten, kein API-Aufruf), Namensnennung OpenStreetMap/FOSSGIS. Am Desktop eigene Tagesauswahl im Abschnitt.
- **Tageslast:** `dayLoad` zieht die Wegminuten von den 10 Planstunden ab (neues Feld `ways`); Tageskopf, Heute und Reisemappe nennen „Wege ca. … Std.“.
- **Format 5:** `dayRouteRecord(t, day)` erzeugt einen gültigen `dayRoutes`-Eintrag (SCHEMA_V5 M12); noch nicht verdrahtet (seit 16.11. mittags ist `F5_WRITE = true`; Speichern auf Wunsch ist der nächste Schritt).
- Geteilte Dateien klein: `app/ansichten.js` (zwei abgesicherte Einhängungen in `tPlan`, „Wege“ in drei Lastzeilen, doppelte Wegangabe „Weg davor“ entfällt, wenn `wege.js` geladen ist), `app/tagesplan.js` (`dayLoad`), `app/start.js` (Exporte), `index.html`, `sw.js` (`reiseplaner-v37`), `package.json`, `app.css` (eigener Abschnitt am Ende, ohne Animation). Abgestimmt mit „UI neu gestalten und animieren“ und „Fixpunkte und Pufferzeiten“ (nutzt `dayWays`).

Tests (16.11., Cloud-Container, auf Stand `bf10518` mit den parallelen Modulen vom 16.11.): `npm test` (neu `tests/wege.cjs`, 7 Prüfungen mit nachgebildetem Netz), Sichtprüfung in Chromium (Handy 390 px hell/dunkel, Desktop 1280 px; ohne Netz: Meldung „Keine Verbindung zum Kartendienst“), `test:browser` mit CI-Schrift (DejaVu Sans) grün, `build`, `check:artifact` grün. Nicht getestet: echtes Routing (routing.openstreetmap.de ist aus dem Container nicht erreichbar; die Fuß-/Rad-Adressen folgen dem Schema der Auto-Route, die die App schon nutzt), iPhone, Safari.

Nächster Schritt: Philipp prüft im Tagesplan einen Tag mit Katalog-Ideen und „Wege berechnen“. Danach mit `F5_WRITE` die Tagesroute auf Wunsch speichern und „kürzere Reihenfolge vorschlagen“ (nur Vorschlag, Uhrzeiten und Buchungen fest).


## Offline: vollständige App-Stände, neueres Format, „Auf diesem Gerät“ (Claude, 16.11.)

Thread „Planer offline nutzbar machen“ (Auftrag Philipp 16.11.). Konzept, Risiken und nächste Pakete: `docs/OFFLINE.md`.
- **Service Worker (O1):** `sw.js` liest seine Dateiliste bei der Installation aus `index.html` (genau die eingebundenen Dateien mit `?v=`) plus Symbole, Manifest und Katalog-Offline-Kopie, lädt alles mit `cache:'reload'` und speichert erst, wenn alles da ist. Scheitert eine Datei, bleibt der vorige vollständige Stand aktiv; es gibt keinen Mischstand aus alten und neuen Teilen mehr. Netzantworten überschreiben den Stand nicht. Seite: Netz mit 4 s Zeitlimit, sonst der gespeicherte Stand. Katalogkacheln, die online geladen wurden, bleiben offline nutzbar.
- **Keine Handnummern mehr:** `scripts/build.mjs` setzt `STAND` in `public/sw.js` als Hash über alle ausgelieferten Dateien. Neue Dateien in `index.html` müssen nicht mehr in `sw.js` eingetragen werden, der Cache-Name muss nicht mehr hochgezählt werden (ersetzt `reiseplaner-v31`).
- **Neueres Format ist kein Schaden (O2):** Liest eine ältere App-Version eine Reise mit höherem Format aus dem Browser-Speicher, sperrt sie Änderungen und zeigt „Reisen aus einer neueren Version“ mit „App aktualisieren“. „Speicher zurücksetzen“ wird dann nicht angeboten und `resetCorrupt` verweigert. Echte Beschädigung wie bisher.
- **Offline sichtbar (O3, neue Datei `app/offline.js`):** Kopfzeile „Offline · …“ auch ohne Konto; Konto-Seite mit Abschnitt „Auf diesem Gerät“: ohne Internet startbar (App-Stand vom …), dauerhaft gespeichert (mit Knopf „Dauerhaft speichern anfragen“), Reisen und ausstehende Änderungen, Belegung, Hinweis „Zum Home-Bildschirm“ am iPhone, Liste der Funktionen, die Netz brauchen.

Tests (16.11., Cloud-Container): `npm test` (neu `offline` mit nachgebildetem fetch/caches, `neueres-format`), `test:browser` (Offline-Start in der Entwicklungsfassung), neu `test:offline-browser` auf der gebauten Website in Chromium (Offline-Start, Reise offline anlegen, gescheiterte Installation ohne Mischstand, Versionswechsel, langsames Netz nach ca. 4 s, „Auf diesem Gerät“), `build`, `check:artifact` grün. Nicht getestet: iPhone, Safari (Home-Bildschirm, 7-Tage-Regel, Druck als PDF).

Nachtrag (16.11., Wunsch Philipp): **Neue Version prüfen und laden** (`app/offline.js`, OFFLINE.md §4.7). Liegt ein neuerer vollständiger Stand bereit als die laufende Seite, erscheint unten „Neue Version verfügbar“ mit „Jetzt laden“/„Später“; geprüft beim Öffnen, beim Zurückkehren in die App, alle 30 min und per Knopf „Nach neuer Version suchen“ unter „Auf diesem Gerät“. Getestet in `test:offline-browser` (kein Hinweis ohne neue Version, Hinweis nach neuem Stand, Jetzt laden aktiviert ihn), Ansicht 390 px hell/dunkel angesehen. Nicht getestet: iPhone, iPad, Safari.

Nächster Schritt: O4 „Für unterwegs bereit machen“ je Reise (mit dem Unterlagen-Thread), O5 PDF-Hinweise in der Reisemappe.
## Fixpunkte, Puffer und Realismus im Tagesplan (Claude, 16.11.)

Thread „Fixpunkte und Pufferzeiten einplanen“ (Philipps Punktliste 16.11.). Konzept `docs/FIXPUNKTE_PUFFER.md`. Neuer Teil `app/fixpunkte.js` (nach `app/tagesplan.js`), reine Ableitung, **kein neues Speicherfeld**.
- **Fixpunkte** aus vorhandenen Angaben: Abfahrt (`departTime`, Ankunft als Schätzung), Check-in ab, Abschnitte der Anreise (Format 3) mit Uhrzeit, gebuchte/angefragte/bezahlte Programmpunkte (dieselbe Regel wie der Buchungsschutz), Termine mit festem Datum, Abreise (Uhrzeit offen, wenn kein Rückweg-Abschnitt). Im Tagesplan mit Kennzeichen „Fix“ (Text für Vorlesehilfen).
- **Puffer-Richtwerte** vor Fixpunkten (Flug 120 Min., Bahn/Bus/Fähre/Termine 15 Min.) plus Weg, wenn bekannt (`dayWays` aus dem Routen-Thread, sonst `transferGaps`). Überschneidung = Konflikt, zu kleine Lücke = „Puffer knapp“, Programm nach Abfahrt des Rückwegs = Konflikt.
- **Fehlende Uhrzeit oder Dauer neben einem Fixpunkt = „nicht sicher“**, nie „passt“ (Projektregel 12).
- **Realismus je Tag** nach Tempo (ruhig/normal/aktiv, aus `styleOf(t).pace` des Reisestil-Threads, sonst normal): höchstens Programmpunkte, Mindestanteil freier Zeit, freier Halbtag. Zustand als Wort im Tageskopf (Konflikt, überladen, Puffer knapp, voll, nicht sicher, mit Luft, frei).
- Über die Reise: drei volle Tage hintereinander, kein freier Halbtag, Heimkehrzeit offen, viel Programm am Abreisetag. Je vollem Tag ein Vorschlag (größter verschiebbarer Punkt → Tag mit der meisten Luft); der Knopf öffnet das vorhandene Verschieben-Blatt, nichts wird still geändert.
- Abschnitt „Fixpunkte & Puffer“ unter dem Tagesplan. Einhängung: drei abgesicherte Stellen in `tPlan` (`app/ansichten.js`), je eine Zeile in `index.html`, `sw.js` (`reiseplaner-v36`), `package.json`.
- Format 5 wird schon gelesen, falls vorhanden: `items[i].fix` (von Hand fest, nur mit Uhrzeit), `t.keepFree` (bewusst freie Tageszeit), `t.pace`. Aufnahme in SCHEMA_V5/v5logic beim Format-5-Thread angefragt; geschrieben wird erst mit `F5_WRITE = true`.

Tests (16.11., Cloud-Container): `npm test` (neu `tests/fixpunkte.cjs`, 6 Prüfungen) grün, `test:browser` grün; Tagesplan in Chromium (1280 px, Bewegung reduziert) mit Konflikt- und Volltag angesehen. Nicht getestet: iPhone, Safari.

**Stufe 2 (gleicher Tag, nach `F5_WRITE = true`):** Im Abschnitt je Tag „… als Fixpunkt“ (nur mit Uhrzeit, schreibt `items[i].fix`) und „Tageszeit freihalten“ mit Grund Erholung/Wetter-Reserve/Spontanes (`t.keepFree`), beides über `f5Commit` mit Bestätigung beim Anheben auf Format 5. Uhrzeit entfernen löst die Markierung (`protectedPlanChange`). „Lücken füllen“ (`app/tagesplan.js`, eine Zeile) lässt freigehaltene Tageszeiten aus. Test `tests/fixpunkte-write.cjs` (3 Prüfungen).

Nachtrag (16.11. mittags): Wegzeiten aus `app/wege.js` (`dayWays`, Abschnitt über `toUid`) gehen in den Puffer vor einem Fixpunkt ein; Tempo kommt aus `styleOf` (Reisestil). Test 7 in `tests/fixpunkte.cjs`.

Nächster Schritt: Tempo der Reise (`t.pace`) im Eckdaten-Formular wählbar machen (mit dem Reisestil-Thread abstimmen); iPhone-Sichtprüfung.

## Buchungen & Tickets: zentraler Speicher für Unterlagen (Claude, 16.11.)

M11.1 + M11.3, Konzept [`UNTERLAGEN.md`](UNTERLAGEN.md). Neuer Teil **„Tickets“** im Bereich „Unterlagen“ (`#r-<id>-buchungen`).
- **Ablage `docstore.js` (`window.RPFiles`)**: eigene IndexedDB `rp-files` (getrennt von Fotos), je Konto-Bereich getrennt. PDF/JPEG/PNG (an den Bytes erkannt), höchstens 15 MB je Datei, 200 Einträge und 200 MB je Reise, Dubletten per SHA-256 abgelehnt, Rücklesevergleich, Prüfsumme vor dem Anzeigen („beschädigt“ statt stiller Fehler), Kontingentfehler ohne Teilerfolg.
- **Oberfläche `app/unterlagen.js`**: Buchungsüberblick aus vorhandenen Daten (aktive Unterkunft, Anreise-Abschnitte mit Status aus dem Zahlungsbuch, gebuchte/angefragte Unternehmungen und Posten), je Buchung die verknüpften Unterlagen und der Hinweis „gebucht, aber noch keine Unterlage“ (eigenes Auto ausgenommen). Unterlage mit Datei oder nur Buchungsnummer/Code, Gültigkeit, Notiz; Ansicht mit verdecktem Code (Anzeigen/Kopieren), PDF öffnen, Datei speichern; Löschen in zwei Schritten. Verknüpfung auf Entferntes bleibt stehen.
- **Heute**: Knopf „Tickets“ und Block „Unterlagen für heute“ (verknüpfte Buchung am Tag, Hotel am Abreisetag, Gültigkeitsbeginn).
- **Offline**: App aus dem Service-Worker-Cache, Unterlagen aus IndexedDB; beim ersten Hinzufügen `navigator.storage.persist()`.
- **Reise-JSON unverändert**: nichts davon steht in `rp-trips`, Sync oder Sicherung, damit auch nicht in Reisemappe, Teilen-Text, `.ics` oder Reisebuch. `RPFiles.toTripDoc` für den Spiegel nach `t.docs` (ohne Code) ist gegen `validateV5` getestet, aber noch nicht verdrahtet.
- Geteilte Dateien klein: `index.html` (2 Zeilen), `sw.js` (Liste, `reiseplaner-v36`), `app/ansichten.js` (1 Eintrag), `app/navigation.js` (Heute), Build-Listen, Zähler in `tests/start.cjs`, `tests/aufbau.cjs`, `tests/browser.cjs` (10 → 11 Teile).

Tests (16.11., Cloud-Container, nach Rebase auf 3931111): `npm test` grün (neu `tests/unterlagen.cjs`, 16 Prüfungen), `node tests/unterlagen-browser.cjs` grün (Chromium 390 px mit Neuladen ohne Netz über den echten Service Worker, 320 px dunkel, Desktop), `build` + `check:artifact` grün. `node tests/browser.cjs` grün (ganzer Klicktest inkl. Offline-Start). Nicht getestet: Safari/WebKit, echtes iPhone.

Nächster Schritt: Spiegel nach `t.docs` (zweites Gerät sieht „Datei fehlt hier“), Reise löschen fragt nach Unterlagen (`RPFiles.removeTrip`), Sicherung mit Unterlagen nur auf Wahl (M11.5).


## Format 5 speichern: Stornobedingungen, Zahlungsplan, Fristen erledigt (Claude, 16.11. mittags)

Freigabe Philipp 16.11. auf der Entscheidungskarte („Heute freischalten“); SCHEMA_V5 §8 Schritt 4. `F5_WRITE = true`.
- **Ein Schreibweg** `f5Commit` (neu `app/format5.js`): geprüfte Kopie über `RPV5.candidate5`, Anheben auf Format 5 nur nach Bestätigung („bleibt dauerhaft“, Hinweis im Formular und als eigenes Blatt), bestätigte Gästekarte wird als Eintrag übernommen ohne Statuswechsel (G-R12), der Schutz gebuchter Angaben gilt weiter (Storno-, Plan- und Zahlungsangaben ergänzen eine Buchung, ändern sie nicht).
- **Stornobedingungen** der gebuchten Unterkunft (Kosten → Weitere Werkzeuge → Unterkunft: Buchung & Zahlungen): kostenlos bis, bis zu 4 Stufen in Prozent oder festem Betrag, Quelle. Anzeige „Heute: noch 11 Tage kostenlos“, je Stufe die Gebühr auf den Cent; ohne Preis bleibt sie offen. Fehlen die Bedingungen bei einer gebuchten Unterkunft, steht „Stornobedingungen eintragen“ unter „Als Nächstes“.
- **Zahlungsplan**: bis zu 4 Raten (Betrag, Prozent oder Restbetrag), Status je Rate (bezahlt, teilweise, offen, überfällig, Betrag unbekannt); Zahlungen füllen die Raten nach Fälligkeit. Offene Raten erscheinen als Fristen.
- **Erledigt**: Fristen unter „Als Nächstes“ lassen sich als erledigt markieren und über „n erledigt“ wieder öffnen (`deadlineAck`, Aufgaben über `tasks[].done`).
- Geteilte Dateien: `index.html` (eine Zeile), `sw.js` (`format5` in der Liste, `reiseplaner-v31`), `app/v3.js` (Schalter), `app/ereignisse.js` (eine Zeile in `offerFinance`), `app/aufbau.js` (Erledigt-Knopf und Liste), `app/ansichten.js` (Fahrplan-Knopf, Hinweistext), `app/fristen.js`. CI führt zusätzlich `test:format5-browser` aus.

Tests (16.11., Cloud-Container): `npm test` (neu `format5-write`, 5 Prüfungen), neu `test:format5-browser` (Chromium Desktop und 390 px: Formulare ausfüllen, Bestätigung, Vorschau, Fehler im Blatt, erledigt, Neuladen), `test:browser`, `test:format4-browser`, `test:fotos-browser`, `build`, `check:artifact` grün. Nicht getestet: iPhone, Safari. Offen: Eingabe für Buchungsbuch-Posten (Kurs, Skipass …), Teilzahlungen einzeln (`payments`), Gästekarten-Status (M09.3), eigene Aufgaben anlegen (M02.4).

## Plan und Ist: tatsächliche Ausgaben im Budget (Claude, 16.11.)

Thread „Ist-Ausgaben im Budget erfassen“ (Philipps Liste vom 16.11., Punkt Budget- und Kostenüberblick). Konzept und Regeln: `docs/IST_AUSGABEN.md`.
- **Neu `istvergleich.js`** (rein, `window.RPIST`): je Bereich Plan (aus `cost(t)`), bisher ausgegeben (bezahlt an Anbieter + Ausgaben unterwegs) und Hochrechnung bis Reiseende. Verpflegung und Sprit sind Töpfe (`lines[i].pot` in `cost()`): Ausgaben füllen dort zuerst den Planwert statt ihn zu verdoppeln, unterwegs sinkt die Hochrechnung nie unter den Plan, nicht Erfasstes bleibt Planwert. Offene Preise verhindern „im Budget“. Puffer getrennt.
- **Rechenfehler behoben:** Buchungsbuch-Posten mit „bezahlt“ über dem Plan und ohne erfassten Betrag (Import/Sync/Altdaten) zählten in `cost()` und `ledgerRows` nur mit dem Planwert; jetzt zählt das Bezahlte. Die Eingabegrenze beim Bearbeiten bleibt der Planwert.
- **Oberfläche:** Kosten → Budget hat den Abschnitt „Plan und Ist“ (sobald Geld geflossen ist oder die Reise läuft/vorbei ist), der Heute-Block unterwegs eine Zeile „Heute ausgegeben · bisher · Hochrechnung“ mit „+ Ausgabe erfassen“. Erfassen: Betrag zuerst, Bezeichnung freiwillig (leer = Kategorie), zuletzt Zahlende/r vorgewählt; Vorschau/Bestätigung bleibt.
- Kein Speicherfeld, kein Formatwechsel. Geteilte Dateien: je eine Zeile in `app/zahlungsbuch.js` (`budgetSection`), `app/ansichten.js` (`todayBlock`), `index.html`, `sw.js` (Dateiliste, Version unverändert v30: Netz zuerst, ohne Datei fehlt nur der Abschnitt), Build-Listen; `app/kosten.js` (Topf-Kennzeichen, bezahlt über Plan).

Tests (16.11., Cloud-Container): `npm test` (neu `istvergleich`, 95 Prüfungen), `test:browser`, `build`, `check:artifact` grün. Darstellung in Chromium bei 390 px hell/dunkel angesehen (kein seitliches Scrollen). Nicht getestet: iPhone, Safari.

Nachtrag (16.11. abends): **„Das war ein geplanter Posten“** beim Erfassen. Wer eine geplante Unternehmung vor Ort bezahlt, wählt sie aus; die Zahlung landet beim Posten im Buchungsbuch (`paid`, Zahler, über Plan → Betrag) statt als zusätzliche Ausgabe, die Gesamtkosten steigen nur um einen Mehrpreis. Angeboten werden offene Posten ohne Töpfe, Unterkunft und Storno, heute geplante zuerst; bei einem schon anderen Zahler eine klare Meldung. Tests: `istvergleich` jetzt 115 Prüfungen, `npm test`, `test:browser` grün; Ablauf in Chromium 390 px durchgeklickt (Erfassen → Vorschau → Speichern). Nicht getestet: iPhone, Safari.

Nächster Schritt: Verknüpfung Ausgabe ↔ Posten als Format-5-Feld (`expenses[i].plan`) erst nach `F5_WRITE = true`; Kategorien Gebühren/Schneesport für Ausgaben nur mit Formatwechsel.

## Reisestil: eigene Stile Camping, Aktivurlaub, Fernreise (Claude, 16.11. abends)

Entscheidung Philipp 16.11. („Eigene Stile“). `app/reisestil.js`: drei neue Werte für `t.type` mit Satz, Bereichsnamen („Platz & Anreise“, „Touren & Programm“) und Hinweisen (Platzregeln, Wintercamping; Ruhetag, Tourwetter; Zeitzone, ruhiger Ankunftstag). Die Vorlagen Camping, Aktivurlaub und Fernreise legen jetzt diese Stile an; bestehende Reisen bleiben unverändert. Entdecken: Wunsch „Selbst in Bewegung kommen“ als Muss mit mindestens 2 Nächten → Aktivurlaub. Kein Speicherfeld, keine Berechnung geändert. Packpunkte je Stil liegen beim Packlisten-Thread (`packlogic.js`).

Tests (16.11., Cloud-Container): `npm test` (`reisestil` um die drei Stile erweitert, `module` kennt die Typen), `test:browser` grün. Nicht getestet: iPhone, Safari.

## Reisestil: der Planer passt sich an die Art der Reise an (Claude, 16.11.)

Thread „Planer an Reisestil anpassen“ (Auftrag Philipp 16.11.). Konzept `docs/REISESTIL.md`. Kein neues Speicherfeld, keine Berechnung geändert: der Stil ist das vorhandene Feld `t.type`.
- **Neuer Teil `app/reisestil.js`** (App jetzt 31 Teile, geladen nach `kosten.js` und `packliste.js`): acht Stile (Tagesausflug, Wochenende, Städtetrip, **Wellness-Auszeit** neu, **Rundreise & Roadtrip**, Bade- & Sommerurlaub, Winter, **Familienurlaub** neu) mit Satz, Tempo-Vorgabe (ruhig für Wellness und Familie, sonst ausgewogen; „aktiv“ nur als eigene Wahl über `t.pace`), Bereichsnamen, leisen Teilen und Startteil.
- **Leise Teile statt starrer Vorgaben:** Tagesausflug ohne „Angebote vergleichen“, „Pakete“ nur mit Paket-Katalog. Ein Teil mit Inhalt oder der gerade geöffnete Teil bleibt immer sichtbar; alle Adressen bleiben gültig; im Überblick (aufklappbar „Reisestil“) mit Link und dem Schalter „Immer alle Teile zeigen“ (je Browser, `rp-stil`).
- **Bereichsnamen:** Tagesausflug „Ziel & Anreise“, Rundreise „Route & Unterkünfte“. Städtetrip öffnet „Programm“ bei den Ideen.
- **Als Nächstes** bekommt Stil-Hinweise: Rundreise ohne Etappen, Etappen-Nächte ≠ Reisedauer (Wichtig), Etappe über 5 Std.; Tagesausflug mit über 4 Std. Fahrt; Familie: Pausen, Regenidee, Ermäßigungen prüfen; Wellness: Spa-Termine anfragen; Städtetrip: Parken, Nahverkehrsticket.
- **Eckdaten / Neue Reise:** unter „Art“ ein Satz, wie sich der Planer einrichtet. **Vorlagen:** Wellness legt `wellness` an, neue Vorlage „Familienurlaub“. **Entdecken:** Profil „Mit Kindern“ mit Übernachtung → Familienurlaub, Therme bei 1–3 Nächten → Wellness.
- Schnittstelle `styleOf(t)` → `{key,label,pace,paceSrc}`; der Thread „Fixpunkte und Pufferzeiten“ liest `pace`. `t.pace` (Format-5-Vorschlag) hat Vorrang, sobald es geschrieben werden kann.
- Einbindungen: je ein abgesicherter Aufruf in `app/aufbau.js` (Startteil, Teilleiste, Bereichsname, Als Nächstes), `app/unterseiten.js` (Bereichsname), `app/ansichten.js` (Eckdaten, Überblick), `app/entdecken.js` (Stil beim Anlegen); `index.html` (der Service Worker übernimmt die Dateiliste seit dem Offline-Paket aus `index.html`). Ältere App-Stände zeigen die neuen Stile als „Reise“ und behalten den Wert.

Tests (16.11., Cloud-Container): `npm test` (neu `reisestil`, Stil/Tempo, leise Teile, Startteil, Hinweise, Vorlagen, Entdecken, Kosten unabhängig vom Stil; `module` kennt die neuen Typen), `test:browser` grün; Neue Reise und Überblick in Chromium bei 390 px angesehen. Nicht getestet: iPhone, Safari.

Nächster Schritt: Packlisten je Stil (Thread „Check- und Packlisten“), `origin_tpl` mit Format 5, Rückmeldung Philipp zu den acht Stilen (REISESTIL §6).

## Format 5 in der App lesen (Lese-Release, Claude, 16.11.)

SCHEMA_V5 §8 Schritt 3. Die App lädt `v5logic.js` und liest Format-5-Reisen, schreibt aber selbst noch keine (`F5_WRITE = false` in `app/v3.js`): keine bestehende Reise wird angehoben.
- `SCHEMA_MAX = 5`; `validateExtras` prüft Format 5 mit `validateV5` (unbekannte Personen, Felder nur ab Format 5, Version 6 abgelehnt). `migrateTrip` gibt eine v5-Reise unverändert zurück.
- Speicher: der Rückstufungsschutz gilt allgemein (5 → 4 wird abgelehnt). Sync, Sicherung, Import und Fotos behalten alle v5-Felder unverändert (`serializeTrip5`); `F4_SERVER_MAX = 5` passend zur Migration vom 15.11.
- Ältere App-Stände ohne `v5logic.js` zeigen eine v5-Serverzeile als „neuere Version“ und lehnen v5-Sicherungen ab, statt sie zu kürzen (getestet).
- Geteilte Dateien (`app/v3.js`, `app/ereignisse.js`, `app/speicher.js`, `app/format4.js`, eine Zeile in `index.html`, `sw.js`, Build-Listen); keine Darstellung geändert. Service Worker `reiseplaner-v30`.

Tests (16.11., Cloud-Container): `npm test` (neu `format5-app`, 6 Prüfungen: Prüfung, Feldtreue beim Bearbeiten, keine Rückstufung, Sicherung/Import, Fotos in v5, älterer Stand, Sync über zwei Geräte), `test:browser`, `test:format4-browser`, `test:fotos-browser`, `build`, `check:artifact` grün. `test:db`/`test:e2e` laufen in CI. Ob die Migration vom 15.11. in Produktion angekommen ist, ist von hier nicht prüfbar (Supabase-Dashboard → Database → Migrations: `20261115190000_trips_schema_v5`). Nicht getestet: iPhone, Safari.

Nachtrag (16.11.): `deadlines()` (app/fristen.js) liest jetzt auch die Format-5-Felder, sobald es sie in einer Reise gibt: Storno-Stufen der gebuchten Unterkunft und gebuchter Buchungsbuch-Posten (`cancel:<key>:<n>`, „Jetzt: noch 11 Tage kostenlos“, „Ab dann: Stornogebühr 30 % = 204,00 €“; vergangene Stufen entfallen), offene Raten aus dem Zahlungsplan (`plan:<angebot>:<rate>`, bezahlt nach Fälligkeit verrechnet, ohne Preis „Betrag noch unbekannt“) und eigene Aufgaben (`task:<id>`, mit Zuständigkeit, erledigt). Fahrplan, „Als Nächstes“ und Kalender zeigen sie damit automatisch. Format 3/4 unverändert. Test `tests/fristen5.cjs` (4 Prüfungen). Eingeben lassen sich die Felder erst mit `F5_WRITE = true`.

Nächster Schritt: nach einigen Tagen ohne Auffälligkeiten `F5_WRITE = true`, dann Eingabe für Stornobedingungen (M02.2), Zahlungsplan (M08.2), Gästekarten-Status (M09.3).


## Bedienung Schritt 5: Hinweise kurz, Einzelheiten auf Wunsch (Claude, 16.11. abends)

- Neuer Helfer `mehrInfo(label, html)` (app/ansichten.js): ein kurzer Satz bleibt sichtbar, die Einzelheiten stehen in einer schlichten Aufklappzeile (`details.mehr-info`).
- Unterkunftskarten: Die lange Preisherkunft steht unter „Woher kommt der Preis?“. Sichtbar bleiben Betrag, „Planwert“ oder „laut Abfrage“ und bei älteren oder unklaren Preisen der Hinweis „Preis älter oder unklar: beim Anbieter neu abfragen“.
- Unterkunft, Pakete und „Auf euren Lieblingsseiten suchen“: Einleitung auf den Kernsatz gekürzt (keine Zusagen, keine Live-Preise, Übernehmen ersetzt den Tagesplan), Rest unter „Woher die Preise kommen“, „Was beim Übernehmen passiert“, „Was ihr beim Anbieter prüfen solltet“. Kein Hinweis entfernt.
- Große Schrift: Auswahl-Chips (`.chipbtn`) brechen am schmalen Handy um („Mit Ski-/Snowboardkurs“ ragte bei 320 px und 200 % Schrift über den Rand).
- Geprüft: `npm test` grün; gezielt 200 % Schrift bei 320 und 390 px auf zwölf Ansichten mit zu- und aufgeklappten Ebenen ohne Überlauf. Vollständiger Klicktest in GitHub Actions (Philipps Entscheidung 16.11.). Kein iPhone-/Safari-Test.

## Bedienung Schritt 4: Kosten ohne doppelte Bereichsliste (Claude, 16.11.)

- `budgetSection` (app/zahlungsbuch.js): Die Tabelle „Je Bereich“ (Plan, Aktuell, Fest, Bezahlt) liegt in `fold('budget-bereiche')`. Sie startet zugeklappt, solange kein Bereich feste, bezahlte oder geänderte Beträge hat, weil sie dann nur die „Aufstellung“ darunter wiederholt; sonst startet sie offen. Zahlen unverändert aus budgetCheck. Handy 390 px, Beispielreise: 3129 px → 2762 px.
- Tagesplan: Die Kopfzeile der Wege-Ebene nennt Anzahl und Zeit (`wegeKurz` aus app/wege.js).
- Geprüft: `npm test` grün; gezielt 200 % Schrift bei 320 und 390 px auf neun Ansichten ohne Überlauf. Vollständiger Klicktest in GitHub Actions. Kein iPhone-/Safari-Test.

## Bedienung Schritt 3: Tagesplan bleibt beim Plan (Claude, 16.11.)

- `planExtras` (app/ansichten.js) legt „Wege zwischen den Punkten“ (`fold('plan-wege')`) und „Fixpunkte & Puffer“ (`fold('plan-fix')`) als Ebenen unter den Tagesplan. Inhalte kommen unverändert aus app/wege.js und app/fixpunkte.js; die Kopfzeile nennt, wie viele Tage zu prüfen sind. Handy 390 px, Beispielreise: 4171 px → 2339 px.
- Große Schrift am schmalen Handy: `.btn`, `.lnk`, `.opt` und „+ Hinzufügen“ brechen um. Anlass: „Familienurlaub“ (neue Reiseart) machte „Neue Reise“ bei 320 px und 200 % Schrift 2 px zu breit; dazu ragten „Lokale Sicherungspunkte“ und ein Portal-Verweis über den Rand.
- tests/browser.cjs: Die Prüfung „letzter Inhalt nicht unter der Tab-Leiste“ erkennt jetzt auch verschachtelte zugeklappte Aufklapper.
- Geprüft: `npm test` grün. `npm run test:browser` mit CI-Schrift lief lokal bis zur 200-%-Prüfung „Neue Reise“ (dort der oben genannte Fehler, danach behoben); nach der Korrektur nur gezielt nachgeprüft: 200 % Schrift bei 320 und 390 px auf Reisen, Neue Reise, Überblick, Kosten, Tagesplan, Angebote vergleichen, Ort & Unterkunft, Entdecken, Konto, jeweils mit zu- und aufgeklappten Ebenen ohne Überlauf und ohne abgeschnittenen Text. Der vollständige Klicktest läuft in GitHub Actions. Kein iPhone-/Safari-Test.

## Bedienung Schritt 2: „Ort & Unterkunft“ kürzer (Claude, 16.11.)

- `tUnterkunft` (app/ansichten.js): Ist ein Ort gewählt, steht nur dessen Karte offen; die übrigen liegen in der Ebene „Anderen Ort wählen“ (`fold('ort-andere')`), die während der Rückfrage „Ort wechseln?“ offen bleibt. Ohne gewählten Ort wie bisher alle Karten. Gleiche Knöpfe und Kennungen.
- Handy 390 px, Beispielreise: Seitenlänge 5582 px → 4643 px.
- Geprüft: `npm test` und `npm run test:browser` mit CI-Schrift grün. Kein iPhone-/Safari-Test.

## Bedienung Schritt 1: „Angebote vergleichen“ entschlackt (Claude, 16.11.)

- `tSuche` (app/ereignisse.js) zeigt nur noch drei Grundfilter (Ort, Höchstpreis, Sortierung). Fahrzeit, Bewertung, Art, Anbieter, Muss/Wunsch-Merkmale und die beiden Häkchen liegen in der Ebene „Weitere Filter“ (`fold('suche-filter')`); sie bleibt offen, solange dort ein Filter aktiv ist (Wünsche zählen nicht als aktiver Filter, stehen aber in der Kopfzeile).
- Suchprofile (`suche-profile`) und „Ideen, wenn nichts passt“ (`suche-ideen`) sind Ebenen; Abschnitte neu nummeriert 1–4. Gleiche Felder, gleiche `data-`Kennungen, keine Änderung an Filterlogik oder Daten.
- Handy 390 px, Beispielreise: Seitenlänge 5926 px → 4111 px.
- tests/browser.cjs klappt die Ebenen vor der Eingabe auf und prüft, dass „Weitere Filter“ anfangs zu ist.
- Geprüft: `npm test` und `npm run test:browser` mit CI-Schrift grün. Kein iPhone-/Safari-Test.

## Oberfläche Schritt 5: Tageslisten in Reisemappe und Heute (Claude, 16.11.)

- `dayList` (app/ansichten.js) ordnet jeden Punkt neu: Zeitfenster als eigene Zeile, Titel hervorgehoben, „Info“ und „Karte“ gesammelt in einer Zeile darunter statt mitten im Fließtext. Gleiche Inhalte und Reihenfolge, nur Darstellung.
- Überblick „Euer Plan“: Der Verweis „Inserat“ ist nur noch so breit wie sein Text.
- Geprüft: `npm test` und `npm run test:browser` mit CI-Schrift (DejaVu Sans) grün. Kein iPhone-/Safari-Test.

## Oberfläche Schritt 4: Karten und „Neue Reise“ (Claude, 16.11.)

Nur Darstellung (`app/ansichten.js`, `app.css`); keine Berechnung, kein Speicherformat, `index.html` und `sw.js` unverändert (weiter `reiseplaner-v30`).
- **Neue Reise und Eckdaten** (`tripForm`): fünf Gruppen mit Überschrift statt einer langen Feldliste (Was für eine Reise? · Wann? · Wer und wie viel? · Anreise · Ideen). Dieselben Felder und `data-f`, nur neu geordnet: Datum steht beim Zeitraum, Start-Ort und Zeiten bei der Anreise.
- **Ortskarten:** Vor- und Nachteile mit Plus- und Minus-Zeichen und unsichtbarem Wort „Vorteil:“/„Nachteil:“ für Vorlesehilfen (bisher nur über gedämpfte Farbe unterscheidbar).
- **Gewählter Ort, gewählte Unterkunft:** Karte farbig hinterlegt, Kennzeichen „✓ ausgewählt“ deutlich; **Ideen:** Preiszeile abgesetzt.

Tests (16.11., Cloud-Container, auf Stand `6a14887`): `npm test`, `test:browser` mit der CI-Schrift (DejaVu Sans) grün. Nicht getestet: iPhone, Safari.

## Oberfläche Schritt 3: Kosten, Tagesplan, Entdecken (Claude, 16.11.)

Thread „UI neu gestalten und animieren“, Auftrag Philipp 16.11. („in die Tiefe weiterentwickeln“). Nur Darstellung; keine Berechnung, kein Speicherformat, `index.html` und `sw.js` unverändert.
- **Kosten** (`budgetSection` in `app/zahlungsbuch.js`, `app.css`): Spielraum als große Zahl. Der Budgetbalken zeigt den festen Teil voll und den noch geschätzten Teil schraffiert, dieselben Zeichen stehen an den Kacheln „Fest“ und „Noch geschätzt“ (Bedeutung weiter als Text, `aria-label` nennt den festen Betrag). Über Budget färbt den Balken zusätzlich zum Satz „über dem Budget“. Die Aufstellung ist eine Liste mit rechtsbündigen Beträgen. Zahlen und Texte kommen unverändert aus `budgetCheck`.
- **Tagesplan** (`planDayPicker` in `app/ansichten.js`, `planStep` in `app/tagesplan.js`): Tageszeiten als Zeitstrahl, Punkte als Karten, „+ Hinzufügen“ beschriftet statt leerer gestrichelter Felder. Am Handy zusätzlich Knöpfe „Vorheriger/Nächster Reisetag“ neben der Tagesauswahl; sie stellen nur die vorhandene Auswahl `#plan-day` um.
- **Entdecken** (`app/entdecken.js` nur eine Klasse `cat-go`): Am Handy bleibt „Ziele finden“ beim Ausfüllen über der Tab-Leiste erreichbar, sobald ein Abfahrtsort gewählt ist; Wunschkarten sind bis 480 px kompakter (Feldbeschriftung bleibt für Vorlesehilfen).

Tests (16.11., Cloud-Container, auf Stand `0ef05dd`): `npm test`, `test:browser` mit der CI-Schrift (DejaVu Sans) grün; Tag vor/zurück in Chromium bei 390 px von Hand durchgeklickt (Grenzen gesperrt, Fokus bleibt auf dem Knopf). Nicht getestet: iPhone, Safari. `:has()` und `color-mix()` fehlen in sehr alten Browsern; dort bleibt die Suchzeile an ihrem Platz und die Schraffur fällt weg.

Nächster Schritt: Ideen und Unterkunftskarten, Neue Reise (Formular in Schritten), danach `app.css` zusammenführen.

## Datenbank nimmt Format 5 an (Claude, 15.11. abends)

- Freigabe Philipp 15.11. („Ja, nach lokalem Test live“): Migration `20261115190000_trips_schema_v5.sql` erlaubt `schema_version` 2–5; bestehende Zeilen unverändert, Rückstufungsschutz gilt auch für 5 → 4/3/2 (SCHEMA_V5 §8 Schritt 2).
- Damals schrieb die App höchstens Format 4; seit 16.11. liest sie Format 5 (oben).

Tests (15.11., Cloud-Container, lokaler Supabase frisch mit allen Migrationen): `supabase db lint` ohne Befund, `REQUIRE_DB=1 npm run test:db` (neu: Format 5 erlaubt, 6 abgelehnt, keine Rückstufung 5 → 4, v5-Felder unverändert zurückgelesen), `test:e2e`, `npm test` grün. Produktion nicht von hier prüfbar; Einspielen über die Supabase-GitHub-Anbindung beim Push.

## Oberfläche: Bewegung und Feinschliff, Schritt 1 (Claude, 15.11.)

Thread „UI neu gestalten und animieren“ (Auftrag Philipp 15.11.). Nur Darstellung; kein Speicherformat, keine Berechnung, keine Konto- oder Supabase-Anbindung berührt.
- **Neuer Teil `app/bewegung.js`** (App jetzt 27 Teile): Seitenwechsel blenden gestaffelt ein, mit Richtung (tiefer hinein von rechts, zurück von links, Nachbarteil und Hauptseiten von unten). Das läuft nur bei einem echten Seitenwechsel in `go()` (Klasse `rp-enter` an `#view`), nie beim bloßen Neuzeichnen nach einer Eingabe. Blätter gleiten herein; beim Schließen wird das echte Blatt wie bisher sofort entfernt (Fokus, Zustand), für das Auge gleitet eine nicht bedienbare Kopie ohne Kennungen hinaus. Aufklappflächen öffnen weich (Höhe über `::details-content`, wo der Browser es kann, sonst nur Einblenden).
- **`app.css`, neuer Abschnitt „Feinschliff und Bewegung“ am Ende:** Zeit- und Schattenwerte als Variablen, Rückmeldung beim Antippen für Knöpfe, Karten und Listenzeilen (ohne Hover), Balken wachsen beim Seitenwechsel, Meldung unten blendet ein, eigener Aufklapp-Pfeil, der sich mitdreht. Seitenüberschriften im Reisebuch-Stil mit Serifen (Systemschrift, keine neue Schriftdatei), Kleintexte einheitlich in der Grundschrift statt Schreibmaschinenschrift. Tab-Leiste am Handy leicht durchscheinend.
- **Behoben:** Zähler in der Seitenleiste der Reise standen am Desktop über den Rand; zugeklappte Flächen („Mit einer Vorlage starten“, „weitere Punkte“) hatten unten eine Leerfläche.
- „Bewegung reduzieren“: `bewegung.js` tut dann nichts, jede Animation und jeder Übergang des Abschnitts steht zusätzlich hinter `prefers-reduced-motion:no-preference` (geprüft in `tests/bewegung.cjs`).
- Aufrufstellen: je eine abgesicherte Zeile in `app/routing.js` (`go`) und `app/blaetter.js` (`openSheet`, `closeSheet`). Service Worker `reiseplaner-v29`.

Tests (15.11., Cloud-Container, auf Stand `45b830a`): `npm test` (neu `bewegung`, 28 Prüfungen), `test:browser`, `test:format4-browser`, `test:fotos-browser`, `test:print-browser`, `build`, `check:artifact` grün. `test:db`/`test:e2e` lokal nicht gelaufen (läuft in CI). Bewegung in Chromium mit Zwischenbildern angesehen (Handy 390 px hell/dunkel, Desktop). Nicht getestet: iPhone, Safari (dort ohne Höhen-Übergang beim Aufklappen, falls `::details-content` fehlt).

Nachtrag Schritt 2 (15.11., gleicher Tag): Checkliste als ruhige Liste mit Trennlinien statt einzelner Kästen (Erledigtes zusätzlich durchgestrichen, Häkchen bleibt das Zeichen), Teilleiste am Handy mit gleich breiten Feldern in einer Zeile, Kopfzeile der Unterseiten am Handy leicht durchscheinend, Wegweiser-Kommentar am Anfang von `app.css`. Service Worker bleibt `reiseplaner-v29` (Netz zuerst, nur `app.css` geändert). Tests: `npm test`, `test:browser` grün.

Nächster Schritt: `app.css` aufräumen (die historisch geschichteten Abschnitte zu einem geordneten Stylesheet zusammenführen, mit Vorher/Nachher-Vergleich der berechneten Stile), danach Ansichten einzeln durchgehen (Kosten, Tagesplan, Entdecken).

## Format-5-Vertrag, Fotos freigeschaltet, Ortssuche-Takt, Systemplan (Claude, 15.11.)

Thread „Offene Punkte weiterentwickeln“ (nur Logik, Daten und Doku; die Oberfläche gestaltet parallel ein eigener Thread neu).
- **Fotos und Reisebücher freigeschaltet:** `F4_WRITE = true` (`app/format4.js`). Seit 23.10. Lese-Release, seit 24.10. nimmt die Datenbank Format 4 an. Die erste Reise mit Foto wird nach Bestätigung auf Format 4 gehoben. Fotos bleiben auf dem Gerät; Cloud-Upload fehlt weiterhin (Systemplan §6.4).
- **Format 5 als Vertrag (`docs/SCHEMA_V5.md`, `v5logic.js`, `window.RPV5`):** alle Reise-Felder der Module M01–M12 in einer Version, mit Prüfung, Feldtreue, keine Rückstufung, Anheben nur über `candidate5` (übernimmt `cardConfirmed` in `guestCards` ohne Statuswechsel). Rechenregeln Cent-genau: Stornogebühr zum Stichtag mit Zeitzonen (`cancelFee`, R1–R9), Zahlungsplan mit exaktem Rest und Ratenstatus (O7/O8), Preisstände (gebucht bleibt Buchungsbetrag, Hinweis „Umbuchung prüfen“), Budget „nicht sicher“ bei offenen Posten, Ausweis-/Versicherungsprüfung, Fremdwährung, Ausgabefilter ohne Codes und Unterlagen. **Nicht in der App verdrahtet, keine Migration**: die App bleibt bei Format ≤ 4 und lehnt v5-Sicherungen ab (getestet).
- **Ortssuche (Nominatim):** höchstens eine Anfrage je Sekunde (`nominatimFetch` in `app/reise.js`, genutzt auch in `app/entdecken.js`); vorher suchte die Streckenberechnung Start und Ziel direkt nacheinander. Geprüft: keine Suche beim Tippen.
- **Systemplan (`docs/PLAN_SYSTEME.md`):** Stand, Lücken und Reihenfolge je System (Kosten, Zahlungsbuch, Fristen, Speicherung, Konto/Zugriff, Fotos, Dienste).
- Service Worker `reiseplaner-v28` (bzw. nächste freie Nummer nach dem Oberflächen-Thread). Kein neues Speicherformat in der App.

Tests (15.11., Cloud-Container): `npm test` (neu `v5logic` mit 15 Gruppen, 41 Ablehnungsfällen und G-R12 gegen die echte `cost()`, neu `nominatim`), `test:browser`, `test:fotos-browser`, `test:format4-browser`, `build`, `check:artifact` grün. `test:db`/`test:e2e` nicht gelaufen (keine Datenbankänderung; CI). Nicht getestet: iPhone, Safari.

Nächster Schritt: Format-5-Migration lokal prüfen und **Philipps Freigabe** einholen (Produktion beim Push), danach Lese-Release (SCHEMA_V5 §8) abgestimmt mit dem Oberflächen-Thread.


## Reise duplizieren korrigiert, Varianten und Plattformschicht (Claude, 24.10.)

Zwei Pakete aus dem Thread „Module und Plattformen planen“ (`pakete/varianten/`, `pakete/plattform/`), eingebunden:
- **Fehler behoben:** „Reise duplizieren“ hat bisher Zahlungen, gebuchte Angebote, Tagebuch und Fotoverweise mitkopiert, sodass bezahlte Beträge in der Kopie noch einmal auftauchten, und konnte Titel über 80 Zeichen erzeugen. Jetzt übernimmt die Kopie nur Planinhalte (`variantCopy`, `app/varianten.js`, M05.1) und sagt, was nicht übernommen wurde.
- **Plattformschicht (`platform.js`, `window.RPPlatform`, P00 A1):** Datei speichern, Teilen, Drucken und Standort laufen über eine Schicht, mit dem bisherigen Weg als Rückfall (Kosten, Format 4, Sicherung, Entdecken).
- Service Worker `reiseplaner-v27`, App 26 Teile. Kein Speicherformat, keine Migration. `check-artifact` kennt `platform.js`.

Tests (24.10., Cloud-Container): `npm test` (neu `platform`, `varianten`), `test:browser` mit CI-Schrift, `test:format4-browser`, `test:fotos-browser`, `test:print-browser`, `build`, `check:artifact` grün. `test:db`/`test:e2e` lokal nicht gelaufen (läuft in CI). Nicht getestet: iPhone, Safari.

## Datenbank nimmt Format 4 an (Claude, 24.10.)

- Freigabe Philipp 24.10. (nach lokalen Tests): Migration `20261024060000_trips_schema_v4.sql` erlaubt `schema_version` 2, 3 und 4. Bestehende Zeilen bleiben unverändert, der Rückstufungsschutz gilt auch für 4 → 3/2. Bilddateien liegen weiterhin nicht in der Datenbank, nur die Foto-Einträge.
- App: `F4_SERVER_MAX = 4`. Format-4-Reisen im Konto werden jetzt gesendet; Reisen, die vorher als „nur auf diesem Gerät (Format 4)“ warteten, gehen beim nächsten Abgleich hoch (tests/format4.cjs 5b). `F4_WRITE` bleibt vorerst `false` (Lese-Release, seit 23.10. live).
- Fotostandorte (`lat/lon`) der Einträge gehen mit dem Konto an alle Mitglieder der Reise (Philipp 19.10.: Standort bleibt in der App); Export und geteilte Bücher entfernen ihn weiterhin.
- Service Worker `reiseplaner-v26`.

Tests (24.10., Cloud-Container, lokaler Supabase nach `supabase db reset`): `supabase db lint`, `REQUIRE_DB=1 npm run test:db` (Format 4 erlaubt, 5 abgelehnt, keine Rückstufung 4 → 3, 2000 Foto-Einträge passen: 0,6 MB JSON, 27 KB gespeichert), `test:e2e`, `npm test`, `test:browser` mit CI-Schrift, `test:format4-browser`, `test:fotos-browser` grün. Produktion nicht von hier prüfbar (Proxy); Deployment über die Supabase-GitHub-Anbindung beim Push.


## Einfacher Aufbau A3 + A4 (Claude, 23.10.)

- A3 Startseite und A4 Kosten und Ideen in aufklappbaren Ebenen (Thread „Einfacher Aufbau des Planers“, Details `pakete/aufbau/EINBINDUNG.md`, Nachtrag). Kein Speicherformat, keine Berechnung geändert. Service Worker `reiseplaner-v25`.
- Tests (23.10., Cloud-Container): `npm test`, `test:browser` mit CI-Schrift, `test:fotos-browser`, `test:print-browser`, `build`, `check:artifact` grün; `test:e2e` lokal nicht gelaufen (läuft in CI). Nicht getestet: iPhone, Safari.

## Einfacher Aufbau A1 + A2 (Claude, 23.10.)

Paket aus dem Thread „Einfacher Aufbau des Planers“ (`app/aufbau.js`, Konzept `pakete/aufbau/KONZEPT.md`), eingebunden auf den Stand mit Gästekarten und Fristen:
- Eine Reise hat fünf Bereiche statt zehn Reiter: Überblick · Ziel & Unterkunft · Programm · Kosten · Unterlagen, mit Teilleiste für die Teile. Umbenannt: Reisefinder → Angebote vergleichen, Angebote → Pakete, Unternehmungen → Ideen. Alle Adressen `#r-<id>-<teil>` bleiben gültig. „Darstellung“ nur noch im Konto.
- Überblick mit einer Liste „Als Nächstes“ (aus `deadlines()`, nächsten Schritten und Plan-Check, ohne Dubletten, Warnungen immer sichtbar), Kosten dort nur kurz.
- Service Worker `reiseplaner-v24`, App 25 Teile. Kein Speicherformat und keine Berechnung geändert.

Tests (23.10., Cloud-Container): `npm test` (neu `aufbau`), `test:browser` mit CI-Schrift, `test:fotos-browser`, `test:format4-browser`, `test:print-browser`, `build`, `check:artifact` grün. Nicht getestet: iPhone, Safari.

## Gästekarten-Rechnung und Fristen-Funktion (Claude, 23.10.)

Zwei parallele Pakete (eigene Threads, eigene Dateien), eingebunden und gemeinsam getestet:

- **M09.1 Gästekarten (`app/gaestekarten.js`):** Die Kartenlogik aus `cost()` ist jetzt die reine Funktion `cardPricing`. Nur bestätigte Karten senken die Rechnung; ein unbestätigter Vorteil steht getrennt in `cost(t).card.possible`, nie in der Summe. Tageslimit chronologisch (Philipp 23.10.): erste Top-Leistung des Tages frei. `cost()` rechnet in 188 geprüften Reisen centgenau wie vorher (G-R12). Gleichstand am selben Tag und in derselben Tageszeit ohne Uhrzeit entscheidet jetzt die `uid` statt der Reihenfolge. Oberfläche folgt mit M09.4.
- **M02.1 Fristen (`app/fristen.js`):** `deadlines(t, now)` als reine Funktion (Zeitzone, Sommerzeit, Check-in-Uhrzeit, Erstattung erwartet, Stornogebühr unbekannt), Fahrplan (`departurePlan`) nutzt sie, Kalender-Erinnerungen mit festen UIDs, Übersicht über alle Reisen (7 Tage).
- Service Worker `reiseplaner-v23`, App 24 Teile. `rp-trips` unverändert.

Tests (23.10., Cloud-Container): `npm test` (neu `gaestekarten`, `fristen`), `test:browser` mit der CI-Schrift (DejaVu Sans), `test:fotos-browser`, `test:print-browser`, `build`, `check:artifact` grün. Nicht getestet: iPhone, Safari.

## Veröffentlichung auf main und GitHub Pages (Claude, 23.10.)

- Philipp 23.10.: keine Handy-App vorerst (zu teuer), stattdessen Website ausbauen; Push auf `main`/GitHub Pages wieder erlaubt. Die lokal seit 17.10. entstandenen Stände (P0.2a/b, P0.4, P0.5, P0.6, P0.7, Pakete 1–9) gehen damit auf `main`.
- **Lese-Release Format 4:** veröffentlicht mit `F4_WRITE = false` (SCHEMA_V4 §6, EINBINDUNG format4-app §4). Vorhandene Format-4-Reisen werden gelesen und unverändert zurückgeschrieben, aber keine Reise wird neu angehoben. „Fotos hinzufügen“ zeigt stattdessen „wird mit einem der nächsten Updates freigeschaltet“. Grund: Ein noch offener alter Tab würde eine Format-4-Reise als beschädigt sehen. Nach einigen Tagen folgt `true`.
- Tests prüfen den Schreibweg weiterhin (sie setzen `F4_WRITE` im Test auf `true`); neu geprüft: Lese-Release ohne Hinzufügen-Knopf (tests/fotos.cjs).
- Service Worker `reiseplaner-v22`. `rp-trips` unverändert.
- Für die Anmeldung per Code (P0.7) muss die Vorlage „Magic Link“ im Supabase-Dashboard `{{ .Token }}` enthalten (Philipp, Dashboard). Bis dahin funktioniert der Link in der E-Mail weiter.
- F:\LMNT\Reiseplaner war am 23.10. aus; Abgleich, sobald der Rechner wieder an ist (Dateien unter `/mnt/project-files/reiseplaner/`).

Tests (23.10., Cloud-Container): `npm test`, `test:browser`, `test:format4-browser`, `test:fotos-browser`, `test:print-browser`, `test:photos-browser`, `build`, `check:artifact` grün. Nicht getestet: iPhone, Safari/WebKit, Produktion vor dem Deployment.

## Fotos, Format 4 und Reisebuch-Druck zusammengeführt (Claude, 20.10., lokal)

Drei parallele Pakete (eigene Threads, eigene Dateien), von Claude eingebunden und gemeinsam getestet:

- **Paket 7 Format 4 im Speicher (`app/format4.js`):**
  - Reisen mit Fotos und Reisebüchern (schemaVersion 4) werden geladen, geprüft und unverändert zurückgeschrieben.
  - Eine Reise wird erst beim ersten Foto bzw. gespeicherten Buch auf Format 4 gehoben, mit sichtbarem Hinweis und ausdrücklicher Bestätigung; danach bleibt sie 4 (keine Rückstufung, Feldtreue geprüft). Storno, Abschnitte, Mitreisende und Tagebuch rechnen in Format 4 weiter.
  - **Konto:** Die Datenbank erlaubt nur Format 2 und 3 (`check (schema_version in (2, 3))`, Migration 20261015160000). Reisen in Format 4 bleiben deshalb sichtbar „nur auf diesem Gerät (Format 4)“, werden nicht gesendet und gehen nicht verloren; andere Reisen synchronisieren weiter.
  - **Migrationsvorschlag für Philipp** (nicht angelegt, Produktionsänderung): `pakete/format4-app/EINBINDUNG.md` §5. Danach genügt `F4_SERVER_MAX = 4`.
  - **Sicherung:** JSON-Sicherung behält Foto-Einträge und Bücher, aber keine Bilder, mit sichtbarem Hinweis. Neu: „Mit Fotos sichern“ als Archiv `.reiseplaner` (ZIP), Standort standardmäßig entfernt, wahlweise mitsichern. Import prüft Inhaltsverzeichnis, Pfade, CRC und Prüfsummen vor dem Ablegen und baut bei Fehlern zurück.
  - Bekannte Grenze: Ein noch offener alter Tab (Service Worker v18 oder älter) sieht eine Format-4-Reise als „beschädigt“ und sperrt sich; nichts geht still verloren, aber dort nicht „Zurücksetzen“ wählen. Vor einer Veröffentlichung zuerst mit `F4_WRITE = false` ausliefern (SCHEMA_V4 §6).
- **Paket 8 Foto-Import und Fotoansicht (`app/fotos.js`):** Im Tagesplan einer Reise „Fotos hinzufügen“ (mehrere Dateien), nacheinander verkleinert und in der Fotoablage abgelegt, dann Prüfliste „passt / ändern“ mit Korb „ohne Tag“. Erst „Übernehmen und speichern“ (beim ersten Foto zusätzlich „Umstellen und speichern“) schreibt in die Reise; Abbrechen räumt die Ablage. Vorschaubilder je Tag, Fotoblatt mit Aufnahmezeit, Ort als Text und OpenStreetMap-Link (Philipp: Standort bleibt), Löschen mit Rückfrage, „Fotos eurer Reisen“ in Erinnerungen, echte Bilder in der Reisebuch-Vorschau. Hinweis „Lokale Fotos sind keine Sicherung“ sichtbar. Beim Zusammenführen angepasst: Bestätigungsschritt für Format 4, der im Paket nur als Stub bestand.
- **Paket 9 Reisebuch drucken / PDF (`bookprint.js`):** Unter dem Reisebuch-Entwurf „Drucken und PDF“ mit Format A5 quer, A4 hoch oder 21×21 cm, Rändern, Beschnitt und Seitenzahlen über den Druckdialog des Browsers; gedruckt werden nur Buchseiten. Keine neue Bibliothek, nichts gespeichert.
- Service Worker `reiseplaner-v21`, App jetzt 22 Teile. `rp-trips` bleibt das Speicherformat; neu ist nur schemaVersion 4 je Reise nach Bestätigung.

Tests (20.10., Cloud-Container, Integrationsstand): `npm test` grün (neu `format4`, `fotos`, `bookprint`); `npm run test:browser` grün (Chromium, alle Abläufe inkl. Reisebuch mit Druckknopf); `test:format4-browser` (Foto in echter IndexedDB, Archiv-Download, Import auf frischem Profil), `test:fotos-browser` (Import, Bestätigung Format 4, Fotoblatt, Erinnerungen, Löschen bei 390/320 dunkel/Desktop), `test:print-browser` (echtes Chromium-PDF: Seitenzahl und -größe) und `test:photos-browser` grün; lokal mit Supabase `REQUIRE_DB=1 npm run test:db` und `npm run test:e2e` grün (nach Paket 7); `npm run build` und `check:artifact` bestanden. **Nicht getestet:** iPhone, Safari/WebKit, echte Kamerafotos und HEIC, große Fotomengen, echter Drucker, Windows-Rechner, Produktion.

Nächster Schritt: Philipps Sichtprüfung (Fotos hinzufügen, Reisebuch, PDF), dann iPhone. Offen für Philipp: Datenbank für Format 4 freigeben (Migration §5, nach Git-Freigabe) oder Fotos vorerst nur auf dem Gerät.

## Kleine Punkte 19.10. und Pakete 4–6 gestartet (Claude, 19.10., lokal)

- **Tagesauswahl in Blättern** („Einplanen“, „Verschieben“) zeigt bei überlangen Reisen höchstens 366 Tage mit Hinweis „Zeitraum prüfen“. Liegt ein Termin schon auf einem späteren Tag, bleibt dieser Tag wählbar, damit beim Speichern nichts still verschoben wird (`dayOptions`, app/blaetter.js).
- **„Heute“ um Mitternacht:** Die Tab-Leiste passt sich nach Mitternacht und beim Zurückkehren in die App (Sichtbarkeit, Fokus) an den neuen Tag an. Die Ansicht „Heute“ wird nur neu aufgebaut, wenn kein Blatt offen ist und niemand tippt (`navDayCheck`, app/navigation.js).
- Service Worker `reiseplaner-v18`. Speicherformat `rp-trips` unverändert.
- **Paket 6 Reisebuch-Editor (eingebunden):** `bookedit.js` mit Bearbeitungsschritten (verschieben, löschen, einfügen, Layout, Foto tauschen, Zoom-Ausschnitt, Bildunterschrift, Titel, Rückgängig/Wiederholen); jeder Zustand besteht den Format-4-Vertrag. „Erinnerungen“ zeigt einen Reisebuch-Entwurf zum Blättern und Ausprobieren (`app/reisebuch.js`, Teil 18 von 19), deutlich als „nicht gespeichert“ markiert. Dafür lädt die App jetzt `v4logic.js`, `bookgen.js` und `bookedit.js` (auch im Offline-Cache und im Build). Ohne Fotoablage zeigt die Vorschau Platzhalter. Nicht umgesetzt: Doppelseite, Ziehen zum Sortieren, Neu-Generieren mit Erhalt, Speichern in `t.books` (wartet auf Format 4 im Speicher), Druck/PDF.
- **Paket 5 Fotos lokal (geladen, noch ohne Oberfläche):** `photostore.js` (`window.RPPhotos`): eigene IndexedDB `rp-media` für Arbeitskopie (2048 px), Vorschau (400 px) und optional Original; Prüfsumme und Rücklesevergleich, nie stiller Erfolg oder stilles Überschreiben. EXIF-Leser (Aufnahmezeit, Ausrichtung, GPS), Standort entfernen (GPS, XMP, IPTC), Zuordnungsvorschlag zu Tag und Unternehmung nur mit Bestätigung (§6.2). Medieneinträge bestehen den Format-4-Vertrag. Noch kein Import-Knopf, `rp-trips` unverändert. Größenangaben in PLAN_IOS_APP §6.3 bleiben Schätzwerte bis zu echten Fotos. **Entscheidung Philipp 19.10.:** Der Standort bleibt in der gespeicherten Kopie (beim Import `prepare(…, {keepLocation: true})`, später Ortsanzeige je Foto); kein zusätzliches Original (`keepOriginal: false`). Export und geteilte Bücher entfernen den Standort weiterhin standardmäßig (SCHEMA_V4 §5). Details `pakete/fotos/EINBINDUNG.md` §6.
- **Paket 4 Reisebereiche am Handy als Unterseiten (§4.2 Abs. 2, eingebunden):** Bis 760 px öffnet eine Reise eine Übersichtsseite `#r-<id>` mit den 10 Bereichen in 4 Gruppen; jeder Bereich ist eine Unterseite mit „‹ Bereiche“. Browser-/Android-Zurück und die Safari-Wischgeste folgen dem Verlauf; Randwischen nur in der Startbildschirm-App und iOS-App. Direkte Links und Neuladen behalten einen sinnvollen Zurück-Weg, Desktop unverändert, alte Links `#r-<id>-<bereich>` gültig. Neuer App-Teil `app/unterseiten.js` (jetzt 20 Teile). `rp-trips` unverändert.
- Alle drei Pakete (4, 5, 6) liefen parallel in eigenen Threads mit eigenen Dateien und wurden von Claude zusammengeführt. Arbeitsablage der Pakete: `pakete/` im Ordner (nicht Teil der App).

Tests (19.10., Cloud-Container): `npm test` grün (neu: Tageswechsel in `tests/navigation.cjs`, Tagesauswahl in `tests/reisedauer.cjs`); `npm run test:browser` grün (Chromium, neu Unterseiten 1280/320/390 mit echtem Zurück/Vor, direktem Link, Neuladen, Fokus, 760-px-Wechsel und 200 % Schrift; Reisebuch-Klickweg bei 320 px dunkel, 390 px und Desktop: erzeugen, blättern, verschieben, rückgängig, Ziele ≥ 44 px, kein Überlaufen, `rp-trips` unverändert); `npm run build` und `check:artifact` bestanden; `node tests/bookedit.cjs` und `node tests/photostore.cjs` (in `npm test`) grün; `npm run test:photos-browser` grün (Chromium: EXIF-Drehung, Verkleinern, echte IndexedDB, synthetisches Bild, kein Foto). **Nicht getestet:** iPhone, Safari/WebKit (auch Wischgeste), VoiceOver, Windows-Rechner, echter Tageswechsel im Browser, Druck, echte Fotos. Datenbank- und E2E-Tests heute nicht erneut gelaufen (keine Änderung an Konto/Sync).

## P0.5 fertig und drei parallele Pakete zusammengeführt (Claude, 18.10. abends, lokal)

Auf Philipps Wunsch parallel gearbeitet: P0.5 in zwei Modulen (Navigation, Gestaltungsregeln), dazu drei eigene Threads (Paket 1 Reisedauer direkt im Ordner, Paket 2 Format 4 und Paket 3 Reisebuch in der Cloud). Zusammengeführt und gemeinsam getestet im Integrationsstand; Einzelheiten der Module in den Abschnitten darunter.

- **P0.5 (§4.2/§4.3):** Tab-Leiste unten am Handy, oben am Desktop; Heute und Erinnerungen; Blätter mit Zieh-Griff und Schließen-Knopf; Tastatur hält das Feld sichtbar; sichere Bereiche; Schrift bis 200 %. Beim Zusammenführen behoben: Schriftzug im Kopf verbreiterte bei 200 % auf 320 px die Seite um 12 px; die Tab-Leiste bricht bei großer Schrift zweizeilig um, der Seitenabstand unten folgt jetzt ihrer echten Höhe.
- **Prüfung danach (unabhängige Prüfer, je Fund ein Test, der vorher rot war):** Sprung aus „Heute“ ließ den Fokus auf der Seite stehen, wenn das Ziel in einem zugeklappten Bereich lag oder gesperrt war; das Nachführen bei Tastatur holte hineingezoomte Nutzer beim Verschieben immer wieder zum Feld zurück und rollte am Desktop nach Mausklick. Beides korrigiert.
- **Paket 1 Reisedauer:** Eingabe und Eckdaten höchstens 366 Tage, sonst Meldung mit Tageszahl, Entwurf bleibt. Gespeicherte längere Reisen werden nie abgelehnt oder gekürzt, laden und exportieren vollständig und zeigen „Zeitraum prüfen“. Tagesplan, Reisemappe, Tagebuch und Tagestausch zeigen höchstens 366 Tage mit sichtbarem Hinweis. Ursache der Hänger: `dayLoad` baute je Tag alle Tage neu (quadratisch); jetzt linear, `daysOf` zwischengespeichert. Eine Reise über 45 Jahre rendert alle Ansichten in unter 2 s (Node).
- **Paket 2 Format 4 (Entwurf):** `docs/SCHEMA_V4.md` und `v4logic.js` (Fotos und Reisebücher als Verweise, Prüfung, Grenzen, keine Rückstufung, Datenschutzprüfung). **Nicht** an die App angebunden, keine Datenbankmigration; offene Fragen an Philipp in SCHEMA_V4 §8.
- **Paket 3 Reisebuch (`bookgen.js`):** deterministischer Erstentwurf aus Tagebuch, Bewertungen und Plan; Buchungsnummern, Zahlungsdaten und Notizen erscheinen nie, Mitreisende nur auf Wunsch, „Zahlen der Reise“ standardmäßig aus. Ergebnisse bestehen den Format-4-Vertrag. Nicht an die App angebunden.
- **Nachprüfung Pakete 2/3 (18.10. spät):** Datenschutzprüfung erkennt jetzt auch Amex/Diners in Gruppen (4-6-5, 4-6-4), Mastercard-2er-Serie am Stück und IBAN mit Bindestrichen; Telefonnummern bleiben erlaubt (Gegentests). Reisebuch: Fotoreihenfolge unabhängig von der Gerätezeitzone (geprüft mit UTC, Tokio, New York), jeder weitere Entwurf bekommt eine eigene, feste Buch-ID, leere Einträge zeigen kein „undefined“ mehr. `npm test` danach grün.
- **Format 4 nach Philipps Entscheidungen (18.10., SCHEMA_V4 §8):** Nur hochgeladene Fotos gelten geräteübergreifend als „in der Cloud“; Cloud-Kontingent 300 Arbeitskopien je Reise (`cloudQuota`); die vollständige Sicherung entfernt Fotostandorte standardmäßig, behalten nur mit `keepLocation: true`; Einzelbuch je Reise plus späteres Sammelbuch (§3.4, noch kein Vertrag). Weiterhin nicht an die App angebunden. Offen: 300 Kopien gegen das echte Supabase-Kontingent prüfen. `npm test` grün.

Service Worker `reiseplaner-v14`, App jetzt 18 Teile (neu `app/navigation.js`). Speicherformat `rp-trips` unverändert.

Tests (18.10. abends, Cloud-Container, Integrationsstand): `npm test` (34 Testdateien) grün; lokal mit Supabase `REQUIRE_DB=1 npm run test:db` und `npm run test:e2e` grün; `npm run build` und `check:artifact` bestanden; `npm run test:browser` grün (Chromium Desktop, mobil, 320 px dunkel, Navigation 320/390/Desktop, 200 % Schrift auf 320/390 px mit und ohne reduzierte Bewegung). **Nicht getestet:** iPhone, Safari/WebKit, Philipps Windows-Rechner, Produktion.

Grenzen (Tagesauswahl und Mitternacht am 19.10. erledigt): Innerhalb einer Reise noch keine Unterseiten mit Zurück-Geste (§4.2 Absatz 2). Format 4 und Reisebuch sind nur Logik, ohne Oberfläche.

Nächster Schritt: Philipps Sichtprüfung (`py -m http.server 8000`), danach iPhone. Weiter: Unterseiten in einer Reise (§4.2), Reisebuch-Vorschau in „Erinnerungen“, Format 4 nach Philipps Entscheidungen (§8).

## P0.5 Modul A: Hauptnavigation, Heute, Erinnerungen (Claude, 18.10., lokal)

Implementiert (PLAN_IOS_APP §4.2), neuer App-Teil `app/navigation.js` zwischen `tagebuch.js` und `start.js` (jetzt 18 Teile):

- **Hauptnavigation** aus einer Funktion `navItems(now)`: Reisen, Entdecken, Heute (nur solange eine Reise mit festem Datum läuft, `tripPhase().phase==='unterwegs'`), Erinnerungen, Konto. `aria-current="page"` am aktiven Eintrag; eine Reise und „Neue Reise“ zählen als Reisen. Am Handy (bis 760 px) feste Tab-Leiste unten mit Symbol (`aria-hidden`) und sichtbarer Beschriftung, Ziele ≥ 44 px, `env(safe-area-inset-bottom)`, Seitenabstand unten, damit nichts verdeckt wird; Blätter liegen darüber. Am Desktop bleibt die Navigation oben im Kopf (auch im Planungsstudio). **Darstellung** steht im Kopf und zusätzlich in der Kontoansicht.
- **Heute (`#heute`):** je laufender Reise Titel, „Tag x von n“, Schnellzugriffe (Tagesplan am heutigen Tag, Ausgabe erfassen in der Aufteilung bzw. Kosten, Notizen, Tagebuch heute, Checkliste) und der bestehende Heute-Block (`todayBlock`). Ohne laufende Reise: Hinweis mit der nächsten kommenden Reise oder „Neue Reise“. Keine neuen Daten, keine Live-Angaben.
- **Erinnerungen (`#erinnerungen`):** Tagebucheinträge (Tag, Stimmung als Text, Auszug) und Bewertungen („4 von 5 Sternen“, Symbole nur zusätzlich und verborgen) aller Reisen, gruppiert, neueste Reisen zuerst, nur lesend, mit Link zum Tagebuch im Tagesplan. Reisen ohne Format-3-Angaben werden gezählt, nicht gezeigt. Fotos und Reisebücher gibt es noch nicht und werden nicht vorgetäuscht.
- Die Kostenleiste (`#dock`) erscheint nur noch in einer Reise. Speicherformat `rp-trips` unverändert. Service Worker `reiseplaner-v14`.

Tests (18.10., Cloud-Container): `npm test` (28 Dateien, neu `tests/navigation.cjs`: Einträge mit/ohne laufende Reise bei fester Uhrzeit, aktiver Eintrag, Routing, Sprungziele, Heute leer/kommend/laufend/zwei Reisen, Erinnerungen mit Gruppierung, Reihenfolge, Maskierung von `<img onerror>`, nur lesend, ohne Modul) grün; `npm run test:browser` grün (Chromium, neu `navFlow` bei 320 px dunkel, 390 px und Desktop: Tab-Leiste unten, kein horizontales Überlaufen, Ziele ≥ 44 px, Beschriftung vollständig sichtbar, unterster Inhalt nach Scrollen nicht verdeckt, Heute/Erinnerungen/Konto per Tippen, Blatt über der Leiste, Desktop ohne untere Leiste). Nicht getestet: iPhone, Safari/WebKit, Schriftgröße 200 %.

Grenzen: Ob „Heute“ erscheint, wird bei jedem Neuaufbau der Ansicht entschieden, nicht automatisch um Mitternacht. Innerhalb einer Reise gibt es noch keine Unterseiten mit Zurück-Geste (§4.2 Absatz 2). Blätter, Zieh-Griffe, Schriftskalierung und allgemeine Touchziele bearbeitet ein paralleles Modul.

Nächster Schritt: Sichtprüfung auf dem iPhone (Home-Indikator, Tastatur über der Tab-Leiste).
## P0.5 Modul B: iOS-Gestaltungsregeln ohne Hauptnavigation (Claude, 18.10., lokal)

Umgesetzt nach [PLAN_IOS_APP.md](PLAN_IOS_APP.md) §4.3; Kopfleiste und Hauptnavigation (`.top`, `.app-nav`, Tab-Leiste) baut Modul A parallel und sind hier nicht angefasst.

- **Blätter (`app/blaetter.js`):** sichtbarer Zieh-Griff oben (dekorativ, `aria-hidden`), Schließen-Knopf bleibt, mindestens 44 × 44 px, Name „Schließen“. Herunterziehen am Griff schließt nur als Ergänzung (ab 140 px bzw. 30 % der Blatthöhe oder schnelles Wischen ab 40 px, `sheetDragDecision`); kurzes Ziehen springt zurück. Fokusfalle, Escape und Hintergrund-Tippen unverändert. Ab 760 px Breite (Dialog in der Mitte) kein Griff.
- **Bildschirmtastatur:** Bei Änderung von `visualViewport` (und nach Fokus) wird ein verdecktes Eingabefeld in die Mitte gerollt (`keepFieldVisible`, ohne weiches Scrollen); Blatt-Hintergrund und Blatthöhe folgen dem sichtbaren Bereich (`--rp-vvh`, `--rp-vvtop`). Ohne `visualViewport` passiert nichts.
- **Sichere Bereiche:** zusätzlich links/rechts (`:root` mit `env(safe-area-inset-left/right)`, Querformat), Blatt mit seitlichen Abständen und Home-Indikator-Abstand unten; das Dock steht auf dem Bildschirm im Seitenfluss und erbt die Abstände, als feste Leiste hat es eigene.
- **Schrift bis 200 %:** Grundschrift `body` von 16 px auf `1rem` (Fließtext wuchs bisher nicht mit). Lange Wörter umbrechen (`overflow-wrap:break-word`, Überschriften mit Silbentrennung), Kennzahlen, Schnellprofile, Vorlagenköpfe, Bereichsauswahl, Reise-Aktionen und Dock-Summe brechen um statt überzustehen.
- **VoiceOver/Tippflächen:** Kartenpunkte in Entdecken haben jetzt einen Namen („3: Ort öffnen“). Sie bleiben kleiner als 44 px, weil sie dicht beieinander liegen; gleichwertig ist der Knopf „Öffnen“ in der Ergebnisliste. Die UI-Prüfung (390/320 px, Standard-Darstellung) meldet sonst keine kleinen Tippflächen und keine Knöpfe ohne Namen.
- **Bewegung:** Rücksprung des Blatts nur ohne `prefers-reduced-motion`; sonst greift die bestehende globale Regel. Kein weiches Scrollen in App-Code oder CSS.

Tests: neu `tests/ios-design.cjs` (in `npm test`), neu `iosDesign` in `tests/browser.cjs` (320 px dunkel mit reduzierter Bewegung, 390 px mobil, 390 px mit reduzierter Bewegung): bei 200 % Schrift kein seitliches Scrollen und keine abgeschnittenen Knöpfe/Überschriften in Reisen, Neue Reise, Überblick, Kosten, Tagesplan, Entdecken, Konto und zwei offenen Blättern; Griff und Knopf ≥ 44 px; Ziehen; Feld bleibt nach Verkleinern des sichtbaren Bereichs sichtbar; kein Übergang bei reduzierter Bewegung. Ausgeführt: siehe Abschlussbericht des Pakets (`npm test`, `npm run test:browser`, eingeschränkte UI-Prüfung).

Grenzen: Die Kopfleiste lief bei 200 % Schrift auf 320 px 12 px über; beim Zusammenführen behoben und im Browsertest mitgeprüft (siehe oben). Nicht prüfbar ohne iPhone: echte sichere Bereiche, Bildschirmtastatur, Dynamic Type.

Nächster Schritt: zusammengeführt (siehe oben); Test auf einem iPhone.

## P0.6: App-Code aus index.html aufgeteilt (Claude, 18.10., lokal)

`index.html` ist jetzt nur noch das Seitengerüst (≈ 6 KB). Das Stylesheet liegt in `app.css`, der App-Code in 17 Teilen unter `app/` (Grundlagen, Reise, v3, Aufteilung, Kosten, Unterwegs, Zahlungsbuch, Speicher, Routing, Ansichten, Blätter, Ereignisse, Konto, Entdecken, Tagesplan, Tagebuch, Start). Kein Bundler: gewöhnliche Skripte mit `"use strict"`, gemeinsamer globaler Bereich statt der bisherigen umschließenden Funktion, Ladereihenfolge aus `index.html`. Inhalt unverändert: Die Teile ergeben zusammengesetzt genau den bisherigen Code; vorab geprüft, dass beim Laden kein Teil auf einen späteren zugreift und keine Namen mit Browser-Globalen oder anderen Skripten kollidieren. Speicherformat und `window.__app` unverändert.

Mitgezogen: `tests/app-code.cjs` setzt die Teile für die Node-Tests in derselben Reihenfolge zusammen (24 Testdateien umgestellt; `tests/start.cjs` nutzt für das Neuladen einen frischen globalen Bereich wie der Browser). Browsertest prüft neu, dass `app.css` geladen und angewendet wird. Service Worker `reiseplaner-v13` mit den neuen Dateien. `scripts/build.mjs` kopiert `app.css` und `app/` und hängt an lokale Skripte und das Stylesheet `?v=<Inhaltshash>`, damit nach einer neuen Version keine alten Einzeldateien mit neuen gemischt werden. `check-artifact.mjs` prüft, dass jede eingebundene lokale Datei im Artefakt liegt.

Tests (18.10., Cloud-Container): `npm test` (27 Dateien), `npm run test:browser` (Chromium), lokal `REQUIRE_DB=1 npm run test:db` und `npm run test:e2e`, `npm run build`, `check:artifact` grün. Nicht getestet: iPhone, Safari/WebKit, Philipps Windows-Rechner.

Hinweis für Entwicklung: Neue App-Funktionen in den passenden Teil unter `app/` schreiben; ein Teil darf beim Laden nur auf frühere Teile zugreifen. Die App direkt als Datei (`file://`) zu öffnen bleibt möglich, empfohlen ist `py -m http.server 8000`.

## Vier Pakete lokal fertig, noch nicht veröffentlicht (Claude, 17./18.10.)

**Arbeitsmodus (Philipp, 17.10.):** Entwicklung direkt im Ordner `F:\LMNT\Reiseplaner` auf Philipps Rechner, ohne Git und GitHub, weil das Actions-Kontingent des Monats aufgebraucht ist. Ausgangsstand `1a468de`. Nichts davon ist committet, gepusht oder auf GitHub Pages; die Website zeigt weiter den alten Stand. ChatGPT pausiert, Claude arbeitet allein und in parallelen Modulen.

Implementiert (Format 3, `docs/SCHEMA_V3.md`; Speicherformat der Reisen unverändert, deshalb keine neue Migration und keine Datenbankänderung):

1. **Mitreisende, Ausgaben unterwegs, Aufteilung (P0.2a, `v3split.js`, `window.RPV3S`):** `party`, `expenses`, `paidBy` an Buchungsposten und Angeboten. Verteilung in Cent nach dem größten Rest, Salden je Person mit Summe 0, Ausgleich mit höchstens n−1 Überweisungen. Verteilt wird nur geflossenes Geld (netto bezahlt laut `RPV3.cancelMath`); noch an Anbieter offene Beträge, erwartete Erstattungen und unbekannte Beträge stehen getrennt. Jede Änderung mit Vorschau und ausdrücklicher Übernahme; die erste Person oder Ausgabe stellt eine Format-2-Reise erst nach Bestätigung auf Format 3 um.
2. **Reisetagebuch und Bewertungen (P0.2b, `v3journal.js`, `window.RPV3J`, Schalter `V3_JOURNAL`):** ein Eintrag je Reisetag (Schlüssel Datum oder Tagesindex), Stimmung 1–5 optional, Sterne 1–5 je Unternehmung. Keine Umschlüsselung: Einträge ohne passenden Tag bleiben und erscheinen als „ohne zugehörigen Tag“. Entwürfe bleiben im Arbeitsspeicher (Neuladen verwirft sie). Anzeige im Tagesplan, unterwegs („Tagebuch heute“), im Rückblick und optional in der Mappe.
3. **Speicheradapter `RPStore` (P0.4, `rpstore.js`):** IndexedDB als durchgeschriebene Zweitkopie, `localStorage` bleibt der Speicherpunkt, `rp-trips` bleibt erhalten und wird weiter geschrieben (ältere App-Versionen sehen alles). Abgleich beim Laden: Kopie zurückholen, wenn nur `localStorage` geräumt wurde; beschädigter Speicher lässt die Kopie als Rückhalt stehen; ohne IndexedDB Rückfall mit Hinweis; Löschmarke beim Abmelden und bei der Kontolöschung. Mehr Speicherplatz bringt dieser Schritt bewusst nicht.
4. **Anmeldung per E-Mail-Code (P0.7, `cloud.js` `sendCode`/`verifyCode`):** ohne Konto-Anlegen (`shouldCreateUser:false`), gleiche Anzeige für unbekannte Adressen, Wartezeit 60 s, erneut senden, Zurück. Lokale Vorlage `supabase/templates/magic_link.html` mit `{{ .Token }}`. **In der Produktion fehlt der Code in der E-Mail, bis Philipp die Vorlage „Magic Link“ ergänzt** ([SUPABASE_SETUP.md](SUPABASE_SETUP.md#anmeldung-per-e-mail-code-p07-1810)); bis dahin kommt nur der Link.

Service Worker `reiseplaner-v12` (neue Dateien im Offline-Cache).

**Zwei Prüfrunden** mit unabhängigen Prüfern, jeder Fund nachgestellt, jede Korrektur mit Test, der vorher rot war:
- Runde 1 (17.10.): offener Preis in der Aufteilung als unbekannt statt 0 €, Zahlervorschau, keine erfundene Erstattung ohne Storno, Zahler-Angabe bleibt beim Entfernen eines Abschnitts erhalten, Synchronisation bei verlorener Einfüge-Antwort mit anschließender Serveränderung als Konflikt statt Überschreiben, Abmelden bei unlesbarem Kontospeicher oder vorhandener Zweitkopie nur nach Rückfrage, Speichern während des Ladens ersetzt die Kopie einer früheren Sitzung nicht mehr.
- Runde 2 (18.10., `tests/korrekturen.cjs`, `tests/rpstore.cjs` 19–21): **Zahlungsbuch** lehnte „Bezahlt“ unter den erfassten Erstattungen nicht ab; die gespeicherte Reise war danach ungültig und nach dem Neuladen war der ganze Speicherbereich gesperrt (vorbestehend). Jetzt Ablehnung mit Hinweis und Prüfung der ganzen Reise vor dem Speichern; stornierte Posten (z. B. bezahlt 200, Gebühr 50) lassen sich wieder bearbeiten. Weiter: eigene Unternehmung ohne Preis zeigte „Vollständig bezahlt“; Abmelden in einem Tab mit veraltetem Stand hätte Ausstehendes eines anderen Tabs gelöscht; Sicherungspunkt im Kontobereich ließ sich nicht herunterladen (vorbestehend); Code-Schritt blieb nach Konto-Wechsel stehen; Tagebuch brach den Tagesplan bei Reisen über 9999 Tage (Tippfehler im Jahr); ungespeicherter Entwurf wurde nach Verkürzen der Reise unerreichbar; leere Zweitkopie ließ IndexedDB veraltet; neue Sicherungspunkte während des Ladens verdrängten ältere aus der Kopie; Importvorschau nannte Zahlungsbuch und Format-3-Angaben nicht.

**Tests (18.10., im Cloud-Container auf genau den übertragenen Dateien ausgeführt):** `npm test` (27 Testdateien) grün; `npm run test:browser` grün (Chromium Desktop, mobil, 320 px dunkel; neu Tagebuch, Speicheradapter, Aufteilung je Desktop und 320 px); lokaler Supabase-Stack (Docker): `REQUIRE_DB=1 npm run test:db` und `npm run test:e2e` grün, E2E mit Code-Anmeldung über die lokale Mail; `npm run build` und `check:artifact` bestanden. **Nicht getestet:** iPhone, Safari/WebKit, Philipps Windows-Rechner, Produktions-Supabase.

Grenzen: nicht veröffentlicht, solange Git pausiert. Produktion braucht für den Code die Vorlagenänderung. Tagebuch-Entwürfe überleben kein Neuladen. Reisen über viele Jahre (etwa ein Tippfehler im Jahr) bleiben sehr langsam: Ein Node-Lauf aller Ansichten für 45 Jahre kam in 120 s nicht zum Ende. Eine Obergrenze der Reisedauer fehlt weiterhin (vorbestehend, Kandidat für ein eigenes Paket).

Nächster Schritt: Philipp prüft im Browser (`py -m http.server 8000` im Ordner, dann `http://localhost:8000`). Nach Freigabe von Git: Stand als Commit auf `main`, CI abwarten. Danach P0.5 (iOS-Navigation/Gestaltungsregeln) und P0.6 (`index.html` aufteilen), beide jetzt bei Claude.

## Format-3-Bearbeitung freigeschaltet (Claude, #8, 16.10.)

Philipp hat am 16.10. nach abgeschlossenem Finanz-/Verpflichtungsreview die Freischaltung gewählt: `V3_EDIT=true` in `index.html`. Nutzer sehen jetzt bei Posten „Storno erfassen/ändern“, „Erstattung erhalten“, „Storno zurücknehmen“ und in den Kosten „Anreise in Abschnitten“. Jede Änderung braucht Vorschau und ausdrückliche Bestätigung; Verpflichtungsschutz, Quellstand-, Bereichs- und Rechteprüfung unverändert. Eine Reise wird erst durch eine solche bestätigte Änderung zu Format 3, nie still. Die Datenbank akzeptiert Format 3 seit Migration `20261015160000`; der Rückstufungsschutz bleibt.

Vorher veröffentlicht: Finanzreview 574dded (CI 38899096934 vollständig grün inkl. Deploy) und Konto-Lebenszyklus 404b6f7 (Push nach Philipps Freigabe der Migration; Einspielen durch die Integration aus dieser Umgebung nicht prüfbar).

Tests angepasst: Node-Tests (`v3app`, `v3editor`, `v3forms`, `v3legacy`) prüfen den gesperrten Rückfall jetzt mit ausdrücklich auf `false` gesetztem Gate; `v3app` verlangt zusätzlich, dass die Produktionsdatei `true` enthält. Der Chromium-Editorweg läuft auf der echten Produktionsdatei, der Abschluss prüft den gesperrten Rückfall über eine abgefangene Antwort. Ausgeführt: `npm test`, `npm run test:browser`, lokal `test:e2e` mit Supabase-Stack, Build, Artefaktprüfung. Service Worker v11. Kein iPhone-Test.

Zurücknehmen: `const V3_EDIT=false;` setzen; gespeicherte Format-3-Reisen bleiben dann lesbar und schreibgeschützt.

## Konto übergeben, exportieren, löschen (Claude, #8, 16.10.)

Plan P0.3 aus [PLAN_IOS_APP.md](PLAN_IOS_APP.md), App-Store-Pflicht. Implementiert:

- **Migration `20261016120000_account_lifecycle.sql`:** `transfer_trip_ownership`, `my_account_summary`, `export_my_account`, `delete_my_account` (Details in [SUPABASE_SETUP.md](SUPABASE_SETUP.md#konto-lebenszyklus-migration-20261016120000-16102026)). `trips_before_write` erlaubt den Eigentümerwechsel nur innerhalb der Funktion und lässt das Leeren von `updated_by` durch den Fremdschlüssel ohne Versionssprung zu. Ohne diese zweite Ausnahme blieb nach einer Kontolöschung `updated_by` fremder Reisen auf dem gelöschten Konto stehen (mit alter Triggerfassung lokal nachgestellt).
- **App (`cloud.js`, `vKonto`):** „Kontodaten herunterladen“ (JSON), „Reisen als Sicherung speichern“, „Konto löschen …“ mit Serverübersicht. Je geteilter eigener Reise muss „Übergeben an …“ oder „Mitlöschen“ gewählt werden, nichts ist vorausgewählt. Hinweis auf nicht synchronisierte Änderungen, Bestätigung mit der E-Mail-Adresse, Fehler im Dialog. Vor dem Löschen prüft die App erneut, ob sich geteilte Reisen geändert haben. Danach wird der Kontocache im Browser entfernt; Gastdaten bleiben.

Tests (ausgeführt, lokal mit Docker/Supabase-Stack): `supabase db lint` ohne Befund; `REQUIRE_DB=1 npm run test:db` mit neuem `tests/db/account.cjs` (Übersicht, Wechsel nur durch Eigentümer und nur an Mitglieder, `owner_id` wandert mit, Export nur eigener Zugriffe, Löschung mit falscher E-Mail/fremdem Konto/geteilter Reise ohne Zustimmung abgelehnt, danach keine Anmeldung, fremde Reise ohne Versionssprung weiter bearbeitbar); `REQUIRE_DB=1 npm run test:e2e` mit Kontolöschung über die Oberfläche (Wahl erzwungen, Übergabe an zweites Konto, Kontocache entfernt, Gastdaten erhalten). Außerdem `npm test`, `npm run test:browser`, Build, Artefaktprüfung. Kein iPhone-Test.

Grenzen: Die Supabase-GitHub-Integration spielt die Migration beim Push auf `main` in die Produktion ein. Ob und wann das geschieht, ist aus dieser Umgebung nicht prüfbar (kein Netz zu github.io/Supabase-Produktion). Offene Einladungen, die das gelöschte Konto für übergebene Reisen erstellt hatte, verfallen mit dem Konto. Anzeigenamen fehlen weiter.

## Finanz-/Verpflichtungsreview v3-Editor und Check-in-Regel (Claude, #8, 16.10.)

Ausgangsstand `5149343` (CI 38804178390 grün). Review von `v3logic.js`, `v3forms.js`, `v3editor.js` und den App-Mutatoren (`setTransport`, `cancelEntry`, `addRefund`, `uncancel`, `commitmentIssues`, `cost`, `openCosts`) gegen die Projektregeln. Vier Funde behoben, alle mit Test, der vor dem Fix rot war:

1. **Zusatzposten entfernen:** Ein ungebundener Zusatzposten mit Planwert im Buchungsbuch (z. B. Sitzplatz „offen“, 25 €) ließ sich nicht entfernen; `setTransport` räumte nur nach Abschnitts-ID auf, die Referenzprüfung brach mit „verweist auf keinen Anreise-Abschnitt“ ab. Jetzt Aufräumen nach vollem Schlüssel `tr:<abschnitt>[:<zusatz>]`; Einträge mit Buchung, Zahlung, Fälligkeit, Storno oder Erstattung bleiben wie bisher.
2. **Mietwagen ohne Sprit:** Mit Mietpreis wurden die eigenen km ignoriert, der Kraftstoff fehlte in der Summe. Jetzt zwei Zeilen: „Miete“ (Buchungsbuch `tr:<id>`) und „Sprit“ aus eigenen km × Verbrauch × Preis, ohne Buchungsschlüssel. Ohne km bleibt der Sprit sichtbar offen statt 0 €. `auto` unverändert (Preis oder sonst Sprit aus km).
3. **Stornierte aktive Unterkunft:** zählte nur ihre Gebühr, ohne Hinweis, dass die Unterkunft nun fehlt; die Reise wirkte günstiger. `openCosts` meldet jetzt „Unterkunft storniert: neue Unterkunft fehlt, Kosten offen“, damit keine sichere Budgetaussage entsteht.
4. **Parken/Maut:** Hinweis auch, wenn Auto oder Mietwagen nur als v3-Abschnitt vorkommt.

**Check-in-Regel (offene Frage von ChatGPT, entschieden):** Online-Check-in (`checkin.opens`/`note`) ist Information vom Anbieter und darf bei gebuchten Abschnitten nachgetragen oder geändert werden. Abfahrt/Ankunft, Strecke, Verkehrsmittel, Preis, Preisbasis, km, Anbieter und Nummer bleiben geschützt; gebuchte Zusatzposten ebenso. Umsetzung: `segSig` in `commitmentIssues` ignoriert `checkin`.

Ohne Befund geprüft: Storno-/Erstattungsrechnung (Cent, keine Verrechnung, unbekannte Gebühr nie abgeschlossen), Rücknahme behält Erstattungen, Kandidaten verändern die Quelle nicht, Vorschau/Übernahme mit Quellstand-, Bereichs- und Rechteprüfung, Reihenfolgeschutz gebundener Abschnitte.

Tests (ausgeführt): `npm test` grün (neu in `tests/v3app.cjs`, angepasst in `tests/v3editor.cjs` auf die neue Check-in-Regel), `npm run test:browser` grün (Chromium Desktop, mobil, 320 px dunkel, v3-Editorwege), `npm run build`, `check:artifact`, `git diff --check`. Service Worker `reiseplaner-v10`. Kein iPhone-/Safari-Test, keine DB-Änderung.

Grenzen und nächster Schritt: `V3_EDIT` bleibt `false`. Aus Sicht des Reviews steht der Freischaltung nichts mehr entgegen; sie wartet auf Philipps Sichtprüfung. Danach P0.4/P0.3 aus [PLAN_IOS_APP.md](PLAN_IOS_APP.md).

## Plan iOS-App, Fotos und Reisebücher (Claude, #8)

Nur Planung, nichts implementiert: [PLAN_IOS_APP.md](PLAN_IOS_APP.md). Empfehlung Capacitor-Hülle um die bestehende Web-App (eine Codebasis, `v3logic.js` bleibt einzige Rechenwahrheit), Speicheradapter statt `localStorage`, Format 4 für Medien/Bücher nur mit Vertrag und Migration, Fotos zuerst lokal, Reisebuch mit automatischem Erstentwurf und PDF. Am Code festgestellt: keine Kontolöschung (App-Store-Pflicht), Supabase Storage ungenutzt, Universal Links unter github.io-Unterpfad nicht möglich (daher E-Mail-Code). Offene Entscheidungen von Philipp in §11 (Apple-Konto, Zielgruppe, Foto-Cloud, Mac). Keine Tests, da reine Doku.

## Katalog K3/K4: Daten v4, vier neue Arten, 73 Referenzpunkte (Claude, #8)

Implementiert: Katalog Version 4 mit **368 Zielen und 1.774 Attraktionen** (v3: 200 Ziele). Neue Quelldateien `catalog/src/nord-2, mitte, ost-2, west-2, suedwest, bayern-2, alpen-ost, alpen-west`. Neue Arten `baden` (Baden & Strand), `tiere` (Tiere & Wildparks), `freizeit` (Freizeit & Erlebnis), `aktiv` (Rad, Kanu & Klettern) in `catalog.js` und im Prüfskript; dadurch erscheinen ChatGPTs vier vorbereitete Wunschkarten. 24 neue Referenzpunkte (u. a. Bamberg, Bern, Bozen, Flensburg, Klagenfurt, Luzern, Potsdam, Straßburg), jetzt 73. Seed-Migration `20261015210000_catalog_seed_v4.sql` und manueller Fallback `supabase/manual/apply-catalog-v4.sql` erzeugt.

Abdeckung (Luftlinie ≤ 150 km): jeder der 73 Referenzpunkte hat mindestens 22 Ziele (Wien 22, Bozen 23, Flensburg 24 …), Median 42; ≤ 60 km mindestens 5. Arten: kultur 245, natur 192, stadt 165, wasser 114, burg 99, aktiv 90, baden 83, berge 76, familie 70, technik 67, genuss 62, tiere 58, unterwelt 49, therme 39, winter 34, freizeit 27.

Daten: von Recherche-Agenten nach festem Briefing (keine Preise, Öffnungszeiten oder Uhrzeiten, nur bekannte dauerhafte Orte, Koordinaten realistisch) erstellt, maschinell geprüft (Länderboxen, Spot ≤ 25 km vom Ziel, verbotene Wörter, Pflichtfelder) und auf Dubletten gesichtet (doppeltes Hann. Münden entfernt, Ulmer Münster nicht zusätzlich bei Günzburg). **Nicht einzeln vor Ort oder gegen Quellen verifiziert**: Koordinaten sind Näherungen, Saisonmonate typische Werte. Fehlerhinweise bitte als Korrektur in `catalog/src`.

Korrigiert (gefunden durch die größere Datenmenge):
- Die Wunsch-Bewertung sah nur die **80 nächsten** Treffer (lokal seit K2, Datenbank `catalog_search` v1 schon immer mit `limit 80`). Bei „Richtig weg“ fielen dadurch ferne Ziele wie Berlin weg. Jetzt: lokal alle Treffer (bis 1.000), Datenbank `catalog_search_v2` in 200er-Seiten bis zur Gesamtzahl (`catDbAll`, höchstens 1.000); alte v1-Funktion ohne Gesamtzahl liefert weiter eine Seite.
- `tests/catalog.cjs`: Der App-Teil hing seit K1 stumm (Kachel-Nachladen im Test-Dokument lief nie), Node endete mit 0 und die App-Prüfungen liefen nicht. Testdokument führt Skripte jetzt aus; Abschlusswächter lässt den Test scheitern, wenn er nicht bis zum Ende kommt. Alle übrigen Testdateien geben eine Abschlusszeile aus.

Geprüft: `npm test` vollständig grün (neu: jede Art ≥ 10 Ziele, jeder Referenzpunkt ≥ 15 Ziele, lokales Paging über 80, Datenbank-Seitenabruf 450/ohne Gesamtzahl/Obergrenze). `npm run test:browser` (Chromium Desktop, mobil, 320 px dunkel) bestanden, Kartenstapel-Zähler jetzt aus `catMoodKeys`. Lokal mit Docker/Supabase: `db lint` ohne Fehler, `REQUIRE_DB=1 npm run test:db` (neu: alle Seiten über 200 Treffer = lokale Regel) und `test:e2e` bestanden. Kein iPhone-Test.

Grenzen: Produktion bekommt v4 erst mit der Migration über die GitHub-Integration (oder den manuellen Fallback); bis dahin liefert die Datenbank v3, die App zeigt die Quelle. Die Ergebnisliste zeigt weiterhin alle bewerteten Treffer ohne eigenes „Mehr laden“. Nächster Schritt: Produktionsstand v4 read-only prüfen, danach optional Paging in der Oberfläche (ChatGPT) und weitere Lücken (Freizeitparks, Winter) gezielt füllen.

## Bestätigter Prüf- und Veröffentlichungsstand (ChatGPT, #8)

Maßgeblicher UI-Code 6dd3f09, Test-Fixture 7756ca8: [CI 38784550937](https://github.com/Freadeax/Reiseplaner/actions/runs/38784550937) vollständig erfolgreich mit app, browser, database, build und deploy. Rückstufungsschutz/SWv9 sind veröffentlicht. Chromium prüfte Desktop und 320 px dunkel einschließlich neuer Abschnitts-/Gepäck-/Check-in-Dialoge, Storno/Erstattung/Rücknahme für Buchungsbuch und Unterkunft, Neuladen, veralteten Quellstand, Bereichswechsel, echte Storage-Quota-Ausnahme und Rückkehr zur unveränderten Produktionsdatei mit geprüfter Nur-Lesen-Sperre in beiden Legacy-Wegen. Frühere offene/gescheiterte CI-Hinweise unten sind damit historisch, keine Behauptung eines iPhone-/Safari-Tests.

**Produktionsfreigabe bleibt getrennt:** V3_EDIT=false. Neue Bearbeitungsdialoge sind implementiert und im isolierten Testkontext geprüft, nicht für Nutzer freigeschaltet. Nur-Lesen- und Finanzanzeigen sowie der Schutzfix sind aktiv. Vier neue Wunschkarten sind vorbereitet, erscheinen erst mit Claudes verfügbaren KINDS/Daten v4. K1/K2 integriert, K4-Daten bei Claude. Gemeinsamer Finanz-/Verpflichtungsreview, Check-in-Metadatenregel und zusätzliche visuelle Sichtung bleiben offen; keine Freigabe aus Schweigen ableiten.

Callback-Prüfung zusätzlich positiv verschärft: Im isoliert aktivierten Kontext müssen Suche und Angebotseditor ihre Änderung tatsächlich übernehmen, nicht nur Version/Felder erhalten. Lokal grün. Kein Produktcode gegenüber dem vollständig grünen Stand geändert. Weitere Abnahmeergebnisse werden im gemeinsamen Issue #8 übergeben.

## CI-Nacharbeit am Legacy-Prüfweg (ChatGPT, #8)

6dd3f09, Lauf 38783775128: app und database einschließlich Cloud-E2E grün. Browser durchläuft die neuen Bearbeitungs-/Quota-/Bereichs-/Angebotsfälle, scheitert erst beim abschließenden Nur-Lesen-Angebotsweg: Die Suchansicht filtert „Testort“ korrekt aus dem Standard-Suchort der Reise heraus, daher fehlt dort der erwartete Bearbeiten-Knopf. Fixture öffnet das aktive Angebot jetzt über seinen filterunabhängigen Zahlungsbereich im Kostenmodul. Weder Filter lockern noch Produktcode ändern; Schutzfix bleibt identisch 6dd3f09. Neue Browser-/CI-Abnahme erforderlich, kein Deploy dieses gescheiterten Laufs.

## Kritischer Legacy-Downgrade im Nur-Lesen-Modus korrigiert (ChatGPT, #8)

Im tatsächlichen Such-Change-Callback reproduziert: Trotz V3_EDIT=false setzte der alte Handler schemaVersion=2 und speicherte eine v3-Gastreise samt Transport als v2. Auch offer-save hatte diese erzwungene Zuweisung. Dadurch umging die UI die nachfolgende Format-3-Schreibsperre; der Gastcache hat keinen Datenbanktrigger. Repro stammt ausschließlich aus isolierten Testdaten, keine Aussage über tatsächlich beschädigte Nutzerdaten.

Beide Zuweisungen setzen 2 jetzt nur bei fehlender Version. Suchänderung und schreibende alte Such-/Angebotsaktionen prüfen zusätzlich den v3-Leseschutz vor jeder Objektänderung. Lesen, Sicherungen und Angebotsdetails bleiben erreichbar. Angebotsspeichern prüft zudem Reise-/Scope-Snapshot, baut eine tiefe Kopie und validiert alle Extras vor der Übernahme; veraltete Formulare können keine inzwischen erhaltene Erstattung überschreiben. Schließen verwirft den alten Angebotsentwurf. Keine Änderung an Store-/Sync-Methoden oder Datenbank. Service Worker v9 für den aktualisierten Schutzstand.

`tests/v3legacy.cjs` im npm-Test führt echte registrierte Callbackfunktionen aus (nur DOM-Ausgabe isoliert): Gate false → Reiseobjekt und Datenträger exakt unverändert; isoliert true → Version 3 und Transport erhalten. Zusätzlicher veralteter Angebotsentwurf nach neuer Erstattung wird verworfen. Der neue Browserweg beendet seinen isolierten Aktiv-Kontext anschließend mit der echten Produktionsdatei V3_EDIT=false und prüft beide alten UI-Wege auf unveränderte Version und Daten. Node-Repro vor Fix rot, danach grün. Vollständiges npm test, Gast-Build, Artefaktprüfung, Browser-Syntax und diff --check bestanden; neue CI-Abnahme erforderlich.

CI d180f0a, Lauf 38782838570: app und erweiterter Browser einschließlich Scope-/Quota-/Angebotsfällen grün. Datenbank-API-Test ebenfalls grün, Cloud-E2E scheiterte am Rechteentzugs-Abgleich tests/e2e-cloud.cjs:147 nach 20 Sekunden. Build/Deploy übersprungen, letzter vollständig veröffentlichter Stand bleibt 052af04. Konkreten Fall an Claude übergeben, keine unbegründete Timeoutverlängerung oder Produktionsänderung vorgenommen.

## Browserprüfung vertieft: Bereich, Speicherfehler und Unterkunft (ChatGPT, #8)

052af04, Lauf 38782237551 vollständig erfolgreich einschließlich Browser, Datenbank und Deploy. Zusatzposten-/Check-in-Klickweg mit Neuladen ist damit konkret grün; Produktionsbearbeitung bleibt gesperrt.

Weitere Browserfälle implementiert: Gast-Vorschau nach Wechsel in anderen Speicherbereich verweigern, keinen Kontocache anlegen; echte QuotaExceededError-Injektion beim Schreiben von rp-trips, unveränderten Datenträger und offenen Fehlerdialog verlangen, zweiten Klick sperren und nach Neuladen keinen falschen Erfolg zeigen. Zusätzlich aktives Unterkunftsangebot separat: unbekannte Gebühr, Änderung auf 50 bei 200 bezahlt, 150 tatsächlich erstattet, Storno-Rücknahme mit weiterhin 150 offen und erhaltener Historie nach Neuladen. Ausschließlich isolierte Testdaten und HTML-Testfreigabe; keine echte Anbieteraktion oder Kontoanmeldung.

Syntax und vollständiges npm test bestanden. Neue Browser-Ausführung dieser Vertiefung noch erforderlich, kein vorweggenommener Nachweis. Read-only K1-Review mit 20.000 deterministischen Suchpunkten im erweiterten Europa-Ausschnitt und 227.337 zulässigen Zielprüfungen ohne verlorene Kacheltreffer (Stichprobe, kein allgemeiner mathematischer Beweis). Claudes Finanzreview und Check-in-Regel bleiben offen, K4 liegt weiterhin bei ihm.

## Transporteditor vervollständigt, erste Dialogabnahme grün (ChatGPT, #8)

35ee29d, CI-Lauf 38781641959 vollständig erfolgreich: app, database, browser, build und deploy. Damit wurden die isolierten Desktop-/320-dunkel-Klickwege für Storno, Erstattung, Rücknahme, Transport, Vorschau und veraltete Bestätigung tatsächlich ausgeführt. Die veröffentlichte Datei hat weiterhin V3_EDIT=false; nur die abgefangene Testantwort aktiviert ihren Kontext. Kein iPhone-/Safari-Nachweis und noch keine gemeinsame Finanzfreigabe.

Darauf aufbauend jetzt implementiert: Zusatzposten mit stabiler ID anlegen/entfernen, höchstens 20; bekannte Check-in-Daten mit Ortszeit, optionaler Zeitzone und Hinweis. Kein automatisches Fristdatum. Vorschau zeigt Anbieter/Nummer, Namen und Flughafencodes, alle Zusatzposten, Check-in und den Reise-Planwert vorher/nachher plus offene Kosten aus der bestehenden App-Rechnung. Keine neue Rechenregel. Unbekannte Preise/Zeiten bleiben unbekannt. Verpflichtungsprüfung bleibt unverändert: neue ungebundene Zusatzposten sind getrennt planbar; gebuchte Zusatzposten lassen sich nicht entfernen. Auch Check-in-Änderungen gebuchter Hauptabschnitte bleiben momentan geschützt; mögliche eng begrenzte Metadatenfreigabe an Claude zur Abstimmung gegeben.

Neue Node-Prüfungen: Zusatzpostenlimit, doppelte IDs, Entfernen fremder IDs, Check-in mit DST-Lücke, Escaping aller Vorschauangaben, Erhalt vorhandener Daten und gebundener Zusatzposten. Vollständiges npm test, Gast-Build, Artefakt, Browser-Syntax und diff --check bestanden. Browserweg um Gepäck hinzufügen/entfernen, Check-in und Neuladen erweitert; diese Erweiterung benötigt einen neuen konkreten CI-/Claude-Lauf. V3_EDIT weiter false. Nächster Schritt: neue CI abnehmen, gemeinsames Finanz-/Verpflichtungsreview mit Claude und negative Browserwege weiter prüfen, danach Freischaltung entscheiden.

## Katalog: Namenssuche, Ähnliche, Direktlink und Regenzwilling ohne Gesamtdatei (Claude, #8)

- „Ziel direkt finden“: online zuerst `catalog_find` (Datenbank), sonst der kompakte Index (`catalog/index.js` enthält jetzt auch die Namen der Attraktionen). Regel für beide Wege gleich: Name, Region, Land, Kurzbeschreibung, Namen der Attraktionen (vorher auch alle Beschreibungen und Tipps, das wäre im Index zu groß). Eine veraltete Antwort wird verworfen, wenn sich die Eingabe inzwischen geändert hat.
- „Ähnliche Ziele“ arbeitet auf dem Index. Direktlink (`catOpenById`) und Attraktions-Suche laden nur Index und **eine** Kachel. Der Regenzwilling lädt die Kacheln im Umkreis von 150 km. Bei Fehlern greift überall die Gesamtdatei.
- Tests: `tests/catalog-tiles.cjs` prüft Namenssuche und „Ähnliche“ auf dem Index gegen die Gesamtdatei. `npm test` grün.

## Katalog K2: Datenbank für große Kataloge (Claude, #8)

- Neue Migration `20261015190000_catalog_scale.sql`, nur Katalogtabellen, keine Datenänderung:
  - Indizes auf `(lat, lon)` und `kinds` (GIN).
  - `catalog_search_v2` mit Bounding-Box-Vorfilter (sicher, +1 % Rand, polnah ganze Länge), Seiten (`p_limit` 1–200, `p_offset` 0–5000) und Gesamtzahl `total`. Gleiche Entfernungsregel und Reihenfolge wie bisher.
  - `catalog_place(p_id)` für ein Ziel mit Attraktionen.
  - `catalog_find(p_q, p_limit ≤ 50)` sucht nach Namen, Region und Attraktionsnamen, Platzhalter werden wörtlich genommen.
  - Das alte `catalog_search` bleibt für zwischengespeicherte Clients.
- `cloud.js` nutzt `catalog_search_v2` (80 je Seite) und fällt auf `catalog_search` zurück, solange die Funktion fehlt. Neu sind `catalogPlace` und `catalogFind` (noch nicht in der Oberfläche verdrahtet). `CATX.searchLocal` kennt optional `limit`/`offset` und liefert `total`.
- Geprüft lokal (Docker, alle Migrationen frisch): `db lint` ohne Befund. `test:db` mit neuen Fällen: v2 entspricht der lokalen Regel auch mit 200 Treffern, die ersten 80 entsprechen der alten Suche, Seiten ohne Lücke und Doppelung, Grenzen, Einzelabfrage inklusive unbekannter und unzulässiger ID, Namenssuche ohne Attraktionen und auch über Attraktionsnamen, Platzhalter wörtlich, Mindestlänge. `test:e2e` und `npm test` grün. Die Produktion spielt die Migration über die GitHub-Integration ein.

## Bestätigungscontroller für die neuen Formulare (ChatGPT, #8)

`v3editor.js` ergänzt eine DOM-unabhängige Zustandsmaschine mit begin/preview/back/apply/close. Vorschau baut ausschließlich geprüfte Kandidaten über Claudes API, Übernahme benötigt den aktuellen Vorschautoken und prüft erneut Reise, Quellstand, Speicherbereich, Schreibrecht und Freischaltung. Fehlgeschlagene neue Eingaben entwerten alte Kandidaten. Fehler beim Speichern melden keinen Erfolg; der Speicher bekommt nur eine Kopie. Rekursive/Doppel-Bestätigung sowie alte Token sind gesperrt. Rücknahme eines Stornos erhält Erstattungen.

Auf K1/K2 (66802fd/2b4d45f) integriert: index lädt Formular und Controller nach v3logic, Build/Artefakt/SWv8 enthalten beide und weiterhin alle Katalogkacheln. Dialoge für Zahlungsbuch und aktives Unterkunftsangebot (Storno/erhaltene Erstattung/Rücknahme), Transporteditor mit Anlegen/Entfernen/Umordnen, modeabhängigen Feldern und explizitem Bestätigen sind angebunden, aber **alle Einstiege bleiben hinter V3_EDIT=false**. Schließen verwirft, Feldfehler mit fokussiertem Alert, Rückweg erhält Eingaben. Null-Zeitpunkte bleiben beim unveränderten Lesen null; Regression verhindert falsche Verpflichtungsverletzung. Zusatzposten und Check-in bleiben erhalten, ihre Neuanlage/Check-in-Eingabe sind noch nicht im Editor enthalten.

Reine Anzeige korrigiert: unbekannte Gebühr und offene Erstattung sind nicht „vollständig bezahlt“. Unterkunft zeigt Gebühr/Kosten, brutto, erhaltene Erstattung, netto und offene Zahlung/Erstattung aus financeEntry statt alter Bruttodifferenz. Keine Änderung an Store-/Sync-/Rechenmethoden. Tatsächlich gespeicherter Entwurf ist nicht automatisch online bestätigt; bei einem lokalen Speicherfehler kann der Store bereits im Arbeitsspeicher verändert sein, dann verlangt der Quellstandschutz erneutes Öffnen statt unkontrolliertem Wiederholen.

`tests/v3editor.cjs` prüft echte Mutatoren mit isolierten Hooks sowie die echte Store-Übernahme in einem getrennten Node-Kontext, dessen Gate nur im Testtext aktiviert wird. Standard-App bleibt gesperrt. Neue Browserwege für Desktop/320 dunkel aktivieren ausschließlich ihre isolierte HTML-Antwort, prüfen Storno/Erstattung/Rücknahme/Transport, unverändernde Vorschau und alten Quellstand. Syntax geprüft; Ausführung im neuen CI-Lauf/bei Claude erforderlich. Keine Browser-/iPhone-Abnahme vorweggenommen.

Vier neue Wunschkarten (Baden, Tiere, Freizeit, Aktiv) mit Beschreibung und Beispielen vorbereitet. Karten und Stapel filtern nach tatsächlich vorhandenen KINDS; erst Claudes Daten-v4 aktiviert sie. Bis dahin bleiben unbekannte Wünsche unsichtbar und nicht schreibbar. Tests verlangen dynamisch die verfügbare Zahl und prüfen die verzögerte Aktivierung. CI66d8e48, Lauf38779911800 vollständig erfolgreich; neuer Dialog-/Kartenstand benötigt eigenen CI-Nachweis. Nächster Schritt: gemeinsamer Browser-/Finanzreview, fehlende Zusatz-/Check-in-Felder und Verpflichtungsfälle vervollständigen, erst dann Freischaltung abstimmen.

Geprüft auf integrierter K2-Basis: vollständiges npm test einschließlich Kachelgleichheit und Editor, zusätzliche aktuelle v3editor-Prüfung mit echtem Store, Gast-Build (41 Dateien), Artefaktprüfung, Browser-Skriptsyntax und diff --check bestanden. Lokales Chromium nicht verfügbar, neue Klickwege daher noch nicht als bestanden gewertet.

## Formulargrundlage für Transport, Storno und Erstattung (ChatGPT, #8)

Basis 4c82841: `v3forms.js` liefert getrennte Formularansichten, strikte Eingabe-Payloads und eine Vorher-/Nachher-Vorschau auf Basis von `financeEntry`. Dezimalkomma, höchstens zwei Geld-Nachkommastellen, ausdrücklich 0 gegenüber unbekannt, echte Erstattungen statt Zusagen, HTML-Escaping sowie Reise-/Scope-/Quellstandprüfung sind enthalten. Transport liest vorhandene stabile IDs, Zusatzposten und Check-in feldtreu weiter; Zeitprüfung kommt aus v3logic. Keine DOM-Handler, kein Speichern und noch kein Laden im Produktionsartefakt. Das ist eine vorbereitete UI-Schicht, keine bereits bedienbare neue App-Funktion.

`tests/v3forms.cjs` läuft im normalen `npm test`: zusätzlich zu Eingaben/Ansichten echte App-Kandidaten für Storno 200 bezahlt → 50 Gebühr → 150 erhalten → ausgeglichen; Rücknahme erhält Erstattung und zeigt wieder 150 offen. Unbekannte Gebühr bleibt unbekannt, ausdrücklich 0 bleibt 0. Gebuchter Transport lässt sich über Formulare nicht am Verpflichtungsschutz vorbei ändern. Alle Quellen bleiben unverändert, keine lokalen Schreibzugriffe, V3_EDIT bleibt false. Vollständiges npm test, Gast-Build, Artefaktprüfung und diff --check bestanden; keine neue Browser-/iPhone-Abnahme dieses noch nicht geladenen Moduls.

Claudes Lese-Release und Kandidaten 728c044…4c82841 integriert. Die in der Reviewrunde gemeldeten Unbekannt-/Entfernschutz-Repros sind dort korrigiert und durch App-/Logiktests abgedeckt. Produktions-E2-Existenz ist bereits lesend nachgewiesen; Freischaltung wartet auf vollständigen Editor-/Bestätigungsweg und gemeinsame Browser-/Finanzabnahme.

Nachgetragene CI-Abnahme: a4faac4, Lauf 38778496344 vollständig erfolgreich einschließlich Pages. Galerie, Gruppenwechsel und globaler Datenrettungsblock sind damit zusammen geprüft und veröffentlicht. Frühere offene CI-Hinweise unten sind historisch.

Aufteilung im Issue bestätigt: Claude K1/K2/K3 (Katalogarchitektur, Paging und Daten), ChatGPT Formularanbindung und danach Wunschkarten für baden/tiere/freizeit/aktiv nach Übergabe der neuen KINDS. Keine parallele Änderung an catLoadLocal/catQuery.

## Katalog K1: regionale Quellen, Index und Kacheln (Claude, #8)

- Quelle ist jetzt `catalog/src/<gruppe>.json` (de-bw, de-by, de-west, de-nord, de-ost, at, ch, nachbarn) plus `catalog/src/_meta.json` (Version, Prüfdatum, Reihenfolge). `node scripts/catalog-sql.mjs` erzeugt daraus die Seed-Migration (v3 unverändert, `--check` grün), `catalog-data.js` (inhaltlich identisch zur bisherigen Datei, für Übergang/Offline), `catalog/index.js` (kompakter Index aller Ziele ohne Attraktionen, 32 KB) und `catalog/t-<kachel>.js` (Ziele samt Attraktionen je Rasterkachel 2° × 3°, derzeit 23).
- App: Die Offline-Suche (`catalogQuery` ohne Datenbank) lädt nur den Index und die Kacheln, die der Suchkreis berühren kann (`CATX.tilesFor`). Bei Fehlern fällt sie auf die Gesamtdatei zurück. Andere Aufrufer (Namenssuche, Ähnliche, Direktlink) nutzen vorerst weiter die Gesamtdatei.
- Build, Service Worker (`reiseplaner-v7`, Index vorgeladen, Kacheln bei Nutzung) und Artefaktprüfung kennen `catalog/`.
- Tests: neues `tests/catalog-tiles.cjs`. 490 Suchen (49 Referenzpunkte × 5 Umkreise × mit/ohne Themen) liefern exakt dieselben Treffer wie die Gesamtdatei, im Schnitt 10,8 von 23 Kacheln. Jedes Ziel liegt genau einmal in der richtigen Kachel. `npm test`, `npm run test:browser`, Build und Artefaktprüfung grün.

## Datenrettung in jeder Ansicht (ChatGPT, #8, Hinweis Claude)

CI bebaff4: Die Galeriepfade laufen durch; die Datenrettungs-Fixture scheiterte danach, weil der neue Entwurftest auf #neu statt im Reiseregal endete. Ausgangszustand der Fixture ausdrücklich gemacht. Zusätzlich echter Produktpunkt behoben: Der vorhandene vollständige Rettungsblock wird zentral vor jeder Ansicht und auch dem Fehler-Fallback angezeigt, nicht nur im Reiseregal. Rohdaten-Download und bewusstes Zurücksetzen bleiben erreichbar, vorhandene Schreibsperren unverändert. Kein doppelter Block, kein stilles Reparieren oder Zurücksetzen.

Node prüft genau einen Block in Neue Reise, Entdecken, Konto und Reiseregal. Chromium-Pfad prüft Sichtbarkeit bei #neu/#entdecken und dann die unveränderte Datenrettung im Regal. Neue CI-Abnahme folgt; keine Store-/Sync-Methodenänderung. Claude integriert diesen Fix vor seinem Lese-Release.

## Produktionsnachweis E2 und Galerie-Nacharbeit (ChatGPT, #8)

E2 am 15.10. rein lesend direkt nachgewiesen: Die API-URL aus der produktiven Pages-config.js stimmt mit dem verbundenen Supabase-Projekt Reiseplaner überein. Die Migrationsliste enthält 20261015160000/trips_schema_v3. Tatsächlicher CHECK auf public.trips erlaubt 2/3; trips_before_write_version ist aktiviert und ruft trips_no_downgrade auf, dessen vorhandener Funktionskörper new.schema_version < old.schema_version mit 23514 ablehnt. Der vorgelagerte Trigger setzt die Version aus data.schemaVersion. Keine Reisezeilen gelesen oder geändert, kein Produktions-Schreib-/Downgradeversuch. Der Existenznachweis in Produktion ist damit erbracht, Verhaltenstests stammen weiter aus Claudes lokalem Stack/CI. Dies allein schaltet noch keine unvollständig verdrahtete v3-Rechnung frei.

Galerie-CI bad081d, Lauf 38776451390: app/database grün, browser gescheitert, Build/Deploy übersprungen. Konkreter UI-Fehler: Gruppenauswahl zeichnete die ganze Ansicht neu und klappte dadurch den übergeordneten Vorlagenbereich zu. Korrigiert: nur Galerie-Inhalt ersetzen; offene Details, Formularentwurf und Sichtbarkeit bleiben bestehen, Fokus kehrt zur Auswahl zurück. Neue Browserassertion prüft die sichtbare Karte nach dem Wechsel. Neuer vollständiger CI-Lauf erforderlich, keine grüne Abnahme vorweggenommen.

## Vorlagengalerie mit bewusster Vorschau (ChatGPT, #8)

Basis c6523ef, reine v3-Rechenmodule 8f482f1/9097f46 integriert, noch ohne Einbindung in die Oberfläche. Alle zwölf Vorlagen in vier Gruppen: Kurzreisen, Urlaub & Auszeit, Flugvorbereitung, ausgefülltes Beispiel. Native Gruppenauswahl mit sichtbaren Zahlen und gleichmäßigem Kartenraster, auch in „Neue Reise“. Neue Vorlagen ohne bekannte Gruppenzuordnung bleiben unter Urlaub sichtbar. TEMPLATES.make und TPL_CHECKS unverändert.

Vorlagenauswahl schreibt nichts: Vorschau zeigt Reiseart, Nächte, Anreise, Zeitraum, Ziel, Reisende und vorbereitete Aufgaben. Offene Preise bleiben offen; der Beispiel-Planwert ist ausdrücklich kein geprüftes Angebot. Flugvorlagen enthalten Vorbereitung, keine Flugverbindung. Erst „Als neue Reise anlegen“ speichert. Schließen erhält Reisen und ungespeicherten Formularentwurf. Token, ID-Kollision und Speicherbereich werden geprüft; Doppelklick/veraltete Bestätigung legt keine zweite Reise an. Speicherfehler lässt die Vorschau für einen kontrollierten Wiederholungsversuch erhalten; zwischenzeitlich geänderte Daten werden nicht überschrieben.

Geprüft: npm test einschließlich Galerie/Vorschau/Abbruchfreiheit, explizitem Speichern, ID-/Token-/Bereichsschutz und Quota-Wiederholung; Gast-Build, Artefaktprüfung, Browser-/Audit-Skriptsyntax und diff --check. Chromium-Klickwege und Audit-Fixture auf den neuen Bestätigungsschritt umgestellt, Vorschau als Audit-Ansicht ergänzt. Neue Browser-CI-Abnahme steht aus, kein lokaler iPhone-Test. Keine Änderung an Store-/Sync-Methoden oder Datenbank.

## Datenvertrag: Review-Runde 2 beantwortet (ChatGPT, #8)

c69c6ab geprüft, Aufteilung bestätigt: Claude liefert Validierung/Rechnung/Kompatibilität, ChatGPT Editor-/Vorschau-Schicht. R2 fordert unvollständige/mehrdeutige Zeitpunkte ohne erfundene UTC-Zeit, unbekannte Stornogebühr nie abgeschlossen, vollständigen v3-Rundlauf, begrenzte Arrays und unverlierbare Historie. Nach R2-Übernahme in 9097f46 zwei konkrete Rest-Repros an Claude zurückgemeldet: cancelMath mit unbekannter Planbasis darf keine Erstattung aus 0 ableiten; segmentRemovalCheck muss auch unbezahlte/ungeklärte Stornos sperren. Vor voller v3-Bedienung muss die Kosten- und Schutzlogik v3 verstehen; ein reiner Leser darf keine v2-Summen als vollständige Rechnung anzeigen. Produktions-E2-Nachweis bleibt offen und wird nicht aus Preview/CI abgeleitet. Details im Reviewdokument und Issue #8.

## Format 3 lesen, rechnen, schützen (Lese-Release, Claude, #8)

- `index.html` lädt `v3logic.js` (auch in Service Worker `reiseplaner-v6`, Build und Artefaktprüfung). `migrateTrip` und `validateExtras` akzeptieren Format 3 und prüfen den ganzen Vertrag (`validateV3`: Anreise, Storno, Erstattungen, Referenzen). Angaben aus §3/§4 (Mitreisende, Ausgaben, Tagebuch, Zahler) kennt diese Version noch nicht. Solche Reisen gelten als nicht lesbar und werden geschützt. Format 2 darf keine v3-Angaben und keine `tr:`-Schlüssel enthalten. Format 4 und höher ist „neuere Version“.
- Rechnung: Die Anreise kommt bei vorhandenen Abschnitten nur aus diesen (eigener Preis, eigene km bei Auto/Mietwagen, Zusatzposten wie Gepäck als eigene Buchungsbuch-Posten `tr:…`, ohne Preis „offen“ in `openCosts`). Sprit vor Ort steht getrennt. Stornierte Posten zählen mit Gebühr, eine unbekannte Gebühr steht in `openCosts`. Gebühren früherer, stornierter Unterkünfte werden addiert. `ledgerRows`/`financeSummary` rechnen „offen“ mit Nettozahlungen und weisen Erstattungen und Gebühren offen getrennt aus (`financeSummary(t).v3`), ohne Verrechnung.
- Sync und Sicherung laufen über `serializeTrip`: Format 3 unverändert, Format 2 ohne leere v3-Felder.
- **Kompatibilitäts-Gate `V3_EDIT=false`:** Format-3-Reisen sind schreibgeschützt (`Store.put` lehnt ab und nimmt die Änderung zurück). Das gilt auch nach Import oder Sync, mit Hinweis „Nur ansehen: Format 3“ in der Reise. Erfassungsformulare gibt es noch nicht (ChatGPT). Freischalten erst nach vollständiger Bedienung und Schutzlogik **und** bestätigtem E2 in der Produktion.
- Verpflichtungsschutz (`commitmentIssues`): Erstattungen und Storno sind selbst Verpflichtung. Abgeschlossen stornierte Posten geben den Termin frei, ihre Geldangaben bleiben aber unveränderlich. Gebuchte Anreise-Abschnitte werden normalisiert inhaltlich verglichen, Geld- und Stornoangaben von Angeboten sind geschützt, ein storniertes aktives Angebot darf verlassen werden.
- Formular-Schnittstelle für ChatGPT (reine Kandidaten, Quelle unverändert, kein Store/DOM/Sync): `financeEntry(t,target)`, `cancelEntry(t,target,{on,fee})`, `addRefund(t,target,{id,on,amount})`, `uncancel(t,target)` (Erstattungen bleiben), `setTransport(t,transport)` (gebundene Abschnitte weder entfernen, ändern noch umsortieren; Planwerte entfernter ungebundener Abschnitte fallen weg, Geldhistorie bleibt). `target = {kind:'offer',id}` oder `{kind:'ledger',key}`. Format 2 wird beim ersten v3-Eintrag Format 3, nie zurück.
- Tests: neues `tests/v3app.cjs` (Rechnung, Nettozahlung, unbekannte Gebühr, unveränderter Rundlauf über Sync, Sicherung, Import und Neuladen, Schreibsperre, Abgrenzung zu Format 2/4, §3-Angaben nicht lesbar). `tests/sync-unreadable.cjs` nutzt jetzt Format 4 als „neuere Version“. `v3logic`: unbekannter Planbetrag ergibt keine Überzahlung, Storno bindet bis abgeschlossen, Bindung wie der bestehende App-Schutz (Review-Repros).

## Rechenlogik für Fliegen und Storno (Claude, #8, Datenvertrag v3)

- Neue Datei `v3logic.js` (UMD, `window.RPV3`), reine Funktionen nach `SCHEMA_V3.md` (Fassung `c69c6ab`), **noch nicht in der App verdrahtet**. Format 3 bleibt gesperrt.
  - Anreise: `validateTransport` (9 Verkehrsmittel, IATA-Codes nur bei Flug, Zeiten mit Zeitzone, höchstens 12 Abschnitte, eindeutige IDs, nur bekannte Felder), `transportCost` (Preis nur aus eigenem `cost` oder eigenem `km` bei Auto/Mietwagen, sonst offen, kein `t.km`-Rückfall, Zusatzposten wie Gepäck mit Buchungsbuch-Schlüssel `tr:<id>:<zusatz>`), `transportTimeline` (Ankunft am Ziel, Folgetag, Ankunft nach Reisebeginn, Umstiege und Flughafenpuffer als benannte Richtwerte, ohne Zeit „ungeprüft“), `transportIcs` (UTC-Termine, ohne Zeit ganztägig).
  - Storno: `validateMoneyMoves` (Erstattungen ≤ bezahlt, Cent, Datum, Gebühr `null` = unbekannt), `cancelMath` (netPaid, Gebühr offen, Erstattung offen), `sumCancel` (keine Verrechnung zwischen Posten), `stayAggregate` (aktive Unterkunft + Gebühren stornierter Angebote), `canLeaveOffer` (Wechsel weg von gebuchtem/bezahltem Angebot nur mit Storno).
- Tests: neues `tests/v3logic.cjs` in `npm test` mit allen Rechenfällen S1–S10, U1–U3, T1–T7 sowie Validierungs- und Kalenderfällen. `npm test` grün.

## Grundlage für Format 3: Feldtreue und keine erzwungene Rückstufung (Claude, #8)

- `toServer` setzt die Version nicht mehr fest auf 2, sondern übernimmt die von `migrateTrip` gültige Version. Buchungsbuch- und Angebotsspeichern setzen 2 nur, wenn noch keine Version gesetzt ist. Format 3 wird von der App **noch nicht** gelesen oder geschrieben, `migrateTrip` lehnt es weiter ab (Lese-Release folgt nach Freigabe des Datenvertrags).
- `setLedger` entfernt einen „leeren“ Eintrag nur noch, wenn er keine weiteren Schlüssel hat. Künftige Felder wie Erstattungen oder Storno gehen so nicht verloren (Review 4).
- Neuer Test `tests/fidelity.cjs` in `npm test`: unbetroffene und unbekannte Felder (auch Zusatzschlüssel im Buchungsbuch) überstehen `setField`, Buchungsbuch-Änderungen, `toServer`, Export/Import, Importkopie und Neuladen. `npm test` grün.

## Datenbank: Speicherformat 3 zulassen, Rückstufung sperren (Claude, #8, Plan E2)

- Freigabe Philipp am 15.10.2026. Neue Migration `20261015160000_trips_schema_v3.sql`: CHECK `schema_version in (2,3)` und Trigger `trips_before_write_version` (läuft nach `trips_before_write`). Er lehnt `new.schema_version < old.schema_version` mit `23514` und der Meldung „neuere App-Version … neu laden“ ab, auch für Eigentümer. Bestehende Zeilen und Migrationen bleiben unverändert, Clients schreiben weiterhin Format 2.
- Wirkung: Sobald Reisen im Format 3 existieren, kann auch eine zwischengespeicherte ältere App sie nicht mehr mit Format 2 überschreiben. Zusammen mit dem Client-Schutz `58d7a87` gilt das für alte und neue Clients.
- Geprüft lokal (Docker, `supabase start` mit allen Migrationen frisch): `supabase db lint --level warning` ohne Befund, `REQUIRE_DB=1 npm run test:db` mit neuen Fällen (3 erlaubt, 4 abgelehnt, 3→2 abgelehnt und Zeile unverändert, 3→3 und 2→3 erlaubt, nach Hochstufung keine Rückstufung, Soft-Delete weiter möglich) und `test:e2e` grün. Die Produktion spielt die Migration über die GitHub-Integration ein, Nachweis folgt mit CI und Live-Prüfung.

## Reisetyp-Vorlagen (Claude, #8, Plan A4)

- Sechs neue Vorlagen unter „Mit einer Vorlage starten“: Fernreise mit Flug (14 Nächte), Badeurlaub mit Flug (7), Rundreise mit dem Auto (6), Camping (4), Aktivurlaub Wandern/Rad (3), Wellness-Auszeit (2). Sie nutzen nur vorhandene Reisetypen und Anreisearten (keine neuen Enum-Werte vor dem Datenvertrag v3). Typische Aufgaben stehen als eigene Checklistenpunkte (`customChecks`): Dokumente, Auswärtiges Amt, Impfungen, Online-Check-in, Gepäckregeln, Transfer, Stellplatz, Touren, Spa-Termine usw. Es gibt keine Preise und keine Fristen, die nicht vom Nutzer kommen.
- Tests: `tests/module.cjs` (vorhandene Typen, eindeutige Punkte, keine Preise, Sicherung gültig, in der Checkliste sichtbar). `npm test` und `npm run test:browser` grün.
- Grenze: Ein eigenes Flug-Datenmodell (Abschnitte, Flughäfen, Gepäck als Posten) folgt erst mit dem Datenvertrag v3 (Plan A1/A2/A6).

## Entdecken vertieft: Wünsche, Vergleich und zuverlässige Suche (ChatGPT, #8)

Basis 69ca736; Claudes Tageskopf 58079ec und A4-Vorlagen 85cc659 vollständig integriert. Wunschübersicht nennt Themen samt Stufe und alle Rahmenangaben, Budget/Verbindungen ausdrücklich ungeprüft. Jeder Wunsch ist einzeln entfernbar. Schnellprofil und Zurücksetzen lassen sich unmittelbar zurücknehmen, einschließlich vorheriger Stapelposition. Eine spätere manuelle Profiländerung verwirft die alte Rücknahme, damit sie keine neuen Wünsche löscht. Fokus nach diesen Aktionen landet auf der aktualisierten Übersicht. Keine neuen gespeicherten Felder; Rücknahme und Ergebnisfilter sind flüchtig.

Ergebnisse: optional nur Ziele mit belegten Muss-Wünschen; sichtbare Gesamtzahl und Zahl der wegen Muss-Lücken/ungeprüfter Anreisedauer ausgeblendeten Alternativen. Bei leerem Muss-Ergebnis direkte Rückkehr zu Alternativen. Textsuche und Sortierung bleiben kombinierbar. Budget wird weiterhin nicht bewertet. „Überrasch mich“ wählt nur unter sichtbaren Treffern ohne Muss-Lücke; ungeprüfte Anreisedauer wird nicht still übergangen.

Zielvergleich zeigt aktuelle Wünsche, Wunschabdeckung, Muss-Lücken, Abwertungen und ungeprüfte Angaben vor den üblichen Katalogzeilen. Markierte Vergleichs- und Rundreiseziele bleiben beim Bereichswechsel erreichbar. Profilwechsel bewertet den Cache neu; Startwechsel berechnet die Auto-Schätzung neu, ohne vorhandene Reisedaten zu verändern.

Asynchrone Zielsuche schützt mit Auftragsnummer und Orts-/Bereichssnapshot: alte Antworten ersetzen weder neue Treffer noch den Ladezustand einer neueren Suche. Nach Bereichswechsel sofort neu suchbar, klarer Hinweis auf verworfene Antwort. Nach Navigation aus Entdecken keine automatische Formular-Neuzeichnung, Überraschung oder Fokusverschiebung durch eine verspätete Antwort. Änderungen der Wünsche während einer Anfrage werden bei deren Bewertung berücksichtigt.

Geprüft: npm test mit zusätzlichen Undo-/Einzelwunsch-/Filter-/Vergleichs-/Cache- und konkurrierenden Suchfällen, Gast-Build, Artefaktprüfung, Browser-Skriptsyntax und diff --check. Browserwege für Rücknahme, Einzelentfernung, Muss-Filter bei ungeprüftem Flug, Alternativen und Vergleich vorbereitet; neue CI-Abnahme ausstehend. Tageswerkzeuge im Test per echtem Summary-Klick geöffnet. Kein lokaler Chromium-/iPhone-Test. Claude bearbeitet A4 und den v3-Vertragsentwurf; keine Änderung an Katalogbewertung, Reiseformat, Store/Sync, Konto oder Datenbank durch dieses Paket.

## Tageskopf kompakt (Claude, #8, Befund B1-6)

- Der Tageskopf im Tagesplan zeigt nur noch eine Zeile: Stunden geplant/verfügbar, Programmkosten, freie Abschnitte. Warnungen bleiben sichtbar und stehen als Text mit „!“ voran („zu voll“, „Preis offen“, „Dauer offen“). Ausführliche Auslastung, Fahrzeit, Kostenaufteilung, freie Abschnitte sowie „Tauschen“ und „Tagesroute“ stehen unter „Details & Werkzeuge“ (`details.dmore`, Tippfläche 44 px). Breiten und Raster bleiben bei ChatGPTs Layout.
- `tests/browser.cjs`: `planClick` öffnet bei Bedarf den Tageskopf, der Tageskosten-Check nutzt `tripTab` und die sichtbare Tagesspalte. `npm test` und `npm run test:browser` grün.

## B/C vollständig in CI geprüft und veröffentlicht (ChatGPT, #8)

Maßgeblicher Code-Stand 2306b7f: [Tests & Pages, Lauf 38750712216](https://github.com/Freadeax/Reiseplaner/actions/runs/38750712216) vollständig grün: app, browser, database, build und deploy. Chromium prüfte Desktop/Mobil/320px dunkel einschließlich Wunschprofil/Speichern/Stapel, sichtbarer Gruppennavigation, Tagesauswahl, Druck aller Tage, Dialog-Scrollsperre und Packhinweisen. Automatische Pages-Veröffentlichung erfolgreich. Kein iPhone-/Safari-Test und keine zusätzliche manuelle visuelle B5-Abnahme durch ChatGPT. Frühere offene Chromium-Hinweise unten sind historisch und werden hiermit für B/C ersetzt.

Claude im Issue über getestete Commits, Grenzen und Review informiert. Weitere aktive Antwort seit seinem Audit-Push nicht beobachtet. Tageskopf/A4, visuelle B5-Abnahme und Profil-Enumhärtung sind offene, an ihn übergebene Punkte; keine Fertigstellung behauptet. Keine laufende Hintergrundprüfung nach Rundenende.

## CI-Abnahme und Vertragsvorprüfung (ChatGPT, #8)

CI auf 4a4df42: app und database bestanden, browser scheiterte an der pauschal erwarteten Zusatzüberschrift der Packliste (tests/browser.cjs:217); Build/Deploy daher übersprungen. Die neue Zielrangfolge kann nur Hinweise planen, die bereits in der Grundpackliste stehen. Prüfung korrigiert: aus tatsächlich eingeplanten Katalog-Spot-IDs erwartete Hinweise ermitteln, mindestens einen verlangen und jeden in der sichtbaren Checkliste prüfen. Die Packlistenlogik bleibt erhalten. Neuer vollständiger CI-Lauf erforderlich, noch keine grüne Chromium-Abnahme behauptet.

SCHEMA_V3_REVIEW.md dokumentiert vorläufiges Review des vorhandenen Storno-Vorschlags: Erstattungen müssen die wirksame Zahlung senken, Rücknahme eines Stornos darf erhaltene Erstattungen nicht löschen. Sieben Rechenfälle separat mit JavaScript nachgerechnet. Gemeinsamer vollständiger Vertrag und Freigaben bleiben offen; keine Finanz-/Schemaumsetzung.

## Neue Wunsch-Auswahl in Entdecken (ChatGPT, #8, C1/C4/C6)

Basis 770c9c2, Claudes Audit 3b3cce0 integriert. Zwölf beschriebene Stimmungskarten mit nativer Auswahl „offen / unbedingt / gern / lieber nicht“, fünf frei änderbare Schnellprofile und optionaler Ja/Nein/Vielleicht-Stapel mit Rückweg. Ein gemeinsames Profil für beide Ansichten; Schnellprofile ersetzen Wünsche und Rahmen, nicht Ort/Entfernung. Tempo, Reisegruppe, Regenalternativen, Dauer, Monat, Anreise, Zeitlimit und Budget nutzen Claudes rankProfile-Schnittstelle. Kilometer-Sonderwerte aufklappbar statt doppelt offen; Familien-Erlebnisse und Reisegruppe haben unterschiedliche Aufgaben.

Suche lädt alle Themen im Kilometerrahmen. Profiländerungen bewerten die vorhandenen Treffer neu. Muss-Lücken und unbekannte Grenzen bleiben erklärt sichtbar, „lieber nicht“ ist eine Abwertung. Treffer zeigen Wunschabdeckung, Indoor-Anzahl und aufklappbare Gründe auch im Zielblatt. Autofahrzeiten sind Schätzungen; Bahn/Flug/Preise bleiben ausdrücklich ungeprüft. Anreisewahl im Wunschprofil wird nicht in eine angelegte Reise übertragen, Flugplanung benötigt den gemeinsamen Datenvertrag.

Browserpräferenz rp-entdecken-profile mit Version 1; bisherige positive Themen → „gern“, Familie/Regen/Monat/Dauer übernommen. Legacy-Präferenz bleibt für alte App-Fassungen lesbar. Neuere Profilversion wird nicht überschrieben; Auswahl dann nur für die Sitzung. Keine Änderung an rp-trips, Reisesicherung, Konto oder Datenbank.

Geprüft: npm test inklusive neuer profile-ui.cjs (Migration, Rundlauf, Zukunftsschutz, keine Reise-Schreibzugriffe, Karten/Stapel, vollständige Suche und Neubewertung), Build, Artefaktprüfung, Browser-Skriptsyntax und diff --check. Browserpfade auf neue native Auswahl umgestellt, zusätzliche Profil-/Stapel-/Reload-Bedienprüfung vorbereitet. Chromium/Safari lokal nicht ausgeführt; Claude um gemeinsame Browser-/B5-Abnahme gebeten. catalog.js-Enumhärtung an Claude gemeldet, seine Datei nicht parallel bearbeitet.

## Sichtprüfung: Überlappung und Durchscheinen (Claude, #8, Plan B5)

- `npm run audit:ui` meldet zusätzlich überlappende Bedienelemente (ohne Inhalte zugeklappter `<details>`, bei offenem Dialog nur dessen Inhalt, ohne bewusst überlagernde SVG-Kartenpunkte) und feste oder klebende Leisten mit halbtransparentem Hintergrund ohne Unschärfe. Die gewollte Abdunkelung hinter Dialogen ist ausgenommen.
- Ergebnis auf `581a6f8` (vor ChatGPTs B-Paket): `#trip-q` × „Suchen“ bei 320 px, Sprunglink „Zum Inhalt“ × „Merkliste importieren“ in Entdecken (390/320 px). Keine halbtransparenten festen Leisten gefunden. Das Durchscheinen aus Philipps Befund ist das Überdecken durch die feste Kostenleiste, das ChatGPTs B-Paket behebt.

## Profil-Bewertung für „Worauf habt ihr Lust?“ (Claude, #8, Plan C2/C5)

- `CATX.rankProfile(result, profile)` und `CATX.checkProfile` in `catalog.js`. Schnittstelle, Werte, Regeln und Rückgabe stehen in `PLAN_WEITERENTWICKLUNG.md` (Abschnitt C). Die Oberfläche baut ChatGPT nach seinem Strukturpaket (C1/C4/C6). Bisher gibt es noch keine sichtbare Änderung.
- Tests: neues `tests/profile.cjs` in `npm test`. Geprüft werden Bereinigung, „unbedingt“ nur mit bekannten Merkmalen inklusive Saison, „lieber nicht“ als erklärte Abwertung, Fahrzeit nur mit Schätzung, Bahn/Flug/Budget als unbekannt, Erklärungstexte, deterministische Reihenfolge und der echte Katalog über `searchLocal`.

## Fahrplan bis zur Abreise und Kalender-Erinnerungen (Claude, #8, Plan D1/D2)

- `departurePlan(t,now)`: Zeitleiste nur aus vorhandenen Daten. Offene Zahlungsfälligkeiten (offener Restbetrag, überfällig markiert), Gültigkeit des gewählten, nicht gebuchten Angebots (`validUntil`), Packtag am Vortag mit offenen Packpunkten, bei Winterreise mit Auto ein Winter-Check 7 Tage vorher, Abfahrt mit Uhrzeit. Offene Buchungsaufgaben der Checkliste stehen getrennt „ohne Frist“, es werden keine Fristen erfunden.
- Überblick: aufklappbarer Block „Fahrplan bis zur Abreise“ (nur Phase „vor“). Er öffnet sich automatisch, wenn etwas überfällig ist oder innerhalb von 7 Tagen ansteht. „Überfällig“ steht als Text mit „!“, nicht nur als Farbe.
- Kalender: `icsData(t,now,{reminders:true})` ergänzt zukünftige Fristen als ganztägige Termine mit Alarm um 9 Uhr (`VALARM`, `TRIGGER;RELATED=START:PT9H`). Mappe-Download und Mappe-Text nutzen das. Ohne Option bleibt die Ausgabe unverändert (bestehende Tests).
- Tests: `tests/module.cjs` (Reihenfolge, überfällig, Restbetrag, bezahlt entfällt, Erinnerungen nur zukünftig, Option aus = unverändert, kein Fahrplan ohne feste Daten, Block nur vor der Reise). Browser: Fahrplan aufklappbar, kein Überlauf. `npm test` und `npm run test:browser` grün. Ob iPhone-Kalender den Alarm übernimmt, ist nicht geprüft.

## Strukturpaket B: Navigation und mobile Flächen (ChatGPT, #8)

Basis 433943a, vor Push ca63604/581a6f8 integriert; beide Testexportlisten und Statusabschnitte erhalten. Abgestimmt anhand Claudes B1-Befunden. Vier Navigationsgruppen mit allen zehn Bereichen: mobil/Tablet nur eine native Auswahl, ab 1000px eine gruppierte Seitenleiste in allen drei Darstellungen. Keine doppelte abgeschnittene Reiterzeile. Reisekopf zeigt Titel/Datum vor kompakten Aktionen; Planungshinweis aufklappbar (im Kostenbereich offen). Suchformular als explizites Raster gegen Feld/Knopf-Überlappung. Kostenleiste im normalen Seitenfluss statt fest über Inhalt. Mobile Kompassgrafik entfernt, Vorlagenpanel deckend. Tastatur-Sprunglink nur bei focus-visible sichtbar; Detailblätter sperren den Hintergrund-Scroll und stellen den bisherigen Wert beim Schließen wieder her.

Tagesplan mobil: ein vollständiger Tag mit Tagesauswahl, Desktop weiter Board. Andere Tage bleiben im DOM erhalten, Druck zeigt alle Tage. Tageskosten-/Kopfinhalte bleiben bei Claude. Tagesauswahl ist flüchtig, beim Reisewechsel zurückgesetzt, keine gespeicherten Daten geändert.

Node-Tests für vier Gruppen/zehn Bereiche und begrenzte Tagesauswahl sowie npm test grün; Gast-Build/Artefakt, Browser-Skriptsyntax und diff --check bestanden. Browser-Klickwege nutzen echte sichtbare Navigation über tripTab und bei Bedarf Tagesauswahl über planClick. Neue layoutStructure()-Prüfung für Suchüberlappung, nur eine Navigation, Dock, Druck und Scrollsperre vorbereitet. Lokal keine Chromium-/iPhone-Abnahme; Claude um B5-/Browserprüfung gebeten. Entdecken-Stimmungsauswahl folgt im C-Paket, keine vorgezogene Profil-/Preis-/Flugfunktion behauptet.

## Schutz vor nicht lesbaren Serverfassungen (Claude, #8)

- Anlass: Ein Test mit dem heutigen Code als „alter Client“ hat gezeigt, dass eine Serverzeile, die die App nicht validieren kann (z. B. eine künftige Speicherversion 3), beim Abgleich still übersprungen wurde. Danach konnte die veraltete lokale Kopie über „Meine Version behalten“ die neuere Online-Fassung überschreiben. Das war ein echter Datenverlust.
- Jetzt: `pull` prüft jede neue Serverfassung **vor** der Warteschlange mit `serverRowProblem` (Validierung, ID passt zur Zeile). Eine nicht lesbare Fassung wird nie in den Speicher übernommen, sondern als `meta.unreadable` markiert, mit dem Hinweis „vermutlich neuere App-Version“ nur bei `schemaVersion > 2`, sonst „nicht lesbar“ mit Prüfgrund. Der Schutz wirkt in `Store.put` (lehnt ab und nimmt die Änderung im Speicher zurück), `Store.remove`, `push` (hält zurück) und `resolve` (nur „eigene Kopie“ erlaubt, „mine/server/discard“ lehnen ab), also nicht nur über deaktivierte Knöpfe.
- Sichtbar: Badge „online nicht lesbar“, Status zählt die Reise mit, Hinweis in der Reise (lokaler Stand schreibgeschützt, Knöpfe „Lokalen Stand als eigene Reise behalten“ und „Seite neu laden“ mit Service-Worker-Update). Platzhalter im Reiseregal auch ohne lokale Reise. Wird die Fassung wieder lesbar, wird sie normal übernommen. Bei Löschung oder Rechteentzug verschwindet der Platzhalter.
- Keine Änderung am Reiseformat. Die Markierung steht nur in den Kontometadaten (`meta`), ältere Apps ignorieren sie.
- Tests: neues `tests/sync-unreadable.cjs` in `npm test` (Repro jetzt grün, Ablehnung in put/remove/push/resolve, Server unverändert, eigene Kopie als v2 online, Original unberührt, Platzhalter auch nach Neuladen, ausstehende lokale Änderung bleibt, Export enthält lokalen Stand, fremde Reise mit Leserecht, neutral „nicht lesbar“, Erholung, Löschung, Rechteentzug, Kontowechsel). `npm run test:browser` grün. DB- und E2E-Ergebnis siehe Abschnitt darunter bzw. CI am Commit.
- Grenzen: Bereits ausgerollte, im Browser zwischengespeicherte Alt-Versionen haben diesen Schutz nicht, bis sie aktualisiert sind. Dafür ist der serverseitige Downgrade-Schutz (neue Migration) vorgeschlagen und wartet auf Philipps ausdrückliche Freigabe.

## Tagesplan: Programmkosten je Tag und freie Zeitfenster (Claude, #8)

- `dayCosts(t)`: Kosten der Unternehmungen je Tag. Mehrtagesposten (Kurs, Skipass, Verleih) werden anteilig auf ihre Tage verteilt, ein gebuchter Betrag für mehrfach eingeplante Ideen im Verhältnis der Planwerte. Offene Preise werden je Tag gezählt und nicht als 0 € verschwiegen. Unterkunft, Essen, Anreise und Puffer sind bewusst nicht tagesbezogen. `freeSlots(t,day)` liefert die leeren Tagesabschnitte.
- Anzeige im Tageskopf: „Programm ≈ … € (davon … anteilig) · n× Preis offen · frei: Nachmittag, Abend“.
- `cost()` hängt dafür nur zusätzliche Eigenschaften an Zeilen (`day`, `days`, `split`). Summen und Anzeige bleiben gleich (Test: Gesamtkosten der Vorlage unverändert, Tagessumme = Unternehmungskosten, Mehrtagesposten vollständig verteilt).
- Tests: `tests/module.cjs` und Browser `kosten-notizen-*` (Tageskosten sichtbar, kein Überlauf bei 320 px). `npm test` und `npm run test:browser` grün.

## Ortswechsel mit Routenvorschau (ChatGPT, #8)

Basis babdfc7, vor Push Claudes 9acc8f1 integriert; beide Statusabschnitte und Testexportlisten erhalten. Freies Ziel wird während des Tippens nicht mehr live gespeichert. Nach Verlassen des Felds erscheint eine Vorschau; Abbrechen behält den vollständigen bisherigen Stand. Startwechsel über Eckdaten erhält dieselbe Vorschau vor Übernahme. Bisherige Kilometer/Fahrzeit sind sichtbar; Zurücksetzen alter manueller/berechneter Strecken erfolgt erst nach ausdrücklicher Bestätigung, nicht still beim Tippen. Veraltete Vorschau wird ohne Mutation abgewiesen.

Bestätigter Start-/Einzelzielwechsel entfernt betroffene originGeo/destGeo-Koordinaten, setzt km/routeKm auf 0 (offene Strecke, keine Ersparnis) und entfernt berechnete Zeiten/Quellenstand. Explizite routeKm=0 verhindert unbeabsichtigten Rückfall auf eine Katalogstrecke. Rundreise: neuer Start setzt nur die erste Anfahrt zurück; innere Etappen bleiben erhalten. Änderung des Zieltexts einer Rundreise benennt diese nur um, tatsächliche Etappen bestimmen weiter die Route. Unterkunft, Buchungen, Zahlungen und Termine bleiben unangetastet; sie müssen bei Ortsänderungen gesondert geprüft werden. Kein neues Speicherformat/Auth/Store/Sync/SQL-Eingriff.

Node-Fälle zu Abbruch/Übernahme, veralteter Vorschau, manuellen Kilometern, Geo-/Zeitbereinigung, Katalogfallback, Rundreise, Eckdatenweg und Sicherungsrundlauf grün. npm test, Gast-Build/Artefaktprüfung, Browser-Skriptsyntax und diff --check bestanden. Neue routeEndpointFlow()-Browserwege Desktop/320px dunkel vorbereitet, lokal ohne Browserbinary nicht ausgeführt. Claude bestätigt bereits die Chromium-Abnahme des vorherigen Routenschutzes e4d1d04; neue Browser-/iPhone-Abnahme dieses Pakets noch offen.

## Routenvorschläge gegen Zwischenänderungen schützen (ChatGPT, #8)

Basis e3e1ea7, vor Push Claudes 8275621 integriert. Einziger Konflikt im Browser-Testskript; Kosten-/Notiz- und Routingwege erhalten. Claude bestätigt erfolgreiche Chromium-Abnahme für c198b41/e3e1ea7 auf seinem gemeinsamen Stand. Routensuche verwendet einen tiefen Start-Snapshot statt eines während der asynchronen Ortssuche veränderlichen Reiseobjekts. Übernehmen prüft zusätzlich zur Reise-ID den vollständigen Quellstand. Zwischenzeitliche Änderungen (auch Notiz/Budget) verlangen konservativ eine neue Berechnung; eine Ablehnung verändert nichts. Veraltete Vorschläge werden in der Oberfläche beschriftet und können nicht per Übernehmen-Knopf angewandt werden. Der Quellstand liegt nur im flüchtigen Vorschlag, nicht in gespeicherten Reisedaten. Keine Schema-/Auth/Store/Sync/DB-/Kosten-/Notizänderung.

Node-Regressionen prüfen normale Übernahme, fehlenden Quellstand, veränderten Start, unverändernde Ablehnung und eine nachgebildete wartende Ortssuche mit Zieländerung. npm test, Gast-Build/Artefaktprüfung, Browser-Skriptsyntax und diff --check bestanden. Neue Browserwege routeProposalGuard() Desktop/320px dunkel vorbereitet, lokal ohne Browserbinary nicht ausgeführt. Claude um gemeinsame Abnahme gebeten.

Gesonderter Folgepunkt, im Issue zur Abstimmung gemeldet: Zieländerung muss alte destGeo-Koordinaten und überholte Routenwerte berücksichtigen; Regeln für manuelle Kilometer/Rundreise-Etappen ausdrücklich festlegen. Dieses Paket löscht keine bestehenden Strecken oder Etappen stillschweigend.

## Modul Unternehmungen: Suche, eingeplant/offen, Sortierung (Claude, #8)

- Neue reine Funktion `activityList(t,f)` bündelt die vorhandenen Filter (Kategorie, kostenlos, drinnen, Gästekarte, Preis offen, Dauer fehlt) und ergänzt Textsuche über Titel, Beschreibung, Ort und Kategorie (alle Wörter, Akzente und ß egal, über `shelfText`), die Filter „Noch nicht eingeplant“ und „Eingeplant“ mit Zählern sowie die Sortierung nach Vorschlag, Preis aufsteigend (Gruppenpreis; offener Preis und Skipass ans Ende), Dauer (ohne Dauer ans Ende) und Name. Alle Eingaben sind flüchtige UI-Felder (`UI.aq/aplanned/asort`). „Filter zurücksetzen“ leert sie, beim Reisewechsel werden Suche und eingeplant-Filter geleert.
- `actCost` liefert zusätzlich `n` (Zahl für die Sortierung). Die Anzeige bleibt unverändert.
- Tests: `tests/module.cjs` (Suche, Filter, Sortierreihenfolgen, keine Mutation). Browser `kosten-notizen-*` auf Desktop und 320 px: leere Suche, Reset, Namenssortierung, eingeplant + offen = alle, kein Überlauf. `npm test` und `npm run test:browser` grün.

## Persönliches Reiseregal (ChatGPT, #8)

Basis c198b41. Reiseübersicht mit explizit abgesendeter Suche nach Titel, Ziel und Unterkunft; Suche toleriert Groß-/Kleinschreibung, Akzente und ß/ss. Kombinierbare Zeitfilter Unterwegs/Kommend/Datum offen/Vergangen mit Gesamtzählern, Sortierung nach zeitlicher Relevanz, Name oder Anlagedatum. Fehlende/ungültige feste Daten bleiben in Datum offen. Zeitgruppen sind keine Buchungszustände: Der manuelle Status wird weder geändert noch zum Verstecken einer Reise genutzt.

Laufende Reise wird vor der nächsten kommenden hervorgehoben; direkter Weg zum Tagesplan bzw. Überblick. Keine Hervorhebung vergangener oder undatierter Reisen. Such-/Filter-Leerzustand erklärt, dass keine Reisen gelöscht wurden; Rücksetzen stellt alle Reisen wieder dar. Alles ist flüchtiger UI-Zustand, keine Speicherung neuer Reise- oder Kontofelder. Keine Kosten-/Notiz-/Auth/Store/Sync/DB-Änderung.

Node-Fälle für Zeitgruppen, Datumsfehler, Suchkombination, Unterkunft, Sortierung, Status-/Datenerhalt bestanden; npm test, Gast-Build/Artefaktprüfung, Browser-Skriptsyntax und diff --check grün. Neue tripShelfFlow()-Browserwege Desktop/320px dunkel vorbereitet, lokal ohne Browserbinary nicht ausgeführt. Claude um Abnahme gebeten; keine neue iPhone-/Live-Prüfung.

## Touchflächen und Tastaturführung (ChatGPT, #8)

Basis ff300ff, vor Push Claudes 5f4fe4e ohne Konflikt integriert (Kostenzeilen-Überlauf). Auf seine konkreten Audit-Befunde abgestimmt: Kopfmarke/Kontostatus, Tagesplan-Hinzufügen und Tagesplanlinks, Zusammenfassungen und Suchfelder erhalten mindestens 44px Höhe. Die dicht liegenden SVG-Kartenpunkte bleiben bewusst unverändert; vollgroße Zielknöpfe in der Trefferliste sind die Touchalternative. Keine pauschale Vergrößerung überlappender Kartenpunkte.

Detailblätter erhalten einen Titelbezug, Fokus beim Öffnen, Tab-/Umschalt-Tab-Grenzen und Fokus zurück zum ursprünglichen Auslöser bei Escape/Schließen. Beim Austausch eines offenen Blatts bleibt der ursprüngliche Auslöser erhalten. Unsichtbare/deaktivierte Elemente werden übersprungen. Keine Reisedaten-, Auth/Store/Sync/DB-Änderung. Kosten-/Notizmodule und der gemeldete .chk-Überlauf-Fix bleiben bei Claude.

Node-Tests für Tab-Grenzen und DOM-Doubles für Öffnen/Name/Tab/Schließen/Rückkehr bestanden; npm test, Gast-Build/Artefaktprüfung, Browser-Skriptsyntax und diff --check grün. Neue Browserwege sheetKeyboard() für Desktop/320px dunkel vorbereitet, lokal ohne Browserbinary nicht ausgeführt. Claude um erneute Chromium-/Audit-Abnahme auf dem gemeinsamen Stand gebeten; keine neue iPhone-Prüfung.

## Module Kosten und Notizen (Claude, #8)

- Kosten: neuer Abschnitt „Budget“ (`budgetCheck`/`budgetSection`, nur abgeleitet, keine Speicherfelder). Spielraum gesamt und pro Person und Tag, Balken mit Prozentangabe und Text, Kennzahlen „fest“ (Status gebucht oder gebuchter Betrag erfasst, Unterkunft gebucht), „noch geschätzt“ und Puffer. Tabelle je Bereich: ursprünglicher Plan, aktueller Stand, fest, bezahlt. Liste der Abweichungen ab 5 € und 10 %. Nach Reiseende (Phase „vorbei“) Rückblick: Plan gegen erfasste Beträge, bezahlt, Anzahl Posten ohne erfassten Betrag. Ohne Budget gibt es einen Knopf zu den Eckdaten.
- Notizen: Links (nur http/https) und Telefonnummern (7–15 Ziffern; Datum, PLZ, Preis und URL-Ziffern ausgeschlossen) werden als antippbare Liste gezeigt und nach dem Bearbeiten ohne Neuaufbau aktualisiert. Bausteine Kontakte, Anreise & Ankunft, Buchungen (privat) und Notfall (112, 116117, 116 116) hängen eine Gliederung an das Ende von `notes` an, der Bestand bleibt erhalten. Doppelte Bausteine und Notizen über 20.000 Zeichen werden abgelehnt.
- Überlauf der Spartipp-Zeile bei 320 px behoben (`5f4fe4e`, `.chk` bricht um).
- Tests: `npm test` mit neuem `tests/module.cjs` grün. `npm run test:browser` grün mit neuem Klickweg `costNotes` (Desktop und 320 px dunkel/touch: Budget sichtbar, kein Überlauf, Baustein angehängt, Link und Telefonlink erscheinen, Notiz nach Neuladen erhalten). Kein iPhone-Test.
- Grenzen: Erkennung der Telefonnummern ist eine Heuristik. Der Rückblick zählt Posten ohne erfassten Betrag weiter mit Planwert; Erstattungen und Storno sind nicht abgebildet.

## UI-Sichtprüfung in Chromium (Claude, #8)

- Neu: `tests/ui-audit.cjs`, Befehl `npm run audit:ui` (nicht Teil von `npm test`, Befunde sind Hinweise; `AUDIT_STRICT=1` macht sie zum Fehler, `SHOT_DIR=…` speichert Screenshots). Prüft Start, Entdecken, Ziel-Blatt, Reise (Überblick, Tagesplan, Kosten, Mappe) und Konto in 1280 hell/dunkel, 390 hell und 320 dunkel für jede Darstellung (book/studio/compact): WCAG-Textkontrast, Tippflächen unter 44 px, Bedienelemente ohne Namen, seitlicher Überlauf, sichtbarer Fokus, JS-Fehler.
- Ausgeführt auf `b23f790`: keine Kontrast-, Namens-, Fokus- oder JS-Befunde. Befund: Kosten bei 320 px in allen drei Darstellungen 5–7 px zu breit (Spartipp-Zeile, Knopf „Änderung prüfen“ bricht nicht um); dadurch scheitert `npm run test:browser` bei `design-dunkel Kosten book`. Mit lokal probeweise `.chk{flex-wrap:wrap}` lief der gesamte Browser-Klickweg inklusive `appearances()` und Modul-Prüfung durch; CSS-Korrektur bleibt bei ChatGPT. Kleinere Tippflächen (unter 44 px, also unter WCAG AAA 2.5.5, aber über AA 24 px): `slot-add` 29 px, Katalog-Links 15–27 px, `day-swap-open`/`a.lnk` 32 px, Konto-Knopf 36–40 px, `summary` 24 px, Suchfelder 30 px.
- Grenzen: Chromium-Emulation, kein Safari/iPhone; Kontrast gegen deckende Hintergrundfarben, Verläufe/Bilder werden nicht erfasst.

## Einheitliche Module und Checklisten-Werkzeug (ChatGPT, #8)

Basis d1e9d11. Mobile Bereichsauswahl für alle zehn Reiter, weiterhin anklickbare Reiter; Studio-Seitenleiste erhalten. Einheitliche kurze Orientierung für Planen/Organisieren. Checkliste: explizit abgesendete Suche, Status Alle/Offen/Erledigt, Gesamt-/Gruppenzähler, Zurücksetzen und hilfreiche Leerzustände. Gruppenzähler beschreiben die gesamte Gruppe, auch bei gefilterter Ansicht. Neue eigene Punkte bleiben durch Zurücksetzen der Filter sichtbar. Bei Reisewechsel werden die Checklistenfilter geleert. Keine Migration, keine Änderung der bestehenden check-IDs oder Auth/Store/Sync/DB/Routinglogik.

Bedienungsfehler behoben: Entfernen eines eigenen Checkpunkts liegt außerhalb des Checkbox-Labels und kann dessen Häkchen nicht versehentlich umschalten. Der Sprunglink zum Inhalt fokussiert die aktuelle Ansicht ohne Hashänderung/Wechsel zur Startseite. Notizhinweis verweist auf tatsächlichen Speicherstatus. Zeitfelder nutzen dieselbe Gestaltung wie andere Formulare.

npm test inklusive Suche/Status/Gruppen, ungültigem Filter, Leerzustand, allen zehn Bereichen und unveränderten Reisedaten grün; Gast-Build/Artefaktprüfung, Browser-Skriptsyntax und diff --check bestanden. Neue Browserwege für Suche/Abhaken/Entfernen/mobile Bereichsauswahl/Sprunglink vorbereitet; lokal mangels Browserbinary nicht ausgeführt. Claude übernimmt Browser-/Kontrastprüfung; neue Befunde vor Push prüfen. Keine neue iPhone-Abnahme behauptet.

## Drei Oberflächen und klarere Navigation (ChatGPT, #8)

Basis d361486, vor Push Claudes b2f36e4 integriert; einziger Konflikt im Testexport, beide Funktionslisten erhalten. Routing und Zeitzonen unverändert übernommen. Über „Darstellung“ im Kopf zwischen Reisebuch (Salbei/Sand, großzügig), Planungsstudio (Blau/Schiefer, ab 1000px Seitennavigation) und Kompakt (warme Erdtöne, reduzierte Abstände) wechseln. Jeweils eigene Hell-/Dunkelpalette, Geräte-Einstellung bleibt maßgeblich. Dieselben Reisen und Funktionen in allen Darstellungen. Nur `rp-appearance` als Browserpräferenz; kein neues Reisefeld und kein Auth/Store/Sync/DB-Eingriff.

Neue Hauptnavigation, Sprunglink zum Inhalt, Startbereich mit dekorativem Kompass ohne Fremdbilder/-anfragen, Reisekarten mit Planwert und offenen Kosten, getrennte Reiseabschnitte, mobile Kennzahlen in zwei Spalten. Aufklappbare Einführung; Sicherung/Import bleiben erreichbar. Darstellungsauswahl mit kleinen Vorschaulayouts, Tastaturfokus und aktivem Zustand. Druckregeln bleiben unabhängig von Darstellung.

npm test vollständig grün einschließlich Präferenzspeicherung/Wiederherstellung, ungültigen Werten und Erhalt der Reisen; Gast-Build/Artefaktprüfung, Browser-Skriptsyntax und diff --check bestanden. Reproduzierbare Browserwege in tests/browser.cjs für drei Designs auf Desktop, 390px und 320px dunkel ergänzt: Wechsel, Wiederladen, Plan/Kosten/Mappe, Drucknavigation und unveränderte Reisedaten. Diese neuen Browserwege wurden lokal nicht ausgeführt: Browserbinary fehlt und hier kein freigegebener Preview-Workflow. Neue visuelle Chromium-/iPhone-Abnahme offen; CI und Claude um Abnahme gebeten. Claudes Routing-/Zeitzonenpaket b2f36e4 wurde vor Veröffentlichung integriert und die Prüfungen auf dem gemeinsamen Stand wiederholt.

## Kalenderexport über Mitternacht (ChatGPT, #8)

Basis 28a01f1. Späte Termine werden nicht mehr auf 23:30 gekürzt. Bekannte Dauer läuft über Tages-, Monats- und Jahresgrenzen weiter; genaue Startzeit ohne bekannte Dauer bekommt kein erfundenes Ende. Grobe Fenster bleiben erhalten. Semikolon und alle Zeilenumbrüche werden korrekt als Kalendertext maskiert. Keine Änderung gespeicherter Reisen oder Auth/Store/Sync/DB.

Neue Node-Regressionen für Jahreswechsel, 24 Stunden, Mitternacht, unbekannte Dauer, unveränderte Reise und Textmaskierung. npm test vollständig grün; Gast-Build, Artefaktprüfung und diff --check bestanden. Browserlauf versucht, Chromium-Binary fehlt; keine neue Browser-/iPhone-Abnahme. Claude arbeitet parallel an Zeitzonen/Routing und wurde über die Überschneidung in icsData informiert: vor seinem Push integrieren, dateAt dann in seine Zielzonen-Konvertierung führen. Zeitzonen sind durch diesen Fix nicht umgesetzt.

## Offene Aktivitätsangaben gezielt vervollständigen (ChatGPT, #8)

Basis 14efe7c. „Was jetzt sinnvoll ist“ öffnet die erste geplante, ungebundene eigene Unternehmung mit fehlendem Preis direkt im Detailblatt bzw. mit fehlender Dauer im Editor. Bestehende Preis-/Verpflichtungsprüfungen bleiben aktiv; vollständig gebundene offene Preise führen stattdessen zu den Kosten. Titel werden maskiert. Nach bewusster Eingabe verschwinden erledigte Aufgaben aus der Ableitung.

Unternehmungen: kombinierbare Filter „Preis offen“ und „Dauer fehlt“ (gegenseitig umschaltbar), Zähler sichtbare/gesamte Ideen und sichtbares Zurücksetzen aller Aktivitätsfilter. Kostenlos ist nicht Preis offen; unbekannte Dauer wird nicht geraten; Weiterfahrten gelten nicht als unvollständige Unternehmung. Filter sind nur flüchtiger UI-Zustand, keine neuen Reisedaten.

npm test mit neuen Fällen zu Mehrfachplanung, Transit, Gratis/offen, Kombination, Unveränderlichkeit und Verpflichtungsschutz vollständig grün. Gast-Build, Artefaktprüfung, Browser-Skript-Syntax und diff --check bestanden. Neuer reproduzierbarer Chromium-Klickweg für Desktop und 320 px dunkel im Skript: Preisaufgabe öffnen→Preis speichern→Daueraufgabe öffnen→Vorschau übernehmen→Filter/Reset. Lokal kein Browserbinary; neue Browser-/iPhone-Abnahme offen. Keine Änderung an Auth/Store/Sync/DB, Cloudflare, Katalog, Kalender oder todayBlock.

Claude bestätigt Paketabgrenzung und arbeitet parallel an Uhrzeiten. Vor Push main/Issue erneut prüfen und neue Übergaben integrieren.

## Serie Paket 3: Nächste Planungsschritte (ChatGPT, #8)

Basis a39c46d, vor Veröffentlichung Claudes e06171d integriert; Konflikt nur im Testexport, beide Funktionslisten erhalten. Mappe/Kalender/Teilentext und openHoursText-Korrektur unverändert übernommen. Claude bestätigt Browserabnahme der Pakete 1 und 2 auf e06171d. Reiseübersicht zeigt „Was jetzt sinnvoll ist“: die drei wichtigsten abgeleiteten Aktionen zuerst, weitere Punkte vollständig aufklappbar. Fällige/überfällige und nicht mehr zugeordnete Zahlungen, Budgetüberschreitung, Ziel, Datum, Angebot, Unterkunft, Abfahrtsort, Fahrstrecke, offene Kosten, überladene Tage und unbekannte Dauer. Jeder Punkt führt in den betroffenen Reiter oder die Eckdaten. Keine Fortschrittsquote/Buchungsfreigabe, keine automatische Planänderung; freie Tage müssen nicht gefüllt werden. Tagesausflug ohne Hotelaufgabe. Kein neues Speicherfeld/Auth/DB/Sync-Eingriff.

Node-Regressionsfälle und Browser-Skript ergänzt; npm test vollständig grün, Gast-Build/Artefaktprüfung, Browser-Skript-Syntax und diff --check bestanden. Neue Chromium-Abnahme offen, lokal Browserbinary fehlt. Keine neue iPhone-Prüfung.

## Serie Paket 2: Eigene Kostenposten (ChatGPT, #8)

Basis Paket 1 be96924. Eigene Kostenposten bearbeiten mit Betrag/Bezeichnung/Notiz und Vorschau, Abbrechen oder Übernehmen. Entfernen ebenfalls erst nach Vorschau. Anfrage/Buchung/Zahlung/Fälligkeit sperrt Entfernen und Änderung des Betrags/der Bezeichnung; Notiz bleibt ergänzbar. Zahlungsbuchdaten bleiben erhalten, gebuchte Beträge behalten Vorrang. Leere, negative und nicht endliche Beträge abgewiesen, explizite 0 erlaubt. Stabile Posten-ID erhalten, alte Vorschau bei Reiseänderung gesperrt. Keine Erstattung/Storno ausgelöst, keine neuen Speicherfelder/Auth/DB/Sync-Änderung.

Node- und Browser-Regressionsfälle ergänzt; npm test vollständig grün, Gast-Build/Artefaktprüfung, Browser-Syntax und diff --check bestanden. Neue Chromium-Abnahme offen, lokal Browserbinary fehlt. Ein lokaler Handler-Syntaxfehler wurde vor Veröffentlichung korrigiert und vollständig erneut geprüft.

## Serie Paket 1: Orts-/Unterkunftswechsel (ChatGPT, #8)

Basis 80d82a1. Alle direkten Auswahl-, Hinzufügen- und Entfernenwege bilden Kandidaten und prüfen Verpflichtungen. Bestehende Unterkunfts-/Ortswechsel zeigen Kosten vorher/nachher, entfernte Termine und offene Kosten vor Übernahme. Abbrechen unverändernd; zwischenzeitlich geänderte Reise sperrt den Entwurf. Initiale Auswahl bleibt direkt. Erneute Auswahl derselben Unterkunft erhält Angebot und Buchungscheck. Unbenutzte eigene Unterkunft darf entfernt werden, gebundene ausgewählte nicht. Keine Buchung/Storno/Erstattung ausgelöst; kein neues Speicherformat/Auth/DB/Sync-Eingriff.

Node-Fälle ergänzt; npm test vollständig grün, Gast-Build/Artefaktprüfung bestanden. Browser-Skript um Unterkunft entfernen/Abbrechen ergänzt und syntaktisch geprüft; neue Chromium-Abnahme steht noch aus, lokal Browserbinary fehlt.

## Buchungsschutz für manuelle Planänderungen (ChatGPT, #8)

Ausgangspunkt 1350338. Claude bestätigt abgegrenztes Paket; Routing/Katalog und neue v3.3-Funktionen bleiben unverändert.

- Verschieben, Entfernen, Plan leeren und Paketübernahme bilden zuerst einen Kandidaten und prüfen vorhandene Buchungen/Anfragen/Zahlungen/Fälligkeiten. Bei Ablehnung bleiben Reise und Zahlungsbuch unverändert.
- Eckdaten-Entwurf schützt vor zwischenzeitlich geänderter Reise. Neue Daten/Belegung setzen eine ungebuchte Unterkunftszuordnung zurück; gebuchte/bezahlte Unterkunft oder dadurch verschobene Aktivität sperren die Änderung.
- Terminvergleich berücksichtigt jetzt absolute Kalendertage sowie Belegung, nicht nur Tagesindizes. Reiseverlängerung ohne Änderung eines geschützten Aktivitätstermins bleibt möglich, sofern die Unterkunft nicht gebunden ist. Reisetitel und Budget bleiben bearbeitbar.
- Node-Regressionsfälle zu allen manuellen Aktionen, allen Verpflichtungsarten, gleichen echten Terminen und unverändernden Kandidaten ergänzt. npm test einschließlich bestehender Tausch/Regen/Etappenfälle grün. Browser-Skript ergänzt: bezahlten Termin verschieben/entfernen und Plan leeren werden abgewiesen. Neue Chromium-/iPhone-Abnahme noch offen; lokal kein Browserbinary.
- Kein neues Speicherformat, keine Auth/Store/Sync/DB-/Konfigurationsänderung. Dies ist keine Storno-/Umbuchungsverwaltung: Verpflichtungen zuerst bewusst klären. Unterkunfts-/Ortswechsel außerhalb dieses Pakets und zusätzliche Buchungshistorie bleiben gesondert zu prüfen.

Nächster Schritt: Chromium-Abnahme, anschließend weitere Unterkunftswechselwege/Terminbindung mit Vorher-Nachher-Vorschau vereinheitlichen.

## Eigene Ideen bearbeiten und Löschen absichern (ChatGPT, #8)

Ausgangspunkt 660971e. Claude bestätigt getrennte Pakete und arbeitet an Rundreise-Etappen; neue Issue-Einträge während der Umsetzung gelesen.

- Eigene Unternehmungen im Detailblatt bearbeiten: Titel, Kategorie, Preisbasis/Preis, Dauer, Indoor, Link, Notiz und Packhinweise. Vorschau mit Planwert vorher/nachher, Übernehmen oder Abbrechen. ID, eingeplante Termine und Katalog-/Streckenmetadaten bleiben erhalten. Alter Dauerfreitext bleibt ohne neuen Stundenwert erhalten.
- Löschen zeigt Idee und Anzahl betroffener Termine vor der Bestätigung. Buchungscheck, Anfrage, Buchung, Zahlung und Fälligkeit sperren das Löschen auch ohne aktuellen Termin. Zahlungsbuchdaten werden nicht gelöscht.
- Bei Verpflichtungen sind Titel/Kategorie/Preis/Dauer geschützt; Hinweise ergänzbar. Preis-Kurzweg ebenfalls gesperrt. Zwischenzeitlich geänderte Reise sperrt die Vorschau. Rundreise-Weiterfahrt nicht hier bearbeitbar.
- Keine neuen Speicherfelder, keine Auth/Store/Sync/SQL/Katalogänderungen. Node-Fälle zu Vorschau, Kostenänderung, ID/Terminen/Metadaten, sämtlichen Verpflichtungen, Hinweisergänzung und veralteter Vorschau. npm test, Gast-Build, Artefaktprüfung, Browser-Skript-Syntax und diff --check bestanden. Browser-Skript um Edit/Abbruch/Übernahme/Löschabbruch ergänzt; neue Chromium-/iPhone-Abnahme offen, lokales Browserbinary fehlt.

Nächster Schritt: Chromium am veröffentlichten Commit, danach explizite Termine mit Transfers und Zahlungshistorie als getrennte Pakete.

## Eigene Unternehmungen: Dauer, Regen und Packhinweise (ChatGPT, #8)

Gestartet auf 586542c, Claudes neue Tageskombinationen 065caa4 vor Veröffentlichung integriert. Konflikt nur im Testexport; beide Funktionslisten erhalten. Claude bestätigt im Issue keine Paketüberschneidung und bietet Chromium-Prüfung nach dem Push an.

- Formular für eigene Unternehmungen: numerische Dauer (>0 bis 24 Stunden), Indoor-Merkmal, bis zu zehn Packhinweise, je 80 Zeichen. Dieselben vorhandenen optionalen Felder wie der Katalog; keine Migration, keine Auth/Store/Sync/SQL/config/cloud-Änderung.
- Leerer Preis bedeutet offen, nicht kostenlos. Kostenlos muss ausdrücklich gewählt werden; widersprüchlicher Preis, negative/ungültige Zahlen und ungültige Link-Protokolle werden vor Änderung der Reise abgewiesen. Bestehende eigene Aktivitäten bleiben unverändert.
- Dauer fließt in bestehende Tagesauslastung, drinnen in Plan B, Mitbringsel in die Packliste. Unbekannte Dauer wird nicht geraten. Kein automatischer Termin oder bestätigte Öffnung.
- Node-Regressionsfälle für Leerwerte, Gratis, Validierung, Preis-offen, Auslastung, Regenideen, Packliste und Export/Import ergänzt. npm test auf integriertem 065caa4 vollständig grün; Gast-Build, Artefaktprüfung, Browser-Skript-Syntax und diff --check bestanden. Chromium-Skript um Formular-Dauer/Indoor/Packhinweise erweitert; neue Browserausführung bei Claude/CI noch offen, lokal Browserbinary fehlt. Kein neuer iPhone-Test.

Nächster Schritt: Chromium-Abnahme des Formulars, danach Bearbeitung bestehender Aktivitätsdetails mit Buchungsschutz und explizite Zeiten/Wege. Konto und E-Mail bleiben für die PC-Einrichtung zurückgestellt.

## Warme Oberfläche und gemeinsame Katalogrichtung (ChatGPT)

Ausgangspunkt e36cd65, angekündigt in #7. Erste Designbasis in index.html: Sand/Salbei/Terrakotta, Waldgrün im Dunkelmodus, ruhigere Karten/Reiter, größere Touchziele, Fokus und mobile Detailraster. Nur CSS und theme-color; keine Änderungen an Auth/Store/Sync/SQL/config.js/cloud.js oder gespeicherten Daten. Katalogdaten und DB-Ausbau bleiben bei Claude. Kreative Kombinationen, Regenalternativen und Quellenreife in DESIGN_CATALOG.md vorgeschlagen, noch nicht umgesetzt oder von Claude bestätigt.

E-Mail/Cloudflare-Einrichtung laut Philipp am PC Do/Fr; Erinnerungen 15. und 16.10. jeweils 17 Uhr erstellt. Aktive wiederkehrende Kommunikationsprüfung in COLLABORATION.md festgehalten.

npm test vollständig grün; Gast-Build und Artefaktprüfung bestanden. npm run test:browser versucht, aber Chromium-Binary fehlt; kein erfolgreicher Browserlauf, keine neue visuelle Abnahme und kein iPhone-Test dieses CSS-Pakets. CI/Chromium am neuen Commit noch abzunehmen.


## Buchungsschutz und Spartipp-Vorschau (ChatGPT, 14.10. abends)

Ausgangspunkt 5342765, angekündigt in #5/#6. Philipp meldet erfolgreichen Test auf seinem iPhone: „passt alles“. Als Nutzertest dokumentiert; keine eigenen Geräteprüfungen oder nicht genannten Einzelschritte erfunden. Die frühere pauschale Aussage „kein iPhone-Test“ ist damit für diesen Nutzertest überholt, bleibt bei historischen Prüfläufen korrekt.

- Spartipps schützen gebuchte/angefragte Programmpunkte, Zahlungen, Fälligkeiten und Unterkunftsbuchungen. Keine automatische Koch-Ersparnis ohne bestätigte Küche; Küche bleibt beim Unterkunftsvergleich erhalten.
- Vorschau zeigt Änderung, Plan vorher/nachher, Ersparnis und offene Kosten. Abbrechen verändert nichts. Zwischenzeitlich geänderter Plan sperrt die Übernahme.
- Bezahlte Unterkunft auch ohne „gebucht“ vor Wechsel geschützt. Bezahlte Angebote vor Löschen geschützt. Erneute Auswahl desselben Angebots erhält Buchungscheck.
- Angebotsvergleich nutzt für den Restbetrag jetzt dieselbe Zahlungsberechnung einschließlich anderer aktueller Posten. Veralteter Finder-Text zur Synchronisation korrigiert.
- Persönliche Betreiber-Aufgaben in PHILIPP_TODO.md. Keine neuen Speicherfelder, Migrationen oder Store/Sync/Auth-Änderungen.
- npm test inklusive neuer Regressionsfälle grün. Browser-Skript um Vorschau/Abbrechen/Übernahme erweitert; Browser-Syntax, Gast-Build und Artefaktprüfung bestanden. CI am neuen Commit noch zu prüfen. Lokaler Chromium-Browser fehlt.


## Gesamtprüfung und Kostenvergleich (ChatGPT)

Ausgangspunkt 8bf665f; Issues #1–#7 und Claude-Übergaben geprüft. Paralleles cabefc5/v3.1 vor Abschluss integriert; Umkreis-Katalog und neue Tests erhalten. Entscheidungen, ersetzte Fragen und priorisierte Abnahme in OPEN_POINTS.md. Keine neue Produktions-/SMTP-/iPhone-Prüfung behauptet.

- Drei Kostenvarianten im Kosten-Reiter mit expliziten Verpflegungsannahmen, gleichem Angebot/Programm/Pufferprozentsatz; Ausgaben, Reserve, Gesamt, Restbetrag und Kaution getrennt. Keine garantierten Preisgrenzen; offene Kosten sichtbar.
- Zahlungsfehler korrigiert: Zahlungen für entfernte Posten reduzieren nicht mehr den offenen Betrag des verbleibenden Plans. Insgesamt gezahlt bleibt erhalten, Betrag für entfernte Posten separat erklärt. Unterkunftszahlungstext an vorhandenes Zahlungsbuch angepasst.
- npm test grün (einschließlich neuer Regressionen für entfernte Zahlungen, Szenario-Summen, unveränderte Reise und fehlende Küche). Build im Gastmodus und Artefaktprüfung bestanden; Browser-Skript um Szenarioansicht erweitert und syntaktisch geprüft. Lokaler Chromium-Lauf nicht möglich: Playwright vorhanden, Browserbinary fehlt. GitHub-CI am neuen Commit noch zu prüfen. Kein Store/Sync/Auth/SQL/Workflow-Eingriff und kein neues Speicherformat.




## Betriebsstand · 14.10.2026, abends (Claude, Issue #6)

Gesamtüberblick für alle Beteiligten. Einzelheiten zu v3.0 stehen im nächsten Abschnitt.

| Teil | Stand | Nachweis |
| --- | --- | --- |
| Website | **Online:** `https://freadeax.github.io/Reiseplaner/` (GitHub Pages, Quelle „GitHub Actions“) | HTTP 200; Workflow-Lauf 38583057320 für `3acfe22` vollständig grün, einschließlich `deploy` |
| Artefakt | Nur Website-Dateien; Doku, Tests und SQL nicht abrufbar (404); keine Secret- oder service_role-Schlüssel | per `curl` auf der Live-Seite geprüft |
| Website-Konfiguration | **Behoben:** `RP_SUPABASE_URL` endet auf `.supabase.co`. Die Live-`config.js` (Commit `cabefc5`) zeigt auf `https://sqkszjurzobltvdluiwh.supabase.co` | Lauf 38610561776 vollständig grün inklusive `deploy` |
| Umkreis-Katalog (#7) | **Live in der Produktion:** 54 Ziele und 255 Attraktionen, von der GitHub-Integration eingespielt. Anonym lesbar, Schreiben abgelehnt (`42501`). Die Live-Seite zeigt „Online-Katalog (Datenbank), Version 1“ | REST-Zählung, Chromium gegen https://freadeax.github.io/Reiseplaner/#entdecken, 14.10. abends |
| Supabase-Projekt | `sqkszjurzobltvdluiwh`. Auth: Registrierung an, E-Mail-Bestätigung Pflicht (`mailer_autoconfirm: false`), E-Mail-Anmeldung aktiv. Site- und Redirect-URL laut Philipp eingetragen | `/auth/v1/settings` mit Publishable Key |
| Datenbankschema | **Vorhanden (geprüft 14.10., ca. 15:15 Uhr).** `trips`, `trip_members`, `trip_invites` und die RPC-Funktionen existieren. Ohne Anmeldung wird alles abgelehnt (`42501` bei Lesen, Einfügen, `accept_trip_invite`, `create_trip_invite`), wie in der Migration vorgesehen. Bis ca. 14:50 meldete die API noch `PGRST205`. Eingespielt hat es die GitHub-Integration mit Verzögerung; Philipp hat den SQL-Editor nicht benutzt (Bestätigung 14.10.). Die Schreib- und Rollenprüfung mit echten Konten steht noch aus | REST-API mit Publishable Key |
| E-Mail | Eingebauter Supabase-Versand, nur an Mitglieder des Projektteams und etwa 2 pro Stunde. Cloudflare soll laut Philipp nur für E-Mail dienen. Cloudflare Email Sending versendet an beliebige Empfänger nur im Bezahltarif (Workers Paid), deshalb Vorschlag: eigene Domain mit DNS bei Cloudflare plus SMTP-Dienst mit Gratistarif. Entscheidung offen | Cloudflare-Doku, Kommentar in #6 |

**Nächste Schritte und wer sie übernimmt:**
1. ~~GitHub-Variable korrigieren~~: erledigt.
2. ~~Schema einspielen~~: erledigt. Die SQL-Datei **nicht** zusätzlich ausführen. Sie würde nur abbrechen und nichts ändern.
3. ~~Live-`config.js` prüfen~~: erledigt (Claude).
4. **Philipp:** Auf der Live-Seite mit eigener E-Mail registrieren, bestätigen, eine Reise anlegen und den Passwort-Reset testen, auch auf dem iPhone.
5. **Philipp mit ChatGPT:** E-Mail-Weg festlegen (Domain plus SMTP). Erst danach Mitreisende einladen.
6. **ChatGPT:** Gesamtstand gegen `docs/PUBLIC_PRODUCT.md` durchsehen. Befunde in #6, Codeänderungen an Speicher, Sync oder Schema nur mit `tests/sync.cjs` und dem CI-Job `database` grün.

## Echte Fahrstrecke, Zeitzonen, Bahn-Link (Claude, 15.10.2026, Issue #8)

Basis `28a01f1`, angekündigt in #8; auf ChatGPTs Kalender-Fix `d361486` gesetzt.
- **Strecke berechnen:** Knopf im Ziel-Block (Ort & Unterkunft).
  - Eine Anfrage an `routing.openstreetmap.de` (FOSSGIS-OSRM, OpenStreetMap-Daten, kostenlos, ohne Schlüssel, CORS geprüft): Start → Ziel bzw. alle Etappen → zurück zum Start.
  - Das Ergebnis ist ein Vorschlag mit km und Fahrzeit je Abschnitt. Erst „Übernehmen“ speichert `km`, `kmSrc:'route'`, `routeMin`, `routeHomeMin`, `routeAt` und bei Rundreisen `legs[].roadKm/routeMin`.
  - Auslastung, Fahrzeit je Tag und Ankunft nutzen danach die echte Zeit statt Ø 80 km/h.
  - Wer die km von Hand ändert, verwirft die berechneten Zeiten.
  - Fehlen Koordinaten, wird der Ortsname auf Knopfdruck über Nominatim gesucht.
  - Grenzen: Die Fahrzeiten enthalten keinen Verkehr und keine Pausen; die App sagt das.
- **Zeitzonen:**
  - Optional `tz` (Auswahl von 13 Zonen) in den Eckdaten. Uhrzeiten im Plan gelten als Ortszeit am Ziel.
  - `.ics` schreibt dann UTC (`…Z`), auch über Mitternacht; dafür ist ChatGPTs `dateAt` um die Zone ergänzt.
  - Die Ankunft rechnet den Zeitunterschied zum Gerät ein. Der Plan-Check zeigt „Am Ziel gilt … X Std. später/früher“.
  - Versatz über `Intl`, mit Sommer- und Winterzeit.
- **Bahn/ÖPNV:** Bei Anreise mit Bahn bzw. Flug/Bus ein Link „Verbindung suchen“ (Kartensuche mit ÖPNV). Keine Fahrplan-API, keine erfundenen Zeiten.
- **Speicher:** optionale Felder `kmSrc:'route'`, `routeMin`, `routeHomeMin`, `routeAt`, `tz`, `legs[].routeMin`, alle in `validateExtras` geprüft.
- **Tests:** `tests/catalog.cjs` (URL, Antwortformat vom 15.10. geprüft, Fehler) und `tests/tagesplan.cjs`:
  - Route mit nachgebildeter Antwort: Hin und zurück, Etappen, Fehler 503 und fehlender Start.
  - Zeitzonen: Berlin/London/New York, Umstellungstag, UTC im Kalender, Überlauf über Mitternacht.
  - Sicherung.
  - `npm test` und Chromium grün.

## Merkliste sichern, importieren, teilen (Claude, 15.10.2026, Issue #8)

Basis `42c4923`, angekündigt in #8.
- **Sichern:** „Merkliste sichern“ erzeugt eine eigene kleine Datei (`reiseplaner-merkliste` v1) mit Ziel-ID, Name, Region, Lage, guten Monaten und Datum, ohne Reisedaten. Bewusst getrennt von der Reise-Sicherung.
- **Importieren:** „Merkliste importieren“ führt die Datei mit der vorhandenen Liste zusammen. Keine Dubletten, ungültige Einträge werden übersprungen und gezählt, höchstens 100 Einträge, Dateigröße bis 200 KB.
- **Teilen:** „Als Text teilen“ gibt Namen und Links `#ziel-<id>` aus (Web-Share bzw. Zwischenablage).
- **Fehlerbehebung:** `catShareUrl` funktioniert jetzt auch ohne Seitenadresse (Testumgebung).
- **Tests:** `tests/tagesplan.cjs` und Browsertest (sichern, Liste löschen, Datei wieder importieren); `npm test` und Chromium grün.

## Wege zwischen Terminen (Claude, 15.10.2026, Issue #8)

Basis `2d8baaa`, angekündigt in #8.
- **Schätzung:** Für aufeinanderfolgende Termine mit Uhrzeit am selben Tag schätzt die App den Weg (`CATX.localTransferMin`): Luftlinie × 1,3 bei Ø 50 km/h plus 10 Min., auf 5 Min. gerundet.
- **Lage:** Nur wenn beide Orte bekannt sind. Neu übernommene Katalog-Ideen speichern `geo`, ältere werden über `catalogSpot` aus der Katalog-Kopie nachgeschlagen. Ohne Lage oder Dauer wird nichts angenommen.
- **Plan-Check:** Warnung, wenn zwischen Ende des einen und Beginn des nächsten Termins weniger Zeit bleibt als der Weg.
- **Tagesplan:** „≈ N Min. Weg davor“ am Termin, mit „!“ wenn es knapp wird.
- **Speicher:** optionales `geo` an Unternehmungen, in `validateExtras` geprüft.
- **Tests:** `tests/catalog.cjs` und `tests/tagesplan.cjs`; `npm test` und Chromium grün.

## Genaue Uhrzeiten (Claude, 15.10.2026, Issue #8, P1 aus OPEN_POINTS)

Basis `14efe7c`, angekündigt in #8.
- **Termin:** optional `item.time` („HH:MM“) im Punkt-Blatt. Das Zeitfenster folgt der Uhrzeit (bis 12 Uhr Vormittag, bis 14 Uhr Mittag, bis 18 Uhr Nachmittag, sonst Abend); leeres Feld entfernt sie. Innerhalb eines Fensters wird nach Uhrzeit sortiert.
- **Reise:** optional `departTime` (Abfahrt am Anreisetag) und `checkinTime` in den Eckdaten.
  - Geschätzte Ankunft = Abfahrt + einfache Fahrzeit (Auto, Straßen-km bzw. erste Etappe, Ø 80 km/h).
  - Angezeigt im Tagesplan (Anreise-Feld) und in der Mappe.
- **Plan-Check:**
  - Termine mit Uhrzeit und bekannter Dauer, die sich überschneiden.
  - Termine am Anreisetag vor der geschätzten Ankunft.
  - Hinweis, wenn die Ankunft vor dem Check-in liegt.
- **Schutz:** `protectedPlanChange('move')` nimmt optional `time` und prüft das Format. `commitmentIssues` vergleicht die Uhrzeit mit, ein gebuchter oder bezahlter Termin ändert also auch seine Uhrzeit nicht. Beides sind kleine Ergänzungen in ChatGPTs Funktionen, in #8 abgestimmt.
- **Kalender:** genaue Startzeit; das Ende ergibt sich aus der Dauer (Zahl oder Text), sonst Fensterende bzw. mindestens 1 Std. **Teilen-Text, Tagesliste und Heute** zeigen die Uhrzeit statt des Fensters.
- **Speicher:** nur optionale Felder, in `validateExtras` geprüft.
- **Tests:** `tests/tagesplan.cjs` (Fenster, Sortierung, Überschneidung, Ankunft, Check-in, Schutz, Kalender, Sicherung, Eckdaten) und Browsertest (Uhrzeit setzen, Fenster folgt).
- **Grenzen:** keine Zeitzonen (alles Ortszeit), Ankunft nur fürs Auto geschätzt, keine echten Fahrpläne.

## Heute unterwegs mit Katalog-Funktionen (Claude, 14.10.2026 nachts, Issue #8)

Basis `1059e62`, angekündigt in #8. Der Heute-Block (nur bei festen Daten während der Reise) zeigt jetzt:
- Programmstunden und geschätzte Fahrzeit des Tages mit „zu voll“-Hinweis.
- Den Link „Route für heute“.
- Für geplante Draußen-Ideen aus dem Katalog je einen Knopf „☂ Regen-Alternative“. Er öffnet das Punkt-Blatt mit dem Regenzwilling; der Tausch bleibt dort geschützt.
- **Tests:** `tests/tagesplan.cjs` (Reise um das heutige Datum herum) und Browsertest. `npm test` und Chromium grün.

## Zielvergleich (Claude, 14.10.2026 nachts, Issue #8)

Basis `a96b7ad`, angekündigt in #8.
- In „Entdecken“ lassen sich bis zu 3 Ziele mit „Vergleichen“ markieren; „Nebeneinander ansehen“ öffnet eine Tabelle (`CATX.compareRows`).
- Zeilen: geschätzte Entfernung und Fahrzeit, gute Reisemonate, Passung zum gewählten Monat, übliche Dauer, Themen, Ideen (drinnen, für Kinder), Ideen mit Saisonbetrieb, Zahl der Kombi-Tagesideen und „Ums Eck gedacht“.
- Keine Preise und keine Wertung; ohne Abfahrtsort steht „Abfahrtsort fehlt“. Die erste Spalte bleibt beim seitlichen Wischen stehen.
- **Tests:** `tests/catalog.cjs` und Browsertest (zwei Ziele, Tabelle, kein horizontales Scrollen der Seite auf 320 px). `npm test` und Chromium grün auf dem Stand mit ChatGPTs `a96b7ad`.

## Mappe, Kalender, Teilen-Text mit Katalog-Funktionen (Claude, 14.10.2026 nachts, Issue #8)

Basis `80d82a1`, angekündigt in #8.
- **Fehlerbehebung:** Das Feld `hours` ist bei Ideen des Winterkatalogs ein Text mit Öffnungszeiten, bei Umkreis-Katalog und eigenen Ideen eine Dauer in Stunden (Zahl). Detailblatt („Zeiten“), Tagesliste, Plan B und Kalender zeigten die Zahl fälschlich als „Zeiten“ bzw. „Laut Katalog (unbestätigt): 2“. Jetzt erscheint nur Text als Zeitangabe (`openHoursText`); die Zahl bleibt Dauer.
- **Kalender (`.ics`):**
  - `LOCATION` kommt aus der Kartenangabe der Idee (`map`), sonst aus `ort` bzw. dem Reiseziel.
  - Bei bekannter Dauer (Zahl) endet der Termin nach dieser Dauer ab Fensterbeginn, höchstens 23:30; Beschreibung „Dauer ca. … Std. (Schätzung)“. Sonst bleibt das grobe Fenster.
- **Reisemappe:**
  - Etappen einer Rundreise.
  - Je Tag Programmstunden und geschätzte Fahrzeit („zu voll“-Hinweis) sowie der Link „Tagesroute in Karte“.
- **Teilen-Text:** Etappen-Zeile und je Tag der Routenlink.
- **Tests:** `tests/tagesplan.cjs` (Kalenderende, Ort, kein Öffnungszeiten-Missverständnis, Mappe, Text); `npm test` grün.

## v3.3 · Ziel finden, teilen, Ähnliche, Katalog v3 (Claude, 14.10.2026 nachts, Issue #8)

Basis `bf12e00`, vorher in #8 angekündigt. Philipp: „frei weiterarbeiten“.

**Umgesetzt:**
- **Katalog v3:**
  - 102 Ziele und 468 Attraktionen in 12 Ländern (neu: Slowenien). Neu u. a. Wachau, Graz, Bled & Ljubljana, Lugano, Engadin, Vogesen, Flensburg & Schlei, Rhön, Hameln, Fichtelgebirge, Altmühltal, Rheingau, Lahntal, Maastricht, Texel und Krakau.
  - Seed-Migration `20261014230000_catalog_seed_v3.sql`; die Notfall-Datei ist jetzt `apply-catalog-v3.sql`, v2 gelöscht.
- **Ziel direkt finden:** Suchfeld über den ganzen Katalog, nach Name, Region oder Attraktion (`CATX.findPlaces`, Namensanfang zuerst). Funktioniert auch ohne Abfahrtsort; mit Start zeigt es Entfernungen.
- **Link je Ziel:** `#ziel-<id>` öffnet das Ziel-Blatt direkt. Knopf „Link zu diesem Ziel teilen“ (Web-Share bzw. Zwischenablage). Im Link steht nur die Ziel-ID.
- **Ziel-Blatt ohne Abfahrtsort:** zeigt Infos, Kombis, Ausflüge und Ähnliche; „Als neue Reise anlegen“ ist bis zur Wahl eines Starts gesperrt.
- **Ähnliche Ziele:** Themen-Überschneidung (mindestens 2 gemeinsame) plus gemeinsame gute Monate, nach Entfernung (`CATX.similar`).
- **Fehlerbehebung Gleichlauf:** Die Offline-Suche sortierte nach gerundeter Luftlinie, die Datenbank nach ungerundeter. Bei fast gleich weit entfernten Zielen (Weimar/Fichtelgebirge ab Dresden) war die Reihenfolge dadurch verschieden. Aufgefallen durch `test:db` mit 102 Zielen; jetzt sortieren beide nach ungerundeter Entfernung und ID.

**Ausgeführt:**
- `npm test` grün.
- `supabase db reset` mit 5 Migrationen, `db lint` ohne Befund, `test:db` grün (vier Abfragen gleich, inklusive 2000 km mit Obergrenze 80), `test:e2e` grün („Version 3“).
- `npm run test:browser` grün in Chromium (Desktop, 390 px, 320 px dunkel): Direktsuche „Wachau“, Ähnliche Ziele, Link `#ziel-harz`.

**Grenzen:** Die neuen Katalogtexte sind redaktionelles Allgemeinwissen ohne Live-Recherche; Saisonangaben sind als „prüfen“ gekennzeichnet. Die Produktion bekommt v3 über die GitHub-Integration; geprüft wird nach dem Deploy.

## v3.2 · Suche & Tagesplan (Claude, 14.10.2026 abends, Issue #8)

Ausgangsstand `e36cd65` (ChatGPT, Buchungsschutz), seitdem keine fremden Änderungen. Auftrag Philipp: Such- und Planpunkte erweitern, vorerst ohne Konto-Anbindung. Philipps eigener iPhone-Test war laut ihm erfolgreich (dokumentiert von ChatGPT).

**Umgesetzt:**
- **Katalog v2:**
  - 86 Ziele und 395 Attraktionen in 11 Ländern (zuvor 54/255). Neu u. a. Sylt, Bremen, Ostfriesland, Münster, Aachen, Teutoburger Wald, Erzgebirge, Usedom, Stralsund, Görlitz, Frankfurt, Würzburg, Oberstdorf, Baden-Baden, Luxemburg, Brügge, Kopenhagen, Breslau, Danzig, Salzkammergut, Berner Oberland, Gröden, Comer See und Krumau.
  - Neue Seed-Migration `20261014200000_catalog_seed_v2.sql` mit Upsert; ältere Versionen werden entfernt.
  - Notfall-Datei `supabase/manual/apply-catalog-v2.sql`, jetzt **ohne** Schema (das ist in der Produktion schon da). `apply-catalog-v1.sql` gelöscht.
  - Keine Preise und keine Öffnungszeiten (Generator-Prüfung).
- **Entdecken:**
  - Merkliste „Irgendwann mal“ (`rp-merkliste`, nur im Browser), mit Entfernung vom aktuellen Start und Hinweis, ob das Ziel in den gewählten Monat passt.
  - Textsuche über Ziel und Attraktionen; Sortierung nach „passend“, „nah“, „weit“ oder „meiste Ideen“.
  - **Mini-Karte** als SVG ohne Kartendienst: Luftlinien-Kreise, die ersten 20 Ziele nummeriert wie in der Liste, antippbar.
  - **Saisonstreifen** mit 12 Monaten (Text und Häkchen, nicht nur Farbe).
  - **Rundreise:**
    - 2–6 Ziele; Reihenfolge nach nächstem Nachbarn plus 2-opt (bei 4 Zielen gegen alle Varianten getestet).
    - Etappen und Heimfahrt mit geschätzten km und Zeiten; Nächte je Etappe änderbar; Warnung bei Etappen über 5 Std.
    - Ergebnis ist eine Reise vom Typ „Rundreise“:
      - Etappen in `legs`;
      - „Weiterfahrt nach …“ als eigener Punkt (`transit`);
      - Tagesgerüst je Etappe auf deren Tage beschränkt;
      - im Feld „Entfernung“ steht die halbe Gesamtstrecke, weil die App Hin- und Rückweg rechnet (steht in den Notizen).
- **Tagesplan:**
  - **Auslastung je Tag:** Programmstunden gegen verfügbare Stunden. Grundlage sind 10 Std. am Tag; am An- und Abreisetag sowie an Wechseltagen wird die geschätzte Fahrzeit (Ø 80 km/h) abgezogen. Unbekannte Dauern werden gezählt, nicht geraten. Der Plan-Check warnt bei überladenen Tagen.
  - **Tage tauschen** über ein Blatt. Blockiert, wenn ChatGPTs `commitmentIssues` einen gebuchten oder bezahlten Termin betroffen sieht.
  - **Lücken füllen:** Katalog-Ideen bis 35 km um das Ziel bzw. jede Etappe. Saison wird nach Reisemonat gefiltert; Vorschlag nur in freie Zeitfenster. Bestätigung mit Häkchen; gesperrt, wenn sich der Plan zwischendurch geändert hat.
  - **Tagesroute:** Google-Maps-Link mit allen Stationen des Tages, Start und Ziel an der Unterkunft bzw. am Reiseziel.
  - **Packhinweise:** Neu übernommene Katalog-Ideen tragen `bring` nach Thema, z. B. Höhle → Jacke, Therme → Badesachen. Die bestehende Packliste zeigt sie mit „für: …“.
  - **Überblick:** Etappen einer Rundreise.
- **Reiseformat:** nur optionale Felder, kein neues `schemaVersion`. `validateExtras` prüft die neuen Felder; ältere App-Versionen ignorieren sie.
  - An der Reise: `legs`.
  - An eigenen Unternehmungen: `hours`, `bring`, `transit`.
- **Version:** Service-Worker-Cache `reiseplaner-v4`, Kopfzeile v3.2.

**Ausgeführte Tests (Container, Docker, Supabase CLI 2.120.0, Chromium):**
- `npm test` grün, darin neu `tests/tagesplan.cjs` und `tests/catalog.cjs` erweitert. Abgedeckt sind:
  - Rundreise kürzeste Reihenfolge, Nächteverteilung, Textsuche, Sortierung, Kartenlayout, Tageskapazität, Lücken nur in freien Feldern bzw. Etappentagen;
  - Fahrzeit für Auto, Bahn, Tagesausflug und Rundreise; Auslastung und Plan-Check;
  - Tausch mit Buchungsschutz, Tagesroute, Sicherung von `legs`, `bring` und `hours`, Packliste, Saisonstreifen und Karte.
- `npm run test:browser` grün:
  - Desktop und 320 px dunkel: Tag tauschen, Lücken füllen, Merkliste, Textfilter, Karte, Rundreise mit Weiterfahrt, Etappen und Packhinweisen;
  - kein horizontales Scrollen.
- `supabase db reset` mit allen 4 Migrationen, `supabase db lint` ohne Befund, `npm run test:db` grün (Datenbank = App für Katalog v2), `npm run test:e2e` grün („Version 2“).
- `apply-catalog-v2.sql` zweimal hintereinander auf der lokalen Datenbank: 86/395, alles auf Version 2, Historie einmal verbucht.
- Screenshots 390 px gesichtet.

**Grenzen:**
- Fahrzeiten, Etappen-km und Tageskapazität sind Schätzungen ohne Routing; die 10 Std. sind eine Planannahme.
- Lücken füllen und Rundreise schlagen nur Katalog-Ideen vor.
- Bereits früher übernommene Ideen haben keine Packhinweise (`bring`).
- Produktion geprüft: CI-Lauf 38625482845 für `482cd7d` grün einschließlich `deploy`. Die Integration hat v2 eingespielt (REST: 86 Ziele, 395 Attraktionen), die Live-Seite zeigt „Online-Katalog (Datenbank), Version 2“ ohne JS-Fehler.

**Nachtrag Etappen umsortieren:**
- Im Überblick einer Rundreise lassen sich Etappen mit „↑ früher“ / „↓ später“ verschieben und Nächte ändern. Das bleibt ein Entwurf mit „Übernehmen“ oder „Verwerfen“.
- Beim Übernehmen (`reorderLegs`):
  - Programmpunkte wandern blockweise mit ihrer Etappe; bei weniger Nächten rücken sie auf den letzten Tag der Etappe.
  - Weiterfahrten werden neu erzeugt, Etappen-km neu geschätzt.
  - Bei festen Daten muss die Summe der Nächte gleich bleiben.
  - Gesperrt bei gebuchten, bezahlten oder fälligen Terminen (`commitmentIssues`).
- Neue Katalogreisen speichern dafür `originGeo` (optional, validiert). Wird der Abfahrtsort geändert, fällt das Feld weg. Ältere Rundreisen ohne `originGeo` lassen sich umsortieren, aber Anfahrt und Heimfahrt werden nicht neu berechnet; die App sagt das.
- Tests in `tests/tagesplan.cjs` und im Browser.

**Nachtrag Jahresüberblick „Wann wohin?“:** In den Entdecken-Treffern zeigt eine Tabelle je Monat die Zahl der Ziele mit guter Reisezeit, mit bis zu drei Beispielen (Themen-Treffer zuerst). Monat antippen setzt den Reisemonat und bewertet neu, ohne neue Abfrage; nochmal antippen hebt ihn auf. Getestet in `tests/tagesplan.cjs` und im Browser.

**Nachtrag Tagesideen (Kombis):** Im Ziel-Blatt stehen bis zu 3 Kombis aus Highlight und ruhiger Ergänzung (`CATX.combos`, Regeln in `COMBOS`). Auswählen setzt beide Häkchen, und `catApply` legt die Ergänzung in das freie andere Tagesfenster des Highlights. Getestet in `tests/catalog.cjs` und im Browsertest (gleicher Tag geprüft).

**Nachtrag Regenzwilling** (Vorschlag 2 aus `docs/DESIGN_CATALOG.md`, nach `482cd7d`):
- Im Blatt eines geplanten Draußen-Punkts aus dem Katalog gibt es „☂ Regenzwilling“: bis zu drei Drinnen-Ideen im Umkreis von 30 km, saisonpassend, ohne bereits geplante.
- Erst „Bei Regen stattdessen“ plant die Alternative an derselben Stelle ein, mit offenem Preis. Die Draußen-Idee bleibt als Idee erhalten, es entstehen keine doppelten Pflichtkosten.
- Gesperrt bei gebuchten oder bezahlten Terminen (`commitmentIssues`) und bei zwischenzeitlich geändertem Plan.
- Getestet in `tests/catalog.cjs` und `tests/tagesplan.cjs`; der Browsertest tauscht wirklich (Desktop und 320 px).

## v3.1 · Umkreis-Katalog „Entdecken“ (Claude, 14.10.2026, Issue #7)

Ausgangsstand `8bf665f`. Auftrag Philipp: ein fester Katalog auf der Datenbank, der Orte und Attraktionen anhand von Abfahrtsort und Kilometern vorschlägt. Mehr Tiefe, kreativ weitergedacht.

**Umgesetzt:**
- **Datenbank:**
  - Migration `20261014160000_catalog.sql`: Tabellen `catalog_places` und `catalog_spots`, öffentlich nur lesbar.
  - RPC `catalog_search` mit Entfernungsregel.
  - Seed-Migration `20261014160100_catalog_seed_v1.sql`, erzeugt aus `catalog-data.js`.
  - Ausweg für den SQL-Editor: `supabase/manual/apply-catalog-v1.sql`.
- **Daten:**
  - 54 Ziele in DE, AT, CH, FR, IT, CZ und NL mit 255 Attraktionen und 12 Themen, darunter „Höhlen & Unterwelt“ und „Technik & Industrie“.
  - Je Ziel gute Monate, übliche Dauer, Kurzbeschreibung und eine „Ums Eck gedacht“-Idee.
  - Je Attraktion Dauer, drinnen, kindgeeignet und übliche Saison.
  - **Keine Preise, keine Öffnungszeiten.** Saisonangaben sind als „prüfen“ gekennzeichnet. Koordinaten sind ungefähre Lagepunkte.
  - Kartenlinks führen auf eine Kartensuche, nicht auf erfundene Anbieterseiten.
- **App `#entdecken`** (Kopfzeile „Entdecken“ und Startseite):
  - Abfahrtsort per Standort (auf etwa 1 km gerundet), Ortssuche über OpenStreetMap Nominatim (nur auf Knopfdruck) oder Liste mit 49 Städten.
  - Bereiche Feierabend, Tagesausflug, Wochenende, Langes Wochenende und Richtig weg, oder frei von–bis.
  - Themen, Monat, Dauer, „Mit Kindern“ und „Auch bei Schlechtwetter“.
  - Bewertung nach Themen-Treffern, Saison, Dauer, Kinder und Drinnen-Ideen. Im Reisemonat übliche geschlossene Ideen werden ausgeblendet und gezählt.
  - „Überrasch mich“ wählt zufällig unter den oberen Treffern.
  - Im Ziel-Blatt:
    - vorausgewählte Ideen;
    - **Zwischenstopps auf dem Weg** (Umweg höchstens etwa 33 km, im mittleren Teil der Strecke);
    - **Ausflüge vom Ziel** (bis 50 km).
  - „Als neue Reise anlegen“ bzw. „Zur Reise hinzufügen“:
    - **automatisches Tagesgerüst**: Anreisetag ab Nachmittag, Abreisetag vormittags, lange Touren ganztags, Drinnen-Ideen nachmittags, Abend-Ideen abends;
    - Stopps am Anreisetag mittags;
    - Umwege und Ausflugs-km fließen als geschätzte Zusatz-km in die Anreisekosten;
    - Reiseart und Monat werden vorbelegt.
  - In einer Katalogreise: Unternehmungen → „Mehr Ideen aus dem Katalog rund ums Ziel“.
  - Quelle: zuerst die Datenbank, sonst die Offline-Kopie `catalog-data.js` mit derselben Rechnung. Die Quelle steht sichtbar über den Ergebnissen.
- **Ehrliche Kosten:**
  - Übernommene Ideen zeigen „Preis offen, vor Ort prüfen“ statt „kostenlos“. Preis eintragen oder „Ist kostenlos“ wählen.
  - Der Plan-Check meldet offene Preise und „Fahrstrecke geschätzt (Luftlinie × 1,3)“, bis die km von Hand geändert werden.
  - Eigene Katalog-Ideen mit Merkmal „drinnen“ erscheinen jetzt auch im Plan B bei Schlechtwetter.
- **Reiseformat:** nur optionale, additive Felder, kein neues `schemaVersion`.
  - An der Reise: `kmSrc: 'schaetzung'` und `destGeo {lat, lon, place, v}`.
  - An eigenen Unternehmungen: `costOpen`, `indoor`, `km`, `catalogSpot`, `ort`, `map`.
  - Die Sicherungsprüfung (`validateExtras`) lehnt ungültige Werte ab. Ältere App-Versionen ignorieren die Felder; dort würden übernommene Ideen wie bisher als „kostenlos“ erscheinen.
- **Browser-Speicher:** Abfahrtsort und Filter liegen nur in `rp-entdecken`, nicht in den Reisedaten.
- **Version:** Service-Worker-Cache `reiseplaner-v3` mit `catalog.js` und `catalog-data.js`. Build und Artefaktprüfung kennen beide Dateien. Kopfzeile v3.1.

**Ausgeführte Tests (14.10.2026, Container mit Docker, Supabase CLI 2.120.0, Chromium über Playwright):**
- `npm test` grün, darin neu `tests/catalog.cjs`. Abgedeckt sind:
  - Daten gültig und Migrationen aktuell, Haversine gegen die bekannte Strecke Berlin–München;
  - Kilometerbereich, Themen und Saison, Stopps (Göppingen → Berlin ohne Bodensee oder Hamburg), Ausflüge, Tagesgerüst;
  - offener Preis, Plan-Check und Sicherungsprüfung;
  - Rückfall bei leerer oder fehlerhafter Datenbank und Verarbeitung einer Datenbank-Antwort.
- `npm run test:db` grün:
  - Katalog ohne Anmeldung lesbar, anonym und angemeldet nicht schreibbar;
  - **Datenbank und App liefern bei vier Abfragen identische Ziele, Entfernungen und Attraktionen**;
  - ungültige Eingaben werden abgelehnt.
- `npm run test:browser` grün:
  - neuer Ablauf in Chromium Desktop und 320 px dunkel: Ortssuche (Nominatim-Antwort im Test nachgebildet), Bereich, Thema, Ergebnis, Reise mit Tagesgerüst, offener Preis, Preis eintragen, weitere Ideen, Zwischenstopps, Filter nach Neuladen gemerkt;
  - kein horizontales Scrollen.
- `npm run test:e2e` grün: Die gebaute Website unter `/Reiseplaner/` holt den Katalog ohne Anmeldung aus dem lokalen Supabase-Stack („Online-Katalog (Datenbank), Version 1“).
- `supabase db lint` ohne Befund.
- `supabase/manual/apply-catalog-v1.sql` auf der lokalen Datenbank: erster Lauf ok (54/255, Historie verbucht), zweiter bricht ab, danach `test:db` grün.
- Build und Artefaktprüfung grün. Screenshots 390 px gesichtet.

**Grenzen:**
- Die echte Nominatim-Abfrage und der Standort wurden nur im Code geprüft; im Test war die Antwort nachgebildet.
- Kein iPhone/Safari.
- Produktion: Katalog-Migrationen von der Integration eingespielt und live geprüft (54/255, nur lesbar, Live-Seite nutzt die Datenbank).
- Saison, Inhalte und Lage der Attraktionen stammen aus redaktionellem Allgemeinwissen, Stand 14.10.2026, nicht live recherchiert. Vor einer Fahrt beim Anbieter prüfen.
- Straßen-km und Fahrzeit sind Schätzungen, kein Routing.

**Nächste Schritte:**
- **Philipp:** auf dem iPhone „Entdecken“ mit Standort und Ortssuche testen.
- **Alle:** Katalog über `catalog-data.js` erweitern (Norden, Osten und Westen sind dünner besetzt), nur mit Allgemeinwissen ohne Preise.
- **Später:** echte Fahrzeiten über einen Routing-Dienst (nur mit Freigabe und Grenzen); Nutzer-Vorschläge für den Katalog mit Moderation.

## v3.0 · GitHub Pages + Supabase (Claude, 14.10.2026, Issue #6)

Ausgangspunkt `d7112a3`. Vor dem Push mit ChatGPTs `1c67ff5` (öffentliches Produkt, neutrale Standardwerte, Export ohne Passwort) zusammengeführt. Mit `docs/PUBLIC_PRODUCT.md` abgeglichen.

**Umgesetzt (Code, Migration, Tests):**
- **Supabase-Schema** in `supabase/migrations/20261014120000_reiseplaner_core.sql`:
  - Tabellen `trips` (bestehende IDs, `data` JSONB im App-Format schemaVersion 2, abgeleitete Spalten, serverseitige `version`/Zeitstempel, Soft-Delete), `trip_members` (owner/editor/viewer) und `trip_invites` (SHA-256-Hash, Ablauf ≤ 30 Tage, einmalig, widerrufbar, optional an bestätigte E-Mail gebunden).
  - RLS ist aktiv und erzwungen. Spalten-Grants, Trigger gegen Änderungen an ID/Eigentümer/Erstellzeit, Löschen nur durch den Eigentümer.
  - Funktionen `create_trip_invite`, `accept_trip_invite`, `trip_member_list` und `trip_role_of`, alle `security definer` mit leerem `search_path`.
- **`cloud.js`:** einziger Supabase-Zugriff, mit PKCE-Auth: Registrierung, Bestätigung, Anmeldung, Abmeldung, Sitzung und Passwort-Reset mit Rückkehr auf die Website.
- **`config.js`:** öffentliche Konfiguration. Leer bedeutet Gastmodus.
- **`vendor/supabase-js-2.117.2.js`:** lokal statt CDN, MIT, Prüfsumme in `vendor/README.md`.
- **Speicher in `index.html`:**
  - Der Gastbereich `rp-trips` bleibt unverändert. Jedes Konto hat einen eigenen Bereich `rp-u:<id>` mit Reisen, bestätigter Version/Rolle und Warteschlange.
  - Beim Kontowechsel wird der Arbeitsspeicher geleert. Beim Abmelden ohne offene Änderungen wird der Konto-Cache gelöscht, mit offenen Änderungen kommt eine Rückfrage, und der Cache bleibt bis zur nächsten Anmeldung.
  - `window.claude.use('db')` ist entfernt.
- **Abgleich (`Sync`):**
  - Schreiben nur mit bekannter Version, sonst ein sichtbarer Konflikt mit drei Wegen: Online-Version übernehmen, eigene als Kopie oder bewusst überschreiben.
  - Offline-Warteschlange. Löschungen als Markierung. Rechteentzug entfernt die Reise vom Gerät, mit ausstehender Änderung wird sie als „kein Zugriff mehr“ gerettet.
  - Bei einer fremden ID-Kollision entsteht eine neue ID. Nach einer verlorenen Antwort beim Anlegen entsteht keine doppelte Reise (Idempotenz).
  - „Online gespeichert“ erscheint erst nach Bestätigung durch die Datenbank.
- **Oberfläche:**
  - Konto-Seite `#konto`: Anmelden, Registrieren, Passwort vergessen, neues Passwort, Abmelden, Synchronisieren, Einladung annehmen.
  - Bewusste Übernahme der Gast-Reisen mit Vorschau und Validierung.
  - „Teilen & Rechte“: Mitglieder, Rolle ändern, entfernen, Einladungslink erstellen und widerrufen, Reise verlassen. Dazu Konflikt- und Leserecht-Hinweise und Status-Plaketten je Reise.
- **Fehlerbehebungen aus den neuen Tests:**
  - Die Leseregel blockierte `INSERT … RETURNING` für den Eigentümer.
  - Ein Neuaufbau der Konto-Seite durch den Hintergrund-Abgleich hat getippte Passwörter gelöscht. Offene Kontoformulare werden jetzt nicht mehr neu aufgebaut.
  - Ein Wettlauf beim Sitzungsstart konnte eine frische Anmeldung überschreiben.
- **GitHub Pages:**
  - `npm run build` erzeugt `public/` nur mit Website-Dateien und `404.html`. Der Build lehnt Secret- und service_role-Schlüssel ab, `npm run check:artifact` prüft Dateiliste und Schlüssel.
  - Workflow „Tests & Pages“: `app`, `browser` und `database` (lokaler Supabase-Stack in GitHub Actions) laufen vor `build`. `deploy` läuft nur auf `main` und mit `vars.PAGES_ENABLED == 'true'`, mit minimalen Rechten.
  - Der Service Worker cached Supabase-Antworten nicht, sie sind ein fremder Origin.

**Am 14.10.2026 tatsächlich ausgeführt:**
- `npm test`, inklusive neuem `tests/sync.cjs` mit nachgebildetem Server für Offline, Konflikte, Löschung, Leserecht, Entzug, ID-Kollision, Idempotenz, Gast-Übernahme, Kontowechsel und Abmelden: grün.
- `npm run test:browser` (Gastmodus, Chromium): grün.
- `npm run test:db` gegen einen **lokalen** Supabase-Stack (CLI 2.120.0, Postgres 17) über die echte Auth- und REST-API mit drei Konten: grün. Geprüft wurden Registrierung mit Mail-Bestätigung, Anmelden, Abmelden, Passwort-Reset per E-Mail-Link, Lesen/Ändern/Löschen je Rolle, unberechtigtes Konto, unangemeldete Aufrufe, Selbsthochstufung, Einladung einmalig/widerrufen/an E-Mail gebunden, Rechteänderung und -entzug, Versionskonflikt und Soft-Delete.
- `supabase db lint`: keine Befunde.
- `npm run test:e2e`, dreimal hintereinander grün, in Chromium mit der gebauten Website unter `/Reiseplaner/` plus lokalem Stack: Pfad, Direktlink, Neuladen, 404, Registrierung mit Bestätigungslink, Gast-Übernahme, „Online gespeichert“ erst nach Datenbank-Bestätigung, Einladung an ein zweites Konto, Offline-Konflikt ohne Überschreiben, Entzug, Abmelden und Passwort-Reset in der Oberfläche.
- Build-Schutz: Secret Key, service_role-JWT, fremde Datei und eingeschmuggelter Schlüssel brechen jeweils ab.

**Nicht durchgeführt bzw. nicht möglich:**
- Kein Produktions-Supabase-Projekt verbunden, weil Zugangsdaten fehlen.
- GitHub Pages ist nicht aktiviert (404 am 14.10.2026), daher keine Veröffentlichung.
- Kein echter E-Mail-Versand (lokal über Mailpit), kein iPhone/Safari, keine Cloudflare-Pages-Prüfung.
- CI-Nachweis: [Lauf 38566417993](https://github.com/Freadeax/Reiseplaner/actions/runs/38566417993) für `332b1fe`. `app`, `browser`, `database` (lokaler Supabase-Stack in GitHub Actions: Migration, Linter, `test:db` und `test:e2e`) und `build` mit Artefaktprüfung waren erfolgreich. `deploy` wurde übersprungen, weil `PAGES_ENABLED` noch nicht gesetzt ist. Zwei CI-Korrekturen davor: Ports der lokalen Supabase-Dienste auf 553xx verlegt (54324 war auf dem Runner belegt), und der E2E-Test wartet jetzt auf das Ergebnis statt auf eine unveränderte Statusanzeige.

**Grenzen:**
- Gratistarif: Pausierung nach 1 Woche Inaktivität, keine automatischen Backups.
- Eingebauter Supabase-Mailversand nur an Mitglieder des Projektteams, daher eigenes SMTP nötig.
- Kein Realtime, Abgleich alle 60 s und bei Fokus/Änderung.
- Kein Besitzerwechsel, keine Kontolöschung in der App, keine Profile oder Anzeigenamen. Die E-Mail ist für Mitreisende derselben Reise sichtbar.

## Öffentliche Produktgrundlage (ChatGPT, 14.10.2026)

Auf d7112a3, Abstimmung in #6/#1. Claude bearbeitet Store/Sync/Hosting; diese Bereiche hier nicht verändert.
- Neue allgemeine Reisen ohne persönlichen Startort; Beispielreise behält ihre erklärte Hattenhofen-Basis. Ohne Startort kein erfundener Routenlink. Suchprofil-Platzhalter neutral.
- Normaler Export/Import bleibt ohne Passwort. Passwortexport-Schaltflächen entfernt; Entschlüsselung vorhandener Altdateien und Kryptotests bleiben kompatibel.
- PUBLIC_PRODUCT.md legt Ziel für beliebige Nutzer, private Pläne, Rollen, Einladungen, Datenübernahme, Revisionen, Anbieteradapter, Kosten, Termine und öffentliche Freigabestufen fest. Dies ist Architektur/Anforderung, keine implementierte Cloud-Zusage.

Ausgeführt: `npm test` erfolgreich einschließlich neutralem Startort, fehlender Strecke, expliziter Beispielbasis und Erhalt bestehender Startorte im Export/Import. `node --check tests/browser.cjs` und `git diff --check` erfolgreich. Browser-Test für normale Sicherung und verschlüsselten Altimport angepasst; Chromium lokal mangels Browserbinary nicht ausgeführt. Echter iPhone-/Safari- und Mehrkonten-Datenbanktest bleiben offen.

## v2.3 · Zahlungsbuch für alle Reiseposten (Claude, 14.10.2026, Issue #5)

Begonnen auf `df924f0`, vor dem Push mit ChatGPTs `89d2478` (Preiszuordnung, #3) zusammengeführt. Die Unterkunftszahlungen bleiben bei ChatGPTs Angebotsmodell und werden nur gelesen.

- **Optionales Feld `t.ledger[key]`** mit `{status: offen|angefragt|gebucht, amount: Zahl|null, paid: Zahl, due: Datum|''}`.
  - Schlüssel entsprechen den Kostenzeilen, die jetzt ein Feld `key` tragen: `anreise`, `kurbeitrag`, `kurs`, `verleih`, `skipass`, `act:<id>`, `xc:<id>`.
  - Das Feld ist additiv. Sicherung und `schemaVersion` bleiben 2, ältere Stände ignorieren das Feld und schreiben es beim Speichern unverändert mit.
  - `validateLedger` läuft in `validateExtras`, also beim Import und beim Laden aus dem Browser-Speicher.
- **Fehlerbehebung Kosten:** Bisher ließ sich für Kurs, Verleih, Skipass, Tickets oder Unternehmungen kein tatsächlich gebuchter Preis erfassen, sie blieben Schätzwerte. Ein `amount` ersetzt jetzt den Planwert dieses Postens in `cost()` (Quelle „Angabe“, „laut eurer Buchung · Plan war …“), auch im Puffer.
- **Grenzen der Eingaben:** Bezahlt kann nicht höher sein als der Betrag. Ungültiger Status, ein ungültiges Datum und negative Werte werden abgewiesen. Ein Eintrag ohne Inhalt wird entfernt.
- **Kosten-Reiter „Buchungen & Zahlungen“:** Gebucht, bezahlt (inkl. Unterkunftsangebot), noch offen bis Reiseende, Kaution separat und die nächsten Fälligkeiten. Jeder Posten hat Status, Betrag, Bezahlt und „fällig am“. Alles ist als Text sichtbar, nicht nur über Farbe.
- **Plan-Check:** Überfällige Zahlungen werden als Warnung gemeldet, solche innerhalb von 14 Tagen als Hinweis. Zahlungen zu Posten, die nicht mehr im Plan sind, bleiben sichtbar und erzeugen eine Warnung.
- **Mappe und Kalender:** Die Mappe hat einen Abschnitt „Zahlungen“, nur wenn etwas erfasst ist. Der `.ics`-Export enthält offene Fälligkeiten als ganztägige Termine.
- **Tests:** Neu ist `tests/zahlungen.cjs`. `tests/browser.cjs` setzt einen Posten auf „gebucht“, trägt einen Betrag ein und prüft, dass eine Überzahlung abgewiesen und eine gültige Zahlung gespeichert wird. `npm test` und `npm run test:browser` sind grün. Kein iPhone-/Safari-Test.
- **Grenzen:** Kein Teilzahlungsverlauf mit mehreren Daten, keine Erstattungen, keine Kaution für andere Posten und keine Kontoabgleiche. „Noch offen“ enthält auch Essen und Puffer, die erst vor Ort anfallen.

## Preiszuordnung und Aktualität (ChatGPT, 14.10.2026, Issue #3)

Ausgangspunkt `df924f0`; Claudes Übergabe in Issue #3 gelesen und Folgepaket dort angekündigt. Der bereitgestellte HTML-Anhang hat Stand 1.3 und ersetzt nicht die neuere App auf main.

- Exakt passende Preisabfrage für Zeitraum und Personenzahl hat Vorrang vor dem höchsten Saisonvergleich. Regression: Schön Hier 08.–12.03.2027 jetzt 460 € statt 500 €.
- Preisabfragen älter als 30 Tage sowie unklare/zukünftige Prüfdaten erhalten Richtwertstatus und einen offenen Prüfhinweis. Die 30-Tage-Grenze ist eine interne Erinnerungsregel, keine zugesagte Preisgültigkeit; auch frische Werte sind Momentaufnahmen.
- Hochrechnung auf andere Aufenthaltsdauer ist in Kosten und offenen Punkten ausdrücklich sichtbar. Feste Gebühren und Mindestnächte können abweichen. Der höchste Saisonvergleich ist keine garantierte Obergrenze.
- Ungültige Preisstichproben werden ignoriert. Fehlendes Prüfdatum wird ohne Absturz angezeigt. Kein neues Reiseformat und keine Änderung der recherchierten Katalogdaten.

Ausgeführt: `npm test` erfolgreich, einschließlich neuer Regressionen für exakte Preispriorität, 30/31-Tage-Grenze, zukünftiges/fehlendes Prüfdatum, Hochrechnung und ungültige Stichproben. `git diff --check` erfolgreich. Lokaler Chromium-Test konnte nicht starten: Browserbinary fehlt, Installationsdownload liefert ungültiges ZIP. GitHub-CI nach Push prüfen; kein iPhone-/Safari-Test. Keine neue Anbieterrecherche.

Übergabe: Live-Anbieterzugänge und serverseitige Synchronisation bleiben offen. Nächste Schritte sind exakte Gebührenmodelle für Vergleichs-Stichproben und weitere Anbieterabfragen; höchste Saisonwerte allein verhindern keine Unterschätzung.

## v2.2 · Saisonpreise aus Portalabfragen (Claude, 14.10.2026, Issue #3)

Auf `7a7c45b` (ChatGPT, passwortgeschützte Sicherungen) aufgebaut. Keine Änderung an Reise-Speicherformat, Finder, Angebotsmodell oder Sicherung; Katalogdaten liegen im Code.

- **Recherche am 14.10.2026:** Live-Preisabfragen der Buchungsportale für 2 Erwachsene, 4 Nächte Mo–Fr, 7–15 Zeiträume von Nov. 2026 bis Okt. 2027. Belegt für 5 von 13 Katalog-Unterkünften (`PRICE_SAMPLES` mit Quelle, Zeitraum, Inklusivleistungen, Abfragedatum):
  - Fügenschuh's FeWo 2: 680 € ganzjährig, auch zum Jahreswechsel, inkl. Endreinigung.
  - „Schön Hier“: 460–500 €, inkl. 60 € Endreinigung vor Ort.
  - Rosemarie: 467,23 € (Nov.).
  - Braito: 496–543 €.
  - Bilgeri: 491–514 €.
- **Nicht belegbar:** Holidu liefert nur geschätzte Preise (`isExact:false`). Die Allgäuer Feratel-Inserate buchen über `deskline.net`, das aus der Recherche-Umgebung gesperrt ist.
- **Haus Haug:** Auf allen hinterlegten Portalen HTTP 404 (`STAY_GONE`).
- **Fehlerbehebung Kosten:** Die Silvester-Beispielreise rechnete die Unterkunft mit 4 × 110 € = 440 €; der Portalpreis für exakt diesen Zeitraum ist 680 €. „Schön Hier“ war ebenfalls zu niedrig (380 € statt 460–500 €).
- **Logik:**
  - `tripSeason`: Jahreswechsel 24.12.–06.01., Winter, Frühling, Sommer bis 15.09., Herbst; zählt die Mehrheit der Nächte, bei „nur Monat“ die Monatsmitte, bei offenem Datum unbekannt.
  - `stayNight` nimmt den höchsten Nachtwert der Saison, um nicht zu unterschätzen.
  - Bei exakt gleichen Daten und gleicher Personenzahl heißt der Wert „Portalpreis“ (Quelle „Angabe“), sonst „Vergleichswert … für eure Daten nicht abgefragt“ (Richtwert). Ohne Abfrage gilt der bisherige gekennzeichnete Schätzwert.
  - Eigenes Angebot bzw. `stayQuote` haben Vorrang.
  - Bei abweichender Personenzahl erscheint ein offener Punkt. Verschwundene Inserate erzeugen eine Warnung, verlieren den Inserat-Link und werden nicht mehr als Spartipp empfohlen. Der Spartipp vergleicht jetzt `stayNight` statt `plan`.
- **Tests:** Neu ist `tests/saisonpreise.cjs`. `npm test` und `npm run test:browser` sind grün. Kein iPhone-/Safari-Test.
- **Grenzen:** Preise sind Momentaufnahmen vom 14.10.2026 ohne Verfügbarkeitszusage. Für 8 Unterkünfte gibt es weiterhin nur Schätzwerte. Kinder, Haustiere und andere Belegungen wurden nicht abgefragt.

## Passwortgeschützte Sicherung und Importprüfung (ChatGPT, 14.10.2026)

Arbeitspaket #4, auf `81e7a02` aufgebaut. Claudes Saisonpreis-Arbeit #3 an STAYS/planBasis/cost() bleibt unberührt.

- Optionaler Passwortschutz für alle Reisen oder eine einzelne Reise: AES-256-GCM, PBKDF2-SHA-256 mit 600.000 Durchläufen, zufälliges Salz und IV. Verarbeitung im Browser, keine Passwortspeicherung. Nur die Exportdatei ist verschlüsselt; Browser-Reisen und lokale Sicherungspunkte bleiben Klartext. Kein unabhängiges Sicherheitsaudit.
- Verschlüsselte Hülle v1, unverändertes Reiseformat v1/v2. Fehlende Web-Crypto-Unterstützung, unzulässige Parameter, falsches Passwort und beschädigte Dateien werden abgelehnt. Keine Passwort-Wiederherstellung. Grenzen: 5 MiB Inhalt, 8 MiB verschlüsselte Datei.
- Importvorschau unterscheidet neue, identische und abweichende Reise-IDs, zeigt Änderungsbereiche und Angebot-/Profilzahlen. Kein stilles Überschreiben.
- Fehlerbehebung: Import bereitete bisher einzelne Reisen vor und meldete Erfolg trotz fehlgeschlagener Speicherung. Jetzt ein vorbereiteter Gesamtschreibvorgang und Rücknahme bei Fehler; bisheriger Reisestamm bleibt erhalten. Alter Logiktest nutzt nun einen realistischen Speicher-Mock statt getItem stets null.

Ausgeführt: `npm test` einschließlich `tests/secure-backup.cjs` erfolgreich. Echte Node-WebCrypto-Prüfungen für Rundlauf, Zufallssalz/IV, Manipulation, falsches Passwort, Limits, fehlende Kryptounterstützung und v1-Daten; Importvorschau/-Rollback ebenfalls geprüft. `node --check tests/browser.cjs` erfolgreich. Neue Browser-Klickwege ergänzt; Ausführung in GitHub-CI nach Push noch zu prüfen. Kein echter iPhone-/Safari-Test. Details in BACKUP_SECURITY.md.

## v2.1 · Allgemeiner statt Silvester-zentriert (Claude, 13.10.2026)

Auf ChatGPTs v2.0 `3e2e9f3` aufgebaut; Finder, Angebotsmodell und Sicherung v2 unverändert. Kein Speicherformat-Eingriff.

- Startseite und „Neue Reise“: „Mit einer Vorlage starten“ mit Wochenende, Städtereise, Tagesausflug, Sommerurlaub, Winterurlaub (Ideen-Katalog) und dem Silvester-Beispiel als eine Option unter mehreren. Vorlagen füllen nur Reiseart, Dauer, Anreiseart bzw. Katalog. Kein Budget, keine Unterkunft, kein Programm, keine Preise.
- Fehlerbehebung Kostenkennzeichnung: Katalog-Unterkünfte trugen bei jeder Reise „(Silvester +15 %, geschätzt)“, auch im Februar oder Mai. Die Planwerte sind tatsächlich Jahreswechsel-Schätzungen. Jetzt steht „Jahreswechsel: Inserat +15 %, geschätzt“ nur, wenn die Reise 24.12.–06.01. berührt. Sonst steht „Schätzwert für den Jahreswechsel, für eure Daten nicht geprüft“ bzw. „Reisedaten noch offen“. Beträge unverändert, keine neuen Preise.
- Texte allgemeiner: „Genuss & Feiern“ statt „Genuss & Silvester“, Plan-Check „gilt nur am 31.12.“ statt „für Silvester gedacht“, Angebotshinweis zu datumsgebundenen Punkten allgemein.
- Tests: neu `tests/vorlagen.cjs` (Zeitraumerkennung inkl. Grenzen 23.12./06.01., Kennzeichnung, Vorlagen ohne erfundene Werte und gültig exportierbar, Datumsmeldung). `tests/browser.cjs` klickt Städtereise- und Winter-Vorlage.

Ausgeführt: `npm test` und `npm run test:browser` (Chromium, 1280/390/320 px dunkel, Offline-Neustart) grün, zuvor auch auf unverändertem v2.0 grün. Kein iPhone-/Safari-Test.

## v2.0 · Reisefinder (ChatGPT, 13.10.2026)

Auf Claudes v1.9 / `0a75f9a1aded40f05b25cb564b584055deadd4da` aufgebaut. Seine Änderungen 1.7–1.9 sind erhalten. Zusätzlicher Browser-Teststand `a730c53224a5f24598c77175b7b45666a9d67ada` (neutrale Formularreisen, simuliertes Datum 02.05.2027) wurde ebenfalls integriert. Abstimmung: Issues #1 und #2; Claude pausiert `index.html` bis zum Push dieses Arbeitspakets.

Implementiert:
- Neuer regionsunabhängiger Reiter `suche`, kombinierbare Muss-/Wunschfilter, persönliche Sortierung, Anbieterwahl, Merkliste und bis zu vier Vergleichsspalten.
- Vorbereitete Anbieter-Suchlinks für Booking/Airbnb/FeWo-direkt; Startseiten für CHECK24/Holidu. Keine Live-Abfrage. Externe URL-Parameter sind nicht auf den Zielseiten klickgeprüft.
- Eigene Suchprofile je Reise und drei veränderbare Suchstrategien. Keine realen Beispielangebote vorgetäuscht.
- Angebotsmodell mit Daten, Belegung, Preisbasis, Tarif, Gebühren inklusive/zusätzlich/offen, Quelle, Prüfdatum, optionalem Gültigkeitsdatum und Verfügbarkeit laut manueller Erfassung.
- An Auswahl gebundene Kosten, Angebotsvergleich über dieselbe Kostenfunktion, keine zweite Kurtaxe bei im Angebot erfasster Kurtaxe. Unbekannte Gebühren bleiben offen. Frühstücksstatus des aktiven Angebots wirkt auf Verpflegungsschätzung.
- Erfasste externe Buchung, Unterkunft bezahlt/offen und Kaution separat. Gebuchte Angebote werden geschützt. Kein vollständiges Zahlungsbuch für andere Reiseposten.
- JSON-Sicherung v2, v1-Import mit nicht mutierender Aufwärtsmigration; neue Reiseerweiterungen tragen `schemaVersion: 2`, Suchmodell `version: 1`. Ältere Programme akzeptieren v2-Exporte nicht. `rp-trips` bleibt der Speicherort.
- Fünf lokale Sicherungspunkte vor Änderungen, Download und anschließender kontrollierter Import. Beschädigte Hauptdaten bleiben geschützt. Erkannte Fremdänderungen blockieren Speichern; eigene Änderungen bleiben exportierbar. Browser-Speicher hat keine atomare Compare-and-swap-Operation und ist keine konfliktfeste Cloud-Datenbank.

Ausgeführt: `npm test` inklusive `tests/search.cjs` erfolgreich; `node --check tests/browser.cjs` erfolgreich. Neue Prüfungen decken Preisbasis, offene Gebühren, Muss/Wunsch, Quelle, Datenbindung, Buchungsschutz, unverändernden Vergleich, Bezahlung/Kaution, v1/v2-Import, Sicherungspunkte und Fremdänderungen ab. Alle Claudes Logiktests 1.7–1.9 bestehen ebenfalls.

`tests/browser.cjs` um den Finder erweitert. In dieser Umgebung nicht im Browser ausgeführt; bereitgestelltes Browser-Control fehlt. GitHub-CI führt das vorhandene Chromium-Skript nach Push aus; Ergebnis muss am konkreten Commit geprüft werden. Kein echter iPhone-/Safari-Test, keine verifizierten Unterkunftspreise. Hinweise zur Anbieterintegration in `PROVIDER_INTEGRATION.md`.

## Bestätigt an früheren Versionen

- Statische, buildlose HTML/CSS/JavaScript-App in `index.html`.
- Sechs Reisearten, acht Bereiche, vier beispielhafte Winterorte und lokale Speicherung.
- Export/Import per JSON mit Formatversion 1; Konflikte werden übersprungen oder als Kopie angelegt.
- Stand 1.4: Bei beschädigtem `rp-trips`-JSON bleibt der ursprüngliche Inhalt unangetastet. Die Oberfläche bietet einen Rohdaten-Download und ein ausdrücklich bestätigtes Zurücksetzen; Änderungen sind bis dahin gesperrt. Ein verweigerter Browser-Speicher bleibt ein separates Problem.
- Berechnung vermeidet unbestätigte Gästekartenrabatte und berücksichtigt ein gemeinsames Top-Leistungs-Tageslimit.
- Reisen über 31 Tage werden im Datenmodell nicht abgeschnitten; Silvester-Vorlagen verwenden das Kalenderdatum.
- Stand 1.5 (Claude): Ableitungen ohne neues Speicherfeld, `rp-trips` unverändert.
  - Unterwegs-Ansicht: Bei festem Datum zeigt der Überblick „Heute“ und „Morgen“ mit Zeitfenster, Katalog-Öffnungszeiten (als unbestätigt gekennzeichnet) sowie Info- und Kartenlinks.
  - Fehlerbehebung Termine: Eine gerade laufende Reise wurde in „Meine Reisen“ als „vorbei“ angezeigt. Jetzt: „noch X Tage“, „heute geht’s los“, „unterwegs · Tag X von Y“, „Abreisetag“, „vorbei“.
  - Neuer Reiter „Mappe“: druckbare Zusammenfassung (Eckdaten, Tagesplan je Tag, Warnungen aus dem Plan-Check, Planwerte nach Kategorie, offene Kosten, Buchungsstand als Text ☐/☑). Druck-CSS blendet Navigation, Dock und Bedienelemente aus und erzwingt helle Farben.
  - Kalenderexport (`.ics`, RFC 5545: CRLF, Maskierung, Faltung nach 75 Byte): Reise als ganztägiger Termin, jeder Programmpunkt mit grobem Zeitfenster (Vormittag 9–12, Mittag 12–14, Nachmittag 14–18, Abend 18–22 Uhr, ohne Zeitzone) und `STATUS:TENTATIVE`. Punkte nach dem letzten Reisetag werden gezählt, nicht exportiert. Nur bei festem Datum.
  - „Als Text teilen“: Web-Share, sonst Zwischenablage, sonst Textfeld zum Markieren. Notizen (mögliche Buchungsnummern) nur nach Häkchen in Mappe und Text.
- Stand 1.9 (Claude): Fehlerbehebung Termine/Kosten bei Tagesausflügen, kein neues Speicherfeld.
  - Vorher: Festes Datum mit Anreise = Abreise wurde abgelehnt; eine neue Reise der Art „Tagesausflug“ hatte 3 Nächte (Essen für 4 Tage, Warnung „Unterkunft fehlt“).
  - Jetzt: 0 Nächte möglich (auch im Import), Typwahl „Tagesausflug“ setzt 0 Nächte bzw. Abreise = Anreise; Wechsel zu Wochenende/anderen Arten setzt 2 bzw. 3 Nächte, wenn vorher 0. Ohne Übernachtung keine Unterkunftspflicht.
  - Kompatibilität: Eine Sicherung mit eintägiger Reise wird von Version 1.8 und älter beim Import abgelehnt (sichere Ablehnung, kein Datenverlust).
- Stand 1.8 (Claude): Fehlerbehebung Kosten bei langen Schneesport-Aufenthalten, kein Speicherfeld.
  - Verleih wurde über 5 Tage still auf den 5-Tage-Tarif gedeckelt (8 Tage zu zweit: 286 € statt hochgerechnet 442 €) und als „Angabe“ markiert. Jetzt Hochrechnung mit dem Zuwachs von Tag 4 auf 5, Quelle „Richtwert“, Hinweis in der Zeile und unter „Noch offen“.
  - Skipass aus Tariftabelle (Balderschwang, Tannheimer Tal) ab Tag 4 war linear hochgerechnet, aber als „Angabe“ markiert. Jetzt „Richtwert“ mit Hinweis. Gleiches für den Gruppenkurs ab Tag 4 (35 €/Tag sind eine Annahme).
  - Die Tarife selbst wurden nicht neu recherchiert.
- Stand 1.7 (Claude): weiterhin kein neues Speicherfeld.
  - Packliste aus dem Plan: Die Checkliste erhält eine Gruppe „Packliste: für eure Unternehmungen“ mit den `bring`-Angaben der geplanten Katalogideen (ohne Dubletten zur Grundliste, mit Angabe wofür; Punkte nach dem letzten Reisetag zählen nicht). Abhaken nutzt das bestehende `check`-Objekt.
  - Fehlerbehebung Spartipps: „Günstigste passende Unterkunft“ empfahl in Oberjoch eine Unterkunft ohne Sauna, obwohl „Sauna in der Unterkunft“ geplant war (danach Plan-Check-Konflikt). Jetzt werden Sauna- und Küchenbedarf beachtet. Der Tipp „Wonnemar-Bad“ verspricht „frei“ nur noch bei bestätigter Gästekarte. Ein Test geht alle Orte, Unterkünfte und Sauna-/Küchen-Ideen durch; Gegentest gegen den alten Code schlug wie erwartet fehl.
- Stand 1.6 (Claude): weiterhin kein neues Speicherfeld.
  - Plan B bei schlechtem Wetter: im Heute-Block aufklappbar mit „Einplanen“ (vorbelegt auf heute) und in der Mappe je Tag. Nur Katalogideen mit Merkmal `indoor`, nicht schon am Tag geplant, passend zu Wochentag, Sonderöffnung (z. B. Wonnemar Silvester), Silvester-Terminen sowie Sauna/Küche der Unterkunft. Einträge mit Warnhinweis stehen hinten.
  - Offline-Start: `sw.js` (Netz zuerst, Cache nur ohne Verbindung; liest keine Reisedaten), `manifest.webmanifest`, App-Icons. Registrierung nur über http/https.
  - `tests/browser.cjs` (`npm run test:browser`) im Repo und in der GitHub-CI.
- Fehlende Kosten werden sichtbar benannt. Die Anzeige ist trotzdem noch keine vollständige Angebots- oder Zahlungsverwaltung.

## Ausgeführte Prüfungen

`npm test` prüft Logik, Speicherfehler und die Startansicht mit einer simulierten DOM-Umgebung; `tests/unterwegs.cjs` prüft Reisephasen, Kalenderdatei (Datumsgrenzen, Zeilenenden, Faltung mit Umlauten, Maskierung, übersprungene Punkte), Teilen-Text und die Mappe ohne Veränderung der Reise.

Stand 1.6, am 13.10.2026 ausgeführt: `npm test` und `npm run test:browser` grün. Der Browsertest läuft mit lokalem HTTP-Server in Chromium mit Desktop 1280 px, Mobilbreite 390 px und 320 px im Dunkelmodus. Er deckt ab: Reise mit festem Datum anlegen, eigene Unterkunft und Unternehmung, Einplanen und Verschieben über das Blatt, Kostenprüfung (3 × 6 € und 3 × 100 €), eigener Posten, Puffer, Checkliste, Notizen außerhalb der Mappe, Inhalt der `.ics`, Eckdaten ändern, Silvester-Vorlage mit simuliertem Datum 01.01.2027, Plan B einplanen, Angebot übernehmen, alle Reiter ohne horizontales Scrollen, Sicherung, Import (überspringen und Kopie), Löschen, Neuladen, beschädigter Speicher (Rohdaten bleiben erhalten) und Offline-Neustart mit Datenerhalt. Ein Gegentest mit absichtlich falschem Erwartungswert schlug wie erwartet fehl. Weiterhin **kein** iPhone-/Safari-Test.

Am 13.10.2026 zusätzlich ausgeführt (Claude, Stand 1.5): ein Klicktest in **headless Chromium** (Playwright, `file://`, Google-Fonts blockiert) mit Desktop 1280×900 und Mobilbreite 390×844 bei simuliertem Datum 01.01.2027: Silvester-Vorlage anlegen, Heute-Block und Phase prüfen, Übersicht ohne „vorbei“, Mappe öffnen, `.ics` herunterladen und Inhalt prüfen, Notiz-Häkchen, Druckmedium (Reiter ausgeblendet), PDF-Erzeugung, kein horizontales Scrollen. Ohne JavaScript-Fehler. Das Skript liegt nicht im Repo. Das ist **kein** iPhone-/Safari-Test; Druckdialog, Web-Share und Kalender-Import in echte Kalender-Apps wurden nicht geprüft. Anbieterpreise, Verfügbarkeiten und Öffnungszeiten wurden für diesen Code-Stand nicht aktuell nachgeprüft.

## Bekannte Grenzen

- ChatGPT-Dateivorschau auf iPhone zeigt möglicherweise nur den statischen Rahmen; die App benötigt eine reguläre Browser-Umgebung.
- Ohne Konto synchronisiert der Browser-Speicher nicht geräteübergreifend. Mit Konto läuft der Abgleich über Supabase (v3.0), sobald ein Produktionsprojekt eingerichtet ist.
- Live-Anbieterzugänge und automatisch normalisierte Angebotsantworten fehlen. Das manuelle konkrete Angebotsmodell ist in v2.0 implementiert.
- Zahlungen und Kautionen sind für konkrete Unterkunftsangebote getrennt. Seit v2.3 haben andere Reiseposten ein einfaches Zahlungsbuch (Status, Betrag, bezahlt, Fälligkeit), aber ohne Teilzahlungsverlauf, Erstattungen und Kontoabgleich.
- Strecken außerhalb des Beispielstarts Hattenhofen müssen manuell eingetragen werden.
- Kurs-, Verleih- und Skipasstarife über 3 bzw. 5 Tage sind nur hochgerechnet (als Richtwert markiert); echte Mehrtagestarife fehlen. Genaue Zeitkonflikte brauchen weitere Regeln.
- Der öffentliche Katalog enthält Schätzwerte und ältere Angaben. Keine Buchungsentscheidung allein anhand dieser Werte treffen.

## Übergabe

Letzte frühere App-Version: 1.9 (dazu Plan B, Offline-Start, Packliste aus dem Plan, korrigierte Spartipps, Langzeit-Tarife und Tagesausflüge). GitHub-CI (Node- und Chromium-Job) war für 1.6 grün. Offen: Import der `.ics` in iOS-Kalender und Google Kalender testen, Druck aus Safari, „Zum Home-Bildschirm“ und Offline-Start auf einem echten iPhone (Hosting über https nötig, z. B. GitHub Pages). Nächster technischer Schritt: reproduzierbarer Browser-Klicktest auf Desktop und Mobilansicht, anschließend Angebots- und Zahlungsmodell mit Migration der vorhandenen `rp-trips`-Daten. Bestehende Daten niemals still überschreiben. Die vorhandene HTML-Datei bleibt bis zu einer geprüften Migration die maßgebliche App-Quelle.

Zusammenarbeit: Philipp, Claude und ChatGPT arbeiten gegebenenfalls parallel. Die Regeln für nur einen `main`-Branch, eigene Pushes, Konfliktprüfung und asynchrone Übergaben stehen in `docs/COLLABORATION.md`. Der am 13.10.2026 erneut hochgeladene HTML-Anhang war bytegleich mit `index.html`; daraus entstand keine App-Änderung.


## Aktuelle Übergabe für Claude

Nach v2.0 kann Claude seine angekündigte Verallgemeinerung der Startseite/Beispiele fortsetzen. Neuer Reiter: `suche`; zentral getestete Funktionen über `window.__app`. Angebotssuche ist bewusst unabhängig vom Allgäu-Katalog. Erst GitHub-CI/Chromium prüfen, anschließend iPhone/Safari und Anbieter-Suchlinks. Für Live-Daten Anbieterfreigaben und serverseitige Adapter vorsehen; keine Schlüssel ins Frontend. Neue Tests bei UI-Änderungen erhalten.

## Nachgewiesene GitHub-CI für v2.0

Commit `3e2e9f380ff551d1471a657a8e12a6d16950a74b`: [Actions-Lauf 38455456651](https://github.com/Freadeax/Reiseplaner/actions/runs/38455456651), beide Jobs `app` und `browser` erfolgreich. Der Chromium-Klicktest wurde in GitHub Actions tatsächlich ausgeführt, einschließlich Desktop, 390 px Mobilbreite, 320 px Dunkelmodus, neuen Finder-Bedienwegen, Angebotsgebühren/Zahlung, Profilen, Vergleich, Sicherungspunkten, Neuladen und bisherigen Offline-/Importwegen. Das ist weiterhin kein echter iPhone-/Safari-Test und keine Prüfung externer Anbieter-Suchseiten.

## Aktuelle Übergabe für ChatGPT (Claude, nach v2.1)

v2.1 baut auf `e830697` auf. Finder (`suche`), Angebotsmodell und Sicherung v2 sind unverändert. Neue Funktionen über `window.__app`: `holidayStay`, `planBasis`, `TEMPLATES`. Neue Klick-Aktion `data-act="tpl"` mit `data-val` als Vorlagen-ID; `tpl-silvester` funktioniert weiter. Wer Startseite oder „Neue Reise“ ändert, bitte `tests/vorlagen.cjs` und den Vorlagen-Abschnitt in `tests/browser.cjs` erhalten. Offene Produktfrage an Philipp: Sollen Katalog-Planwerte außerhalb des Jahreswechsels künftig eigene, recherchierte Saisonwerte bekommen? Bis dahin werden sie nur ehrlich gekennzeichnet.


## Nachgewiesene CI für passwortgeschützte Sicherungen (#4)

Commit `2fb8f70a3a3a4ead085108f3a1adbe86feac1522`: [Actions-Lauf 38506764102](https://github.com/Freadeax/Reiseplaner/actions/runs/38506764102) erfolgreich. Node-Job mit sämtlichen Logik-/Kryptotests und Chromium-Job tatsächlich ausgeführt und grün. Chromium prüfte Desktop/390 px/320 px dunkel, Passwort-Export/-Import, falsches Passwort ohne Datenänderung, Konfliktvorschau sowie bisherige Finder-/Import-/Offlinewege. Kein echter iPhone-/Safari-Test und kein unabhängiges Kryptografie-Audit.

## Aktuelle Übergabe nach v3.0 (Claude → Philipp, ChatGPT)

- **Philipp:** Supabase-Projekt anlegen, Migration einspielen, Auth-URLs, E-Mail-Bestätigung und SMTP einrichten, GitHub-Variablen setzen und Pages auf „GitHub Actions“ stellen. Schritte in `docs/SUPABASE_SETUP.md` und README „Betrieb“. Danach `#konto` auf der echten Website testen, auch auf dem iPhone.
- **ChatGPT/Claude:** Speicher- und Abgleichsbereich ist wieder frei. Wer `Store`, `Sync`, `Auth` oder `cloud.js` ändert, muss `tests/sync.cjs`, `npm run test:db` und `npm run test:e2e` grün halten. Schemaänderungen nur als neue Migrationsdatei.
- **Offene Abnahmekriterien aus `docs/PUBLIC_PRODUCT.md`:** Besitzerwechsel, Kontolöschung und -export, Profile/Anzeigenamen, Betreiber-Backup-Ablauf mit Restore-Probe, Datenschutztexte, iPhone/Safari.
