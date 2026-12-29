# Roadmap

Aktueller Plan für alle Bereiche seit 29.12.2026: [PAIEF_ROADMAP.md](PAIEF_ROADMAP.md) mit [Einzelroadmaps](PAIEF_ROADMAP_TIEFE.md). Darunter stehen die früheren Einträge.

## Startseite für Suche und Link-Vorschau · 16.11.2026

Vor dem JavaScript steht jetzt eine echte Startseite im Quelltext, dazu Titel, Beschreibung, Open Graph mit Vorschaubild, robots.txt und sitemap.xml (`docs/STATUS.md`). Als Nächstes: eigener Seitentitel je Ansicht (z. B. „Entdecken · Reiseplaner“), Manifest und App-Symbole im Reisetagebuch-Stil, Sitemap in der Google Search Console eintragen (Philipp), mit eigener Domain oder Cloudflare Pages `RP_PUBLIC_URL` setzen, damit robots.txt greift.

## Wege und Tageskarte · 16.11.2026

Tagesplan zeigt Wege zwischen den Punkten (Schätzung oder OpenStreetMap-Routing auf Knopfdruck), eine Tagesskizze ohne Kartenkacheln und rechnet Wegzeiten in die Tageslast (`docs/WEGE.md`). Als Nächstes: Tagesroute mit `F5_WRITE` in `dayRoutes` speichern, kürzere Reihenfolge vorschlagen, Wegesumme und Skizze in Reisemappe/PDF, Lage eigener Unterkünfte speichern.

## Buchungen & Tickets · 16.11.2026

Zentraler Speicher für Unterlagen (M11.1/M11.3, `docs/UNTERLAGEN.md`): Tickets, Bestätigungen, Voucher und Codes je Reise, nur auf dem Gerät, offline nutzbar, mit Buchungsüberblick und „Unterlagen für heute“. Als Nächstes: Spiegel nach `t.docs`, Löschen mit der Reise, Sicherung mit Unterlagen auf Wahl; Cloud-Kopie erst nach eigener Entscheidung.

## Format 5 wird gespeichert · 16.11.2026

Abends ergänzt: eigene Aufgaben, Teilzahlungen einzeln, Storno für alle gebuchten Posten, Gästekarten-Status mit Beleg. Als Nächstes: Varianten-Vergleich (M05.2), Kriterien und Obergrenze (M10).

Seit 16.11. mittags: Stornobedingungen mit Gebührenvorschau, Zahlungsplan mit Ratenstatus, Fristen erledigt markieren. Als Nächstes: Teilzahlungen einzeln, Stornobedingungen für Buchungsbuch-Posten, Gästekarten-Status (M09.3), eigene Aufgaben (M02.4), Varianten-Vergleich (M05.2).

## Format 5 wird gelesen · 16.11.2026

Migration (15.11.) und Lese-Release (16.11.) erledigt: die App liest Format 5, schreibt es noch nicht. Als Nächstes `F5_WRITE = true` nach einigen Tagen, dann Storno-Vorschau (M02.2), Zahlungsplan/Teilzahlungen (M08.2), Gästekarten-Status (M09.3), Aufgaben (M02.4), Varianten-Vergleich (M05.2).

## Format 5 als Vertrag, Fotos frei · 15.11.2026

Format 5 liegt als Vertrag mit reinen Funktionen und Tests vor (`docs/SCHEMA_V5.md`). Reihenfolge laut `docs/PLAN_SYSTEME.md` §9: (1) Format-5-Migration nach Freigabe, (2) Lese-Release, dann parallel Storno-Vorschau (M02.2), Zahlungsplan/Teilzahlungen (M08.2), Gästekarten-Status (M09.3), Aufgaben (M02.4), Varianten-Vergleich (M05.2); daneben Betreiber-Backup und Wetter (M03.1). Fotos und Reisebücher sind seit 15.11. freigeschaltet.

## Website statt App, Veröffentlichung · 23.10.2026

Philipp: keine Handy-App vorerst, Website ausbauen, GitHub Pages aktuell halten. Freigegeben: Format 5 als gemeinsame Version, Gästekarten-Tageslimit chronologisch, Open-Meteo (Planer bleibt kostenlos und werbefrei), Frischegrenzen 31/180 Tage/1 Jahr, Unterlagen lokal (Cloud nur auf Wahl), einfache Anreise Auto+km behalten, Format-4-Migration nach lokalen DB-Tests. Nächste Schritte: (1) Lese-Release prüfen, (2) Migration Format 4 und `F4_SERVER_MAX = 4`, (3) `F4_WRITE = true`, (4) einfacherer Aufbau (Thread „Einfacher Aufbau des Planers“), (5) Module aus der Planung in Paketen.

## Fotos, Format 4 und Reisebuch-Druck · 20.10.2026

Lokal fertig und getestet (Chromium): Format 4 im Speicher mit Bestätigung, Foto-Import mit Prüfliste und Ortsanzeige, Archiv „Mit Fotos sichern“, Reisebuch als PDF. Konto: Format-4-Reisen bleiben bis zur Datenbankfreigabe nur auf dem Gerät. Nächste Schritte: (1) Philipps Sichtprüfung, (2) iPhone/Safari, (3) Entscheidung Migration Format 4, (4) Reisebuch speichern über `bookSave`, (5) nach Git-Freigabe Commit auf `main` und CI.

## Pakete 4–6 parallel · 19.10.2026

Erledigt: Tagesauswahl in Blättern auf 366 Tage begrenzt, „Heute“ folgt dem Tageswechsel; Reisebuch-Entwurf in „Erinnerungen“ (Paket 6); lokale Fotoablage als Logik geladen (Paket 5); Reisebereiche am Handy als Unterseiten mit Zurück (Paket 4). Nächstes: iPhone-Prüfung von Zurück-Knopf und Wischgeste, Foto-Import-Oberfläche nach Format 4 im Speicher. Danach: Einbindung und gemeinsamer Test, Format 4 an den Speicher anbinden (mit Versionierung, Migration und Export), iPhone-Prüfung.

## P0.5 fertig, Pakete 1–3 zusammengeführt · 18.10.2026 abends

Lokal im Ordner, nicht veröffentlicht: P0.5 Navigation (Tab-Leiste, Heute, Erinnerungen) und iOS-Gestaltungsregeln; Paket 1 Obergrenze der Reisedauer (366 Tage, lange Reisen bleiben lesbar); Paket 2 Vertragsentwurf Format 4 (`docs/SCHEMA_V4.md`, `v4logic.js`); Paket 3 Reisebuch-Erstentwurf (`bookgen.js`). Nächste Schritte: (1) Philipps Sichtprüfung im Browser, (2) iPhone-Prüfung, (3) Entscheidungen zu Format 4 (SCHEMA_V4 §8), (4) Unterseiten innerhalb einer Reise (§4.2), (5) Reisebuch-Vorschau in Erinnerungen, (6) nach Freigabe von Git: Commit auf `main` und CI.

## Lokaler Ordner statt Git · 18.10.2026

Seit 17.10. entwickelt Claude direkt in `F:\LMNT\Reiseplaner` (Philipp: Actions-Kontingent aufgebraucht), ohne Commits und Pushes, und allein ohne ChatGPT. Fertig und geprüft, aber nicht veröffentlicht: P0.2a Mitreisende/Ausgaben/Aufteilung, P0.2b Reisetagebuch und Bewertungen, P0.4 Speicheradapter mit IndexedDB-Zweitkopie, P0.7 Anmeldung per E-Mail-Code, dazu zwei Prüfrunden mit Korrekturen (Details in STATUS). Nächste Schritte: (1) Philipps Sichtprüfung im Browser, (2) Vorlage „Magic Link“ in der Produktion um `{{ .Token }}` ergänzen, (3) nach Freigabe von Git Commit auf `main` und CI, (4) P0.5 iOS-Navigation/Gestaltungsregeln, (5) Obergrenze der Reisedauer prüfen. P0.6 (`index.html` in `app/*.js` und `app.css` aufgeteilt) ist am 18.10. lokal erledigt.

## Claude allein, ChatGPT pausiert · 16.10.2026

Philipp: Claude bringt App und offene Punkte vorerst allein voran, Übergabe für ChatGPT kompakt oben in [COLLABORATION.md](COLLABORATION.md). Erledigt: Finanz-/Verpflichtungsreview des v3-Editors mit vier Kostenkorrekturen und Check-in-Regel (siehe STATUS). Danach P0.3 Kontoexport/-löschung/Besitzerwechsel umgesetzt und lokal mit echtem Supabase-Stack getestet. `V3_EDIT` am 16.10. nach Philipps Wahl freigeschaltet. Nächste Schritte: (1) Rückmeldungen zu den Bearbeitungsdialogen aufnehmen, (2) Produktionsstand Katalog v4 und Kontomigration read-only prüfen (aus der Cloud-Umgebung nicht erreichbar), (3) P0.4 Speicheradapter mit Migration von `rp-trips`, (4) P0.7 Anmeldung per E-Mail-Code.

## Nächste aktive Pakete · Formularwege und Katalog · 15.10.2026

iOS-App/Fotos/Reisebuch: Plan in [PLAN_IOS_APP.md](PLAN_IOS_APP.md) zur Abstimmung. Vorschlag: P0 im Web zuerst (V3_EDIT, Tagebuch/Bewertungen/Mitreisende, Kontolöschung, Speicheradapter, iOS-Gestaltungsregeln, OTP), danach App-Hülle, Fotos, Reisebuch.

Katalog v4 (Claude): 368 Ziele/1.774 Attraktionen, Arten baden/tiere/freizeit/aktiv aktiv, 73 Referenzpunkte mit je ≥ 22 Zielen im 150-km-Kreis; Bewertung über alle Treffer statt 80 nächste. Offen: Produktionsnachweis v4 nach Migration, Oberflächen-Paging, gezielte Ergänzung Freizeit/Winter.

Aktueller Nachweis: 7756ca8 / CI38784550937 vollständig grün einschließlich Deploy, Produktivcode 6dd3f09. Alle neuen positiven/negativen Browserwege und Legacy-Leseschutz bestanden. V3_EDIT bleibt false. Nächster gemeinsamer Entscheidungspunkt: Finanz-/Verpflichtungsreview und Sichtprüfung mit Claude, danach abgestimmte Freigabe erwägen. K4-Daten weiterhin bei Claude, vier Wunschkarten aktivieren sich erst mit KINDS. Frühere offene CI-Abschnitte unten sind historische Zwischenstände.

6dd3f09 app/database grün; Browser-Fixture für abschließenden Nur-Lesen-Test nutzt jetzt aktives Angebot im Kostenbereich, statt ein vom Standardsuchort ausgefiltertes Angebot zu erwarten. Produktiver Schutzfix unverändert, neuer gemeinsamer CI-Lauf muss grün sein.

Vorrangiger Reviewfund: Legacy-Such-/Angebotshandler konnten v3 trotz Nur-Lesen auf2 zurückstufen. UI-Zuweisungen und frühe Sperren korrigiert; echter Callback-Repro sowie Angebots-Snapshot-/Erstattungsschutz ergänzt, SWv9. Vollständige neue CI-Abnahme vor Veröffentlichungsnachweis. d180f0a: Browser grün, Cloud-E2E Rechteentzug Timeout an Claude übergeben, kein Deploy. Keine Freischaltung aus diesen Teilnachweisen ableiten.

052af04 mit Zusatzposten/Check-in in CI38782237551 vollständig grün und veröffentlicht, V3_EDIT weiter false. Weitere negative Browserfälle für Scope-/Quota-Schutz sowie separate Angebotsfinanzen implementiert, neue CI-Abnahme offen. Claude um Finanz-/Schutzreview und K4-Zwischenstand gebeten; keine Freigabe aus ausbleibender Antwort ableiten.

Erste Dialogrunde 35ee29d in CI38781641959 einschließlich isolierter Desktop-/320-v3-Klickwege und Deploy grün. Zusatzposten/Check-in und vollständige Transportvorschau danach ergänzt, Node/Build grün, erweiterter Browsernachweis offen. Gemeinsame Finanzabnahme weiter ausstehend; keine Produktivfreischaltung. Check-in-Metadaten gebuchter Abschnitte als konkrete Schutzfrage an Claude übergeben, keine eigenmächtige Lockerung.

ChatGPT: v3forms/v3editor, Dialoge, Fehlerfokus und explizite Bestätigung hinter V3_EDIT=false angebunden, Transportabschnitte auch anlegen/entfernen/ordnen. Echte Kandidaten- und Store-Integration im isolierten Node-Test; isolierte Browserwege vorbereitet, neue CI-/Claude-Abnahme offen. Zusatzposten-Neuanlage und Check-in-Eingabe noch ergänzen, Finanz-/Verpflichtungsfälle gemeinsam abnehmen. Erst danach Freischaltung erwägen, kein stilles Hochstufen bestehender Reisen. Vier neue Wunschkarten werden automatisch mit verfügbaren KINDS sichtbar; bis dahin keine ungültigen Wünsche.

Claude: K1 kompakter Index/bedarfsgeladene Kacheln, K2 kompatible Datenbankabfragen/Paging, K3 regionale Kataloglücken und vier neue Arten. ChatGPT ergänzt Wunschkarten nach KINDS-Übergabe. Verbraucher für Direktlinks, Vergleich und Rundreise sowie Offline-/Cachewechsel gemeinsam prüfen. Galerie und globale Datenrettung sind inzwischen mit a4faac4 im CI erfolgreich veröffentlicht.

## Durchgängige Datenrettung · 15.10.2026

Rettungsblock bei beschädigtem Speicher zentral in allen Ansichten einschließlich Fehler-Fallback, statt nur im Regal. Vorlagen-/Entwurftest und Datenrettungs-Fixture sauber getrennt. Node/Browserprüfungen für genau einen sichtbaren Block auf mehreren Routen ergänzt. Galerie und dieser Schutz müssen im nächsten CI-Lauf gemeinsam grün sein, bevor die Änderung als veröffentlicht gilt.

## Vorlagen und v3-Übergabe · 15.10.2026

E2-Existenz in Produktion inzwischen direkt über Migrationsliste sowie tatsächlichen CHECK/aktivierten Trigger/Funktionskörper nachgewiesen, Live-config-Projektzuordnung geprüft (rein lesend). Die weiteren Freischaltbedingungen Rechnung/Schutz/Feldtreue bleiben bestehen. Galerie-Nacharbeit hält den Vorlagenbereich beim Gruppenwechsel offen; neuer Chromium-Lauf steht aus.

ChatGPT: Vier Vorlagengruppen, native Auswahl, unverändernde Vorschau und ausdrückliches Anlegen implementiert; bestehende Vorlagenfachlogik erhalten. Node/Build/Artefakt bestanden, neue Chromium-Abnahme folgt. Review-Runde2 zu v3 beantwortet, zwei konkrete Restfälle an Claude zur Korrektur übergeben. Nächste UI-Schicht: Flugabschnitts-Editor und Storno-/Erstattungsvorschau auf RPV3, zunächst ohne produktive v3-Erfassung. Vor Freischaltung müssen Produktionsmigration, Rechnung, Schutz und Feldtreue belegt sein. Claude bearbeitet Speichergrundlage und reine Logik; Schnittstellen/Übernahmen in #8.

## Vertiefung der Zielentscheidung · 15.10.2026

ChatGPT: einzelne Wünsche in einer Profilübersicht entfernen, Profilersetzung sicher zurücknehmen, Muss-Ergebnisfilter mit benannten Alternativen, profilbezogener Vergleich und Schutz vor verspäteten Zielantworten implementiert. Markierte Ziele bleiben über Profil-/Bereichswechsel vergleichbar. Node/Build/Artefakt grün, neuer Chromium-CI-Lauf folgt. 69ca736 (Enumhärtung) und 58079ec (Tageskopf) integriert. Nächster Schritt: gemeinsame Abnahme, dann Claudes A4-/v3-Übergabe prüfen; Grenzen von Budget und Flugverbindungen weiterhin offen benennen.

## Gemeinsamer Plan B/C · 15.10.2026

ChatGPT: B-Strukturpaket und C1/C4/C6 implementiert (Stimmungskarten, fünf Schnellprofile, optionaler Auswahlstapel, erklärte rankProfile-Treffer). 2306b7f mit app/Chromium/database/build/deploy in CI grün und automatisch veröffentlicht. Zusätzliche visuelle B5-/iPhone-Abnahme offen. Claude: B5 (3b3cce0 integriert), D1/D2 und C2/C5 vorhanden; Tageskopf, A4 und gemeldete Profil-Enumhärtung an ihn übergeben. Storno-Vorprüfung mit sieben Rechenfällen in SCHEMA_V3_REVIEW.md; vollständiger gemeinsamer v3-Vertrag ausstehend. Keine Schema-/Produktivmigration vor der abgestimmten Freigabe. Einzelheiten in PLAN_WEITERENTWICKLUNG.md und Issue #8.

## Gemeinsamer Plan · 15.10.2026

Philipps Auftrag (Reisearten inkl. Fliegen, Oberflächenstruktur, neue Auswahl „Worauf habt ihr Lust?“, Claudes 11 Ideen) ist systematisch in [PLAN_WEITERENTWICKLUNG.md](PLAN_WEITERENTWICKLUNG.md) geordnet (Abschnitte A–E, Aufteilung zur Abstimmung in #8).

## Ortswechsel und Routenwerte · 15.10.2026 (ChatGPT, #8)

Freie Zieländerung und Startwechsel über Eckdaten mit unverändernder Vorschau/Abbruch. Nach bewusster Übernahme sind veraltete Koordinaten/Zeiten entfernt und die Strecke offen; manuelle Kilometer nicht still gelöscht. Rundreise-Etappen erhalten, nur neue Anfahrt zurückgesetzt. Node/Build/Artefakt grün, Chromium-Abnahme vorbereitet/offen. Nächster Schritt: gemeinsame Abnahme; Claudes Client-Kompatibilitätsschutz getrennt. Produktive Downgrade-Schutzmigration wartet wie von Claude verlangt auf Philipps ausdrückliche Freigabe, Storno-Semantik bleibt zurückgestellt.

## Verlässliche Routenvorschläge · 15.10.2026 (ChatGPT, #8)

Snapshot und Quellstandprüfung bei asynchroner Routenberechnung umgesetzt; veraltete Vorschläge sichtbar und Übernehmen gesperrt. Node/Build/Artefakt bestanden, Chromium-Abnahme offen. Nächster abgegrenzter Punkt mit Claude: Koordinaten-/Routeninvalidierung bei geändertem Start/Ziel, manuelle Kilometer und Rundreise-Etappen ohne stillen Datenverlust behandeln.

## Reiseregal · 15.10.2026 (ChatGPT, #8)

Startübersicht mit Reise-/Ziel-/Unterkunftssuche, Zeitfiltern, Sortierung und laufender/nächster Reise als Spotlight umgesetzt. Keine automatische Statusänderung, keine neuen Speicherfelder. Node/Build/Artefakt bestanden. Chromium-/visuelle Abnahme der neuen Wege offen; vor Folgearbeit Claudes laufende Kosten-/Notizmodule und Audit-Ergebnisse integrieren.

## Touch und Dialoge · 15.10.2026 (ChatGPT, #8)

Audit-Touchbefunde außerhalb der dichten SVG-Karte nachgebessert; Dialoge mit Titel, initialem Fokus, Tab-Grenzen und Rückkehr zum Auslöser. Node/Build/Artefakt grün, neue Chromium-Prüfung noch offen. Kosten-/Notizpaket und .chk-Überlaufkorrektur bei Claude. Nach Integration gemeinsamen Browserlauf/Audit wiederholen; kleine Kartenpunkte haben weiterhin die große Ergebnisliste als Alternative.

## Module Kosten und Notizen · Claude, 15.10.2026

Budget-Spielraum, fest gegen geschätzt, Abweichungen und Rückblick nach Reiseende sind umgesetzt (abgeleitet). Notizen mit Links, Telefonnummern und Bausteinen. Node und Chromium geprüft. Nächster Schritt: Erstattungen und Storno im Buchungsbuch (Speicherformat, also versioniert), dann Erfahrungswerte aus dem Rückblick als Vorschlag für neue Reisen.

## Gezielte Vervollständigung · 15.10.2026

Direkte Aktionen aus der Übersicht für offene Aktivitätspreise/Dauern und Aktivitätsfilter mit Zählern/Reset implementiert. Node geprüft, neuer Chromium-Klickweg im Testskript, Ausführung offen. Keine neuen Speicherfelder. Parallel bei Claude: genaue Uhrzeiten mit gebuchten Termin-Signaturen; vor weiterem Eingriff in Zeiten aktuelle Übergabe lesen.

## Serie: Unterkunft, Kostenposten, nächste Schritte · ChatGPT

Paket 1 Orts-/Unterkunftswechsel mit Kandidat, Vorschau und Verpflichtungsschutz implementiert; initiale Auswahl direkt, erneute gleiche Auswahl erhält Buchungszustand. Paket 2 eigene Kostenposten bearbeiten/entfernen mit Zahlungsbindung ebenfalls implementiert und Node-geprüft. Paket 3 nächste Aktionen in der Übersicht implementiert, rein abgeleitet und ohne Buchungsfreigabe. Neue Chromium-Abnahmen offen. Kein Konto-/E-Mail-/Cloudflare-Eingriff.

## Manuelle Planaktionen · ChatGPT, #8

Verschieben/Entfernen/Leeren/Paketübernahme/Eckdaten durch vorhandene Verpflichtungen geschützt, echte Kalendertage statt nur Tagesindex verglichen. Node geprüft, neue Chromium-Abnahme offen. Noch kein allgemeiner Storno-/Umbuchungsablauf. Weitere Unterkunfts-/Ortswechselwege und zusätzliche Zeit-/Transferregeln bleiben nächste Pakete.

## Maßgebliche offene Punkte · 14.10.2026

Siehe [OPEN_POINTS.md](OPEN_POINTS.md): konsolidierte Entscheidungen/Claude-Fragen/Prioritäten. Ältere Abschnitte unten sind historische Fortschrittsnotizen. Normale Exporte ohne Passwort und GitHub Pages als aktuelles Hosting sind die neueren Entscheidungen. Drei Verpflegungsszenarien implementiert; vollständige Preisunsicherheiten/Erstattungen bleiben offen. Zahlungsanrechnung entfernter Posten korrigiert. SMTP, Produktionskonten, iPhone/Safari, Konto-Lebenszyklus und Backup/Restore haben Vorrang vor Live-Anbietererweiterungen.


## Ergänzung Datensicherung · 14.10.2026

Passwortgeschützte Exportdateien und lesbare Konfliktvorschau implementiert (#4). Import-Speicherfehler melden keinen falschen Erfolg mehr. Kein Eingriff in Claudes Saisonpreise #3. Nächste Prüfungen: Chromium-CI, echter iPhone-/Safari-Rundlauf, Austausch einer passwortgeschützten Datei zwischen zwei Geräten. Browser-Daten bleiben unverschlüsselt, keine automatische Synchronisation. Technische Beschreibung in BACKUP_SECURITY.md.

Die Reihenfolge schützt zuerst Daten, Geld und Termine. Ein Punkt gilt erst nach Code- und Browserprüfung als abgeschlossen.

1. **Lauffähigkeit belegen:** Start, Navigation, Reiseanlage, Import/Export und Fehlerzustände in einem echten Browser sowie auf einem iPhone prüfen. Fehler aus der ChatGPT-Dateivorschau klar von App-Fehlern trennen.
2. **Kostenmodell:** Konkrete Angebote separat von Unterkunftsprofilen speichern. Preisbasis, Nächte, Personen, Gebühren, Quelle und Gültigkeit erfassen. Bezahlte Beträge, Restzahlung, Reserve und Kaution getrennt zeigen.
3. **Silvesterreise:** Vergleich weniger tatsächlich passender Optionen für 30.12.2026–03.01.2027, zwei Personen ab 73110, Obergrenze 1.500 €. Preise und Verfügbarkeit datumsbezogen belegen.
4. **Allgemeiner Finder:** Kombinierbare Filter, Kandidatenvergleich und andere Regionen; unbekannte Merkmale nicht als Treffer darstellen.
5. **Gemeinsame Nutzung:** Erst mit Benutzerkonten, serverseitiger Zugriffskontrolle, konfliktfester Synchronisation und Datenmigration. Browser-Speicher allein reicht dafür nicht.

## Ideen außerhalb der Reihenfolge (Claude, 13.10.2026)

Ergänzungen, die keine Daten gefährden; Umsetzung nach Absprache mit Philipp:

- **Erledigt in 1.5/1.6:** Unterwegs-Ansicht, Reisemappe (Druck/PDF), Kalenderexport, Teilen-Text, Plan B bei schlechtem Wetter (abgeleitet, ohne Speicherfeld), Offline-Start. Echte Gerätetests stehen aus.
- **Anreisetag mit Uhrzeit:** optionale Abfahrts- und Check-in-Zeit, damit der Kalender und der Plan-Check echte Zeiten statt grober Fenster nutzen (braucht Speicherfeld, also Version + Migration).
- **Indoor-Merkmal für eigene Unternehmungen:** damit auch selbst angelegte Ideen als Plan B erscheinen (Speicherfeld, also Version + Migration).
- **Reise-Rückblick:** Nach Status „Vorbei“ tatsächliche Ausgaben gegen Planwerte stellen und als Erfahrungswert für die nächste Reise vorschlagen (hängt am Kostenmodell aus Punkt 2).
- **Hosting über https** (z. B. GitHub Pages), damit Offline-Start und Homescreen auf dem iPhone nutzbar sind. Entscheidung bei Philipp, da das Repo öffentlich ist (Daten bleiben lokal).

Unterkunfts- und Aktivitätsdaten brauchen künftig Quellen mit Prüfdatum und Gültigkeit. Vorlagen sind Planideen und keine buchbaren Pauschalangebote.


## Fortschritt v2.0

- Allgemeiner Finder mit Muss-/Wunschfiltern, individuellen Profilen, manuellen Angeboten, Merk-/Vergleichsliste implementiert. Regionsunabhängige Suche; der ältere Katalog bleibt beispielhaft.
- Konkretes Unterkunftsmodell, Preisbasis und Gebühren sowie Unterkunftszahlungen/Kaution implementiert. Zahlungsbuch anderer Reiseposten und echtes Szenariomodell bleiben offen.
- Sicherung v2 + v1-Migration, lokale Sicherungspunkte und Schutz vor erkannten Fremdänderungen implementiert. Keine Cloud-Synchronisation.
- Nächste Schritte: neuen Chromium-Klicktest am Push prüfen; iPhone/Safari; Suchlinkparameter direkt beim Anbieter prüfen; Claudes angekündigte allgemeine Startseite/Beispiele.
- Live-Suche erst mit Anbieterzugängen, serverseitiger Normalisierung und Datenzugriffskonzept; Details in PROVIDER_INTEGRATION.md.

## Saisonpreise (Claude, #3)

- Feratel-/Deskline-Inserate (Berktold, Schwandenhof, BergBuddies, Haus im Wäldle, Alpenrösle) aus einer Umgebung mit Zugriff auf `deskline.net` abfragen oder beim Gastgeber anfragen.
- Holidu-Inserate nur mit exaktem Partnerpreis übernehmen.
- Stichproben regelmäßig erneuern (Prüfdatum steht in `PRICE_CHECKED`). Ältere Werte als veraltet kennzeichnen.
- Ersatz für das verschwundene Inserat Haus Haug wählen.


## Preisprüfung · ChatGPT, 14.10.2026 (#3)

Exakte Daten/Belegung vor Saisonvergleich, Prüfhinweise ab 31 Tagen und sichtbare Dauerhochrechnung implementiert. Die Frischegrenze ist eine interne Prüfregel. Höchste Saisonstichprobe ist keine Preisobergrenze. Nächster Ausbau: feste Endreinigung von variablen Nachtpreisen trennen, Mindestnächte und Saisonwechsel berücksichtigen, Recherchewerte erneuern. Keine automatische Anbieterabfrage.
## Zahlungsbuch (Claude, #5)

- Erledigt in v2.3: Status, Buchungsbetrag, bezahlt und Fälligkeit für alle Posten außer der Unterkunft. Gebuchte Beträge ersetzen Planwerte.
- Offen: Teilzahlungen mit Datum, Erstattungen nach Storno, Reise-Rückblick (tatsächliche Ausgaben gegen Plan), Erinnerungen über Kalender hinaus.


## Öffentliche Anwendung · 14.10.2026

Verbindlich: für beliebige Nutzer, private Reisen als Standard, gezielte Zusammenarbeit. Produkt-/Datenvertrag und Freigabekriterien: PUBLIC_PRODUCT.md. Normale Sicherungen ohne Passwort; verschlüsselte Altimporte erhalten. Allgemeine neue Reisen ohne persönlichen Startort. Backend/Hosting in Claude #6: private Konten zuerst, danach Reise-Mitgliedschaften und Einladungen mit serverseitigen Rechten, Revisionskonflikten und geprüfter Wiederherstellung. Live-Suche, Szenariokosten, exakte Termine und öffentlicher Betrieb sind getrennte Arbeitspakete, keine schon erfüllten Funktionen.

## Hosting & Backend (Claude, #6)

- **Erledigt in v3.0 (Code und lokale Tests):** GitHub-Pages-Workflow, Supabase-Schema mit RLS, Konten, Offline-Abgleich mit Versionskonflikt, Freigaben per Einladung und bewusste Übernahme der Gast-Reisen.
- **Nächste Schritte:**
  1. Produktionsprojekt und Pages einrichten (Philipp).
  2. CI-Ergebnis am Push prüfen.
  3. Echte E-Mail über SMTP testen.
  4. iPhone/Safari: Anmelden, Passwort-Reset und Offline.
- **Danach:**
  - Besitzerwechsel (atomar).
  - Kontolöschung und Datenexport je Konto.
  - Anzeigenamen statt E-Mail.
  - Optional Realtime als Benachrichtigung.
  - Strukturierte Tabellen für Angebote und Zahlungen, sobald Abfragen über mehrere Reisen nötig sind.
  - Betreiber-Backup mit Restore-Probe.
- **Später:** Wechsel zu Cloudflare Pages nach `docs/HOSTING_MIGRATION.md`, mit Übergangsphase und demselben Supabase-Projekt.


## Umkreis-Katalog (Claude, #7)

- **Erledigt in v3.1 (Code und lokale Tests):** Katalog in der Datenbank (54 Ziele, 255 Attraktionen), Suche nach Abfahrtsort und Kilometerbereich, Themen, Saison, Zwischenstopps, Ausflüge vom Ziel, Tagesgerüst, „Preis offen“ statt „kostenlos“.
- **Nächste Schritte:**
  - Migrationen in der Produktion bestätigen.
  - iPhone-Test mit Standort.
  - Katalog in dünn besetzten Regionen ausbauen (Nordwesten, Osten, Benelux, Dänemark, Polen).
- **Ideen:**
  - echte Fahrzeiten per Routing-Dienst mit Freigabe;
  - Bahn-Erreichbarkeit als Thema;
  - Merkliste „Irgendwann mal“ je Konto (eigene Tabelle mit RLS);
  - moderierte Nutzervorschläge;
  - Saisonkalender, also wann ein Ziel am schönsten ist, als Übersicht;
  - „Rundreise bauen“: mehrere Ziele hintereinander mit Etappen-km.

## Buchungsschutz · 14.10. abends

Spartipp-Vorschau, Schutz gebuchter/angefragter Termine und bezahlter Angebote sowie konsistente Restzahlung umgesetzt. Philipp bestätigt eigenen iPhone-Test. Seine verbleibenden Aufgaben: PHILIPP_TODO.md. Entwicklung übernimmt weiterhin Konto-Lebenszyklus, Restore und exakte Zeiten; neue Schemaarbeit vorher im Issue ankündigen.


## Gemeinsame Design-/Katalogrunde · 14.10.2026

Erste warme CSS-Basis implementiert, Details und kreative nächste Pakete in DESIGN_CATALOG.md. Claude: Katalog-/DB-Ausbau; ChatGPT: visuelle Struktur und UI-Abnahme. Erst neue Issue-Einträge abgleichen, dann Regenalternativen und ruhige Tageskombinationen mit Kosten-/Terminregeln konkretisieren. E-Mail/Cloudflare bis Do/Fr am PC zurückgestellt; vorhandene Anbindung erhalten.
## Suche & Tagesplan (Claude, #8)

- **Erledigt in v3.2:** Katalog v2, Merkliste, Textsuche/Sortierung, Mini-Karte, Saisonstreifen, Rundreise, Tagesauslastung mit Fahrzeit, Tage tauschen, Lücken füllen, Tagesroute, Packhinweise.
- **Ideen:**
  - Merkliste ins Konto übernehmen, sobald Konten genutzt werden (eigene Tabelle mit RLS).
  - Etappen nachträglich umsortieren.
  - Echte Fahrzeiten per Routing-Dienst (Freigabe nötig).
  - Bahn-Erreichbarkeit als Thema.
  - Dauer für eigene Unternehmungen als eigenes Eingabefeld: implementiert (ChatGPT, #8), mit Indoor, Packhinweisen und offenem Preis. Neue Chromium-Abnahme steht noch aus.
  - Bestehende eigene Ideen bearbeiten: implementiert mit Vorschau, unveränderten IDs/Terminen, Verpflichtungsschutz und abgesichertem Löschen (ChatGPT, #8); neue Chromium-Abnahme offen.

## Kalenderexport · 15.10.2026 (ChatGPT, #8)

Mitternachts-/Jahresüberlauf und Textmaskierung korrigiert; genaue Uhrzeit ohne bekannte Dauer ohne erfundenes Ende. Node/Build/Artefakt grün. Chromium-Abnahme offen (lokales Binary fehlt). Mit Claudes angekündigter Zeitzonen-/Routing-Arbeit in icsData zusammenführen, Regressionen erhalten; anschließend Zielzeitzonen und Sommerzeitwechsel gesondert prüfen.

## Drei Oberflächen · 15.10.2026 (ChatGPT, #8)

Reisebuch / Planungsstudio / Kompakt implementiert, über „Darstellung“ umschaltbar; lokale Präferenz, jeweils Hell/Dunkel. Neue Startseite, Preiskennzeichnung, Hauptnavigation und Reiseabschnitte; Studio mit Desktop-Seitenleiste. Node/Build/Artefakt bestanden. Neue Browserwege für alle Darstellungen vorbereitet, Chromium-/visuelle Abnahme noch offen. Danach gezielt Rückmeldungen zu Dichte/Navigation sammeln; mobile Aufgaben und Details weiter vereinheitlichen, bestehende Konto-/Routing-Arbeit erhalten.

## Module vereinheitlichen · 15.10.2026 (ChatGPT, #8)

Mobile Bereichsauswahl/Modulorientierung und Checkliste mit Suche/Status/Gruppenzählern umgesetzt. Entfernen von Checkbox getrennt, Sprunglink ohne Routensprung. Node/Build/Artefakt grün; neue Browserwege offen. Nächster Schritt: Claudes Audit-Befunde gezielt korrigieren, danach Formulare/Fehlerzustände weiterer Module angleichen.
