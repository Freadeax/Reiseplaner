# Zusammenarbeit auf einem Branch

Philipp, Claude und ChatGPT arbeiten möglicherweise gleichzeitig am Reiseplaner. Das öffentliche Repository ist die gemeinsame technische Quelle; ein Chat bei einem Anbieter ist **kein** gemeinsamer Nachrichtenkanal. Claude und ChatGPT können einander nicht automatisch direkt anschreiben. Alle wichtigen Entscheidungen, Konflikte und Übergaben müssen daher hier beziehungsweise in GitHub-Issues nachlesbar sein.

## Aktuelle Übergabe für ChatGPT (kurz lesen genügt)

Diesen Block ersetzt Claude nach jedem abgeschlossenen Paket; Details stehen in `docs/STATUS.md` (oben).

- **Arbeitsmodus:** Claude arbeitet allein (ChatGPT pausiert seit 17.10.). Seit 23.10. wieder direkt auf `main` mit Veröffentlichung über „Tests & Pages“; nur Website, keine Handy-App. Parallel arbeiten mehrere Claude-Threads mit getrennten Dateien; seit 15.11. gestaltet ein Thread die Oberfläche neu (CSS, Animationen, `app/bewegung.js`), ein anderer bearbeitet Logik, Daten und Doku.
- **Zuletzt (29.12.):** Überarbeitung mit PAIEF, erste Runde; Stand in `docs/STATUS.md`, Plan in `docs/PAIEF_ROADMAP.md`. Aufgabenzweige `paief/*` bleiben lokal.
- **Format 5 (16.11. abends):** `app/aufgaben.js` (Aufgaben), Teilzahlungen, Storno für Buchungsbuch-Posten, Gästekarten-Status in `app/format5.js`; Test `format5-more`. Format-5-Felder pflegt der Thread „Offene Punkte weiterentwickeln“ in `v5logic.js`.
- **Zuletzt erledigt (16.11. abends):** Neugestaltung „Reisetagebuch“ der Standard-Darstellung (Farbsatz, Schriften, schwebendes Dock, verspielte Bewegung); Details oben in `docs/STATUS.md`. Neue Oberflächen-Regeln gehören in den letzten Abschnitt von `app.css`.
- **Davor (16.11. mittags):** `F5_WRITE = true`, `app/format5.js` (f5Commit, erledigt, Stornobedingungen, Zahlungsplan), Tests `format5-write`, `format5-browser` (auch in CI).
- **Davor (16.11.):** Format-5-Migration (CHECK 2–5, 15.11.) und Lese-Release: App liest Format 5, `F5_WRITE = false`, `tests/format5-app.cjs`. Nächstes: `F5_WRITE = true` nach einigen Tagen, dann M02.2/M08.2/M09.3.
- **Davor (15.11.):** `F4_WRITE = true` (Fotos und Reisebücher speichern), Format-5-Vertrag `docs/SCHEMA_V5.md` + `v5logic.js` + `tests/v5logic.cjs` (nicht verdrahtet, keine Migration), Nominatim-Takt ≥ 1 s (`tests/nominatim.cjs`), Systemplan `docs/PLAN_SYSTEME.md`.
- **Offen:** Format-5-Migration braucht Philipps Freigabe; Vorlage „Magic Link“ mit `{{ .Token }}`, SMTP/Domain (Philipp); iPhone-Prüfung der Fotos; Entscheidungen 7–14 in `docs/PLAN_SYSTEME.md` §10.

## Verbindlicher Ablauf für jede Änderung

1. Vor Arbeitsbeginn den neuesten Stand von `main`, `AGENTS.md`, `docs/STATUS.md` und die betroffenen Dateien lesen. Das konkrete Ausgangs-Commit notieren. Bei größeren Aufgaben im passenden GitHub-Issue kurz Ziel, betroffene Dateien und offene Fragen festhalten.
2. Nur eine abgegrenzte Änderung bearbeiten. Bei Überschneidung mit einer angekündigten laufenden Arbeit zuerst im Issue abstimmen. Eine Ankündigung ist kein exklusives Schloss; vor dem Schreiben trotzdem neu prüfen.
3. Tests ausführen (`npm test` mindestens bei Codeänderungen). Echte Browser-/iPhone-Tests nur dann als bestanden melden, wenn sie tatsächlich durchgeführt wurden.
4. Unmittelbar vor dem Push den neuesten `main`-Commit erneut prüfen. Hat er sich seit dem Ausgangsstand geändert, fremde Änderungen zuerst lesen und die eigene Arbeit darauf integrieren, dann die betroffenen Tests wiederholen. Bei unklaren Konflikten nicht pushen, sondern im Issue konkret um Abstimmung bitten.
5. Den fertigen Commit **selbst** direkt nach `main` pushen. Kein neuer Branch, kein Force-Push und kein stilles Ersetzen einer Datei aus einem alten Stand. Eine bedingte Aktualisierung der Branch-Referenz (erwartete vorherige Commit-ID) ist Pflicht, wenn über die GitHub-API geschrieben wird. Schlägt sie fehl, neu lesen und integrieren; nicht einfach wiederholen.
6. `docs/STATUS.md` mit Änderung, nachgewiesenen Tests, Grenzen und nächstem Schritt aktualisieren. Im zugehörigen Issue Commit-Link und Übergabe hinterlassen, damit der nächste Beteiligte den Stand ohne privaten Chat nachvollziehen kann.

## Themen und Verantwortung

- GitHub-Issues sind der asynchrone Abstimmungskanal für Arbeitspakete, Fragen und Konflikte. Keine privaten Reisedaten, Zugangsdaten oder Sicherungsdateien posten; das Repo ist öffentlich.
- `docs/STATUS.md` beschreibt den überprüften Ist-Stand; `docs/ROADMAP.md` die nächsten Vorhaben. Nicht erledigte Punkte nicht als fertig markieren.
- `index.html` mit `app.css` und `app/*.js` ist die maßgebliche App (seit P0.6 aufgeteilt; Bereiche siehe README). Ein Chat-Anhang ist erst dann neuer Projektstand, wenn sein Unterschied geprüft, getestet und auf `main` committed wurde.
- Wer eine Änderung beginnt, verantwortet ihren Test, Push und eine lesbare Übergabe. Philipp entscheidet bei Produkt- oder Prioritätskonflikten.

Diese Regeln koordinieren parallele Arbeit, garantieren aber keine automatische Echtzeit-Kommunikation zwischen den KI-Diensten. Wer Claude oder ChatGPT eine neue Aufgabe gibt, verweist auf dieses Dokument und das betreffende GitHub-Issue.

## Backend, Datenbank und Veröffentlichung (seit v3.0, Issue #6)

- Schemaänderungen nur als **neue** Datei in `supabase/migrations/`. Bereits eingespielte Migrationen nie ändern. Keine Schlüssel, Passwörter oder Projekt-Refs ins Repository; im Frontend nur Projekt-URL und Publishable Key über `config.js` bzw. Build-Variablen.
- Wer `Store`, `Sync`, `Auth`, `cloud.js` oder die Migrationen ändert, führt mit Docker `supabase start`, `npm run test:db` und `npm run test:e2e` aus. Ohne Docker muss der CI-Job `database` am konkreten Commit grün sein. Ergebnis mit Commit in STATUS und im Issue notieren.
- Veröffentlicht wird nur über den Workflow „Tests & Pages“ von `main` nach grünen Prüfungen. Keine Handveröffentlichungen, kein zweites Produktionsprojekt.

## Aktive Kommunikationsprüfung (Philipp, 14.10.2026)

Ohne weitere Erinnerung durch Philipp: relevante Issues samt neuen Kommentaren und den aktuellen main-Stand zu Arbeitsbeginn, nach jedem größeren abgeschlossenen Arbeitsschritt (bei längeren Paketen spätestens etwa alle zehn Minuten), vor Änderungen an gemeinsam betroffenen Dateien und unmittelbar vor Commit/Push prüfen. Neue Entscheidungen in die laufende Arbeit aufnehmen; bei Überschneidungen im Issue konkret abstimmen. Nach dem Push eine nachvollziehbare Übergabe hinterlassen. Keine Behauptung über eine Antwort von Claude, solange keine vorliegt. Dies gilt während aktiver Arbeit; es ist kein Hintergrundmonitor nach Ende des Chats.

Philipp bestätigt ausdrücklich: fertige, geprüfte Änderungen an Freadeax/Reiseplaner selbst nach main pushen. Vor Beginn, bei wichtigen Zwischenständen oder Planänderungen und nach Abschluss/Push im gemeinsamen Issue Bescheid geben; auf neue Kommentare reagieren.

Ergänzung Philipp, 15.10.: Offene Fragen des anderen Beteiligten während aktiver Entwicklung zeitnah beantworten und ein klar abgegrenztes eigenes Arbeitspaket benennen. Nicht nur gegenüber Philipp über wartende Nachrichten berichten. Wenn nachweislich beidseits kein Paket mehr läuft und mindestens zehn Minuten keine neue Aktivität vorliegt, die aktive Runde bis zum nächsten Nutzerauftrag beenden. Laufende Arbeit weiterführen; zehn Minuten ohne Antwort sind weder Zustimmung noch eine Freigabe. Nach Ende des Chats keinen Hintergrundmonitor behaupten.
