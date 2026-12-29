# Einzelroadmaps (PAIEF) · Stand 29.12.2026

Ausgangslagen am 29.12.2026 am Code oder in Chromium geprüft, außer es steht „Vermutung“ oder „laut“ dabei. Kein iPhone-Test.

## A1 Prüfungen schnell und datumsfest
**Erledigt am 29.12.2026 mit commit 2594130.**

**Prio P1, Risiko niedrig.** Nutzen: Eine Korrektur kommt am selben Tag online, statt an einem alten Testdatum hängen zu bleiben.

**Ausgangslage:** Am 29.12.2026 war `tests/format5-more.cjs` seit dem 11.12. rot. Eine Probe mit verschobener Uhr zeigte fünf weitere Dateien, die ab Januar bzw. Juli 2027 rot geworden wären.

1. **Testuhr.** `tests/uhr.cjs` verschiebt Date im Prozess und in jedem vm-Kontext. Abnahme: ein übergebenes, schon verschobenes Date wird nicht doppelt verschoben.
2. **Paralleler Lauf.** `scripts/test.mjs` findet alle Node-Tests selbst. Abnahme: dieselben 70 Dateien wie vorher, Exit 1 bei jedem Fehler.
3. **Lauf in der Zukunft.** `npm run test:zukunft` in der CI. Abnahme: grün für 20.01.2027, 01.07.2027 und 29.02.2028.

**Ums Eck:**
- Voraussetzungen: keine, weil nur Testcode betroffen ist.
- Folgen: neue Testdateien laufen von selbst mit; Namen auf `browser.cjs` bleiben ausgenommen.
- Randfälle: mehrere Uhren bauen gleichzeitig nach `public/`: Runden laufen deshalb nacheinander.
- Scheitern: CI wird rot; Rückweg ist der vorige Eintrag `test` in `package.json`.
- Gegenprobe: wären alle Tests ohne Datum, bräuchte es keine Uhr; das ist bei Reisen mit festem Zeitraum nicht so.
- Betroffene: keine, weil nichts an der App geändert wurde.
- Danach: Browser- und Cloud-Tests haben noch keinen Lauf in der Zukunft (siehe B4).

**Risiken:** Die fünf festgestellten Tests ignorieren die verschobene Uhr. Gegenmittel: Grund steht als Kommentar in der Zeile.
**Nicht enthalten:** Browser-Klicktest, Datenbanktests.
**Fertig, wenn** beide Läufe in „Tests & Pages“ grün sind.

## A2 Öffnungszeiten sind keine Dauer
**Erledigt am 29.12.2026 mit commit f3f4d9d.**

**Prio P1, Risiko niedrig.** Nutzen: Der Tagesplan warnt nur, wenn ein Tag wirklich zu voll ist.

**Ausgangslage:** `actHours` las „10–22 Uhr“ als 10 Stunden. Die Beispielreise meldete am 31.12. 20 statt 7 Stunden Programm; drei Tage in zwei Paketen waren betroffen.

1. **Dauer nur aus Zahlen.** `hours` zählt nur als Zahl, sonst gilt `dur`. Abnahme: Silvester-Beispiel 7 Std., kein Paket überladen.

**Ums Eck:**
- Voraussetzungen: keine, weil keine gespeicherten Daten geändert werden.
- Folgen: Wege, Fixpunkte, Regenzwilling und „Als Nächstes“ rechnen mit denselben Werten und werden ruhiger.
- Randfälle: „Abend“ und „halber Tag“ bleiben unbekannt und zählen als „Dauer offen“; Zahl als Text aus alten Reisen zählt weiter.
- Scheitern: eine echte Überladung würde nicht gemeldet; ein Test mit sechs Stunden Zusatzprogramm deckt das ab.
- Gegenprobe: hätten alle Einträge eine eigene Dauer in Zahlen, wäre die Regel überflüssig; einfacher Weg für später.
- Betroffene: keine, weil niemand zustimmen muss.
- Danach: eigenes Feld `open` für Öffnungszeiten im Katalog trennt beides endgültig (mit D3).

**Risiken:** Bereiche wie „3–4 Std.“ zählen mit dem oberen Wert. Gegenmittel: so gewollt, vorsichtige Planung.
**Nicht enthalten:** Prüfung echter Öffnungszeiten beim Anbieter.
**Fertig, wenn** die Beispielreise keine Überladung mehr meldet.

## A3 Ein Budget-Urteil überall
**Erledigt am 29.12.2026 mit commit 6a9775e.**

**Prio P1, Risiko mittel.** Nutzen: Man sieht auf einen Blick, ob das Budget sicher reicht oder nur rechnerisch.

**Ausgangslage:** Überblick und Budgetbalken zeigten „38 € übrig“ in Grün, obwohl vier Angaben offen waren. Die Projektregel verbietet eine sichere Aussage bei offenen Pflichtkosten.

1. **Gemeinsames Urteil.** `budgetUrteil(t)` nutzt `cost`, `openCosts` und `RPV5.budgetVerdict`. Abnahme: bei offenen Angaben nie grün, immer in Worten.
2. **Alle Anzeigen anschließen.** Überblick, Budgetblock, Fußleiste. Abnahme: gleiche Zahl offener Angaben an allen drei Stellen.

**Ums Eck:**
- Voraussetzungen: keine, weil die Rechenregel schon in Format 5 vorhanden war.
- Folgen: Paketpreise sind nicht mehr grün; A4 macht offene Angaben abschließbar.
- Randfälle: kein Budget, genau am Budget, Cent-Beträge, Budget als Text, über Budget mit offenen Angaben.
- Scheitern: Summen dürften sich ändern; der Test vergleicht mit `cost(t)`.
- Gegenprobe: wenn nie etwas offen wäre, reichte die Summe; derzeit ist bei jeder Autoreise etwas offen (A4).
- Betroffene: Philipp sieht am Handy andere Farben als bisher.
- Danach: neue Anzeigen müssen `budgetUrteil` nutzen statt selbst zu vergleichen.

**Risiken:** Dauerhaft gelbe Anzeige stumpft ab. Gegenmittel: A4.
**Nicht enthalten:** Änderung der Kostenrechnung selbst.
**Fertig, wenn** alle drei Stellen dasselbe Urteil zeigen.

## A4 Offene Angaben abschließen können
**Erledigt am 29.12.2026 mit commit defad97.** Urteil von Philipp steht aus.

**Prio P1, Risiko hoch.** Nutzen: Wer Parken, Maut und Gebühren geklärt hat, bekommt ein klares „im Budget“.

**Ausgangslage:** Am Code geprüft: `openCosts` hängt bei jeder Autoreise „Parken und gegebenenfalls Maut prüfen“ an, ohne Weg zum Abschließen. Eine Autoreise kann damit nie „im Budget“ sein.

1. **Prüfpunkte mit Kennung.** Parken, Gebühren, Strecke, Verleih, Kurs, Skipass. Abnahme: fehlende Preise und fehlende Unterkunft bekommen keine Kennung und sind nicht abhakbar.
2. **Vorhandenes Feld nutzen.** Speicherung in `deadlineAck`, kein neues Feld und keine Migration. Abnahme: `validateExtras` und bestehende Fristen bleiben unverändert.
3. **Klären.** Betrag wird ein eigener Kostenposten, sonst ausdrücklich „keine zusätzlichen Kosten“. Abnahme: 0 € und unklare Eingaben werden abgelehnt.
4. **Wieder öffnen.** Wechsel von Ort, Unterkunft, Zeitraum oder Personen. Abnahme: Rechenfall je Auslöser in `tests/klaeren.cjs`.

**Ums Eck:**
- Voraussetzungen: Reise in Format 5; ältere Reisen fragen vorher nach der Umstellung.
- Folgen: „Als Nächstes“, Szenarien und Mappe zählen weniger offene Punkte.
- Randfälle: Posten später gelöscht, Variante der Reise, zwei Geräte, Leserecht, Tausenderpunkt im Betrag.
- Scheitern: ein Punkt gilt fälschlich als geklärt; „Wieder öffnen“ steht direkt daneben.
- Gegenprobe: ein normaler Kostenposten allein genügt nicht, weil „es fällt nichts an“ dann nicht ausdrückbar wäre.
- Betroffene: Mitreisende mit Bearbeitungsrecht; Leser sehen nur den Stand.
- Danach: Neue Prüfpunkte brauchen Titel und Stand in `openCostItems`.

**Risiken:** Unbekanntes wird aus Bequemlichkeit abgehakt. Gegenmittel: eigene Aussage mit Datum, nie ein stiller Nullbetrag.
**Nicht enthalten:** automatische Preisabfrage für Parken oder Maut.
**Fertig, wenn** eine geklärte Autoreise „im Budget“ zeigt und nach einem Ortswechsel wieder „nicht sicher“.

## A5 Teilzahlungen für alle Posten
**Prio P2, Risiko hoch.** Nutzen: Anzahlung und Rest für Kurs oder Flug stehen mit Datum an einem Ort.

**Ausgangslage:** Laut `docs/STATUS.md` gibt es datierte Teilzahlungen nur für das aktive Unterkunftsangebot; im Buchungsbuch ist „bezahlt“ eine einzige Summe.

1. **Schreibweg.** `ledger[key].payments` ist in `v5logic.js` schon beschrieben und wird geprüft; es fehlt das Speichern aus der Oberfläche. Abnahme: Summe entspricht `paid` auf den Cent.
2. **Eingabe.** Dasselbe Blatt wie bei der Unterkunft. Abnahme: bisherige Summe wird mit Datum als erste Zahlung übernommen.
3. **Fristen.** Offene Raten erscheinen in „Als Nächstes“. Abnahme: keine doppelte Frist neben `pay:`.

**Ums Eck:**
- Voraussetzungen: keine Datenänderung, weil das Feld in Format 5 vorhanden ist.
- Folgen: Aufteilung unter Mitreisenden und Rückblick lesen die Zahlungen.
- Randfälle: Erstattung, Überzahlung, stornierter Posten, Zahlung durch andere Person.
- Scheitern: Summe weicht ab; der Schreibweg lehnt das ab, nichts wird gespeichert.
- Gegenprobe: wenn fast alle Posten auf einmal bezahlt werden, genügt ein Datum je Posten.
- Betroffene: Mitreisende mit Bearbeitungsrecht.
- Danach: ein gemeinsamer Zahlungsteil für Angebot und Buchungsbuch.

**Risiken:** Doppelzählung mit Ausgaben unterwegs. Gegenmittel: bestehende Regel „geplanter Posten“ mitprüfen.
**Nicht enthalten:** Zahlungen auslösen.
**Fertig, wenn** ein Kurs mit Anzahlung und Rest richtig in Kosten und Fristen steht.

## A6 Gebuchte Unterkunft läuft nicht ab
**Erledigt am 29.12.2026 mit commit 5798f91.**

**Prio P1, Risiko mittel.** Nutzen: Wer gebucht hat, wird nicht aufgefordert, das Angebot erneut zu prüfen.

**Ausgangslage:** Beim Test von A4 aufgefallen: `offerCurrent` verglich „gültig bis“ auch bei gebuchten Angeboten. Nach Ablauf der Angebotsfrist galt die gebuchte Unterkunft als „abgelaufen“ und als offene Angabe.

1. **Gültigkeit nur bis zur Buchung.** Abnahme: gebucht und nicht storniert läuft nicht ab; ungebucht schon; falsche Daten oder Personen bleiben gemeldet.

**Ums Eck:**
- Voraussetzungen: keine, weil „gebucht“ schon erfasst wird.
- Folgen: eine offene Angabe weniger im Budget-Urteil und in „Als Nächstes“.
- Randfälle: storniert, bezahlt aber nicht gebucht, Zeitraum nach der Buchung geändert.
- Scheitern: eine fehlende Buchung bliebe unbemerkt; der Status steht weiter an der Unterkunft.
- Gegenprobe: ließe sich das Feld beim Buchen leeren? Dann ginge die Angabe verloren.
- Betroffene: keine, weil sich nur eine Warnung ändert.
- Danach: dieselbe Frage bei „Verfügbarkeit unbestätigt“ für gebuchte Angebote prüfen.

**Risiken:** Falsch gesetztes „gebucht“. Gegenmittel: Buchungsstatus bleibt sichtbar und änderbar.
**Nicht enthalten:** Prüfung beim Anbieter.
**Fertig, wenn** eine gebuchte Unterkunft nach Ablauf der Frist keine Warnung mehr auslöst.

## B1 Entdecken am Handy kürzen
**Erledigt am 29.12.2026 mit commit de59005.**

**Prio P2, Risiko niedrig.** Nutzen: Am Handy sind es wenige Eingaben bis zu passenden Zielen.

**Ausgangslage:** Gemessen bei 390 × 844: 7,3 Bildschirmhöhen, davon über vier mit 16 einzelnen Auswahlfeldern.

1. **Ebenen.** Einzelwünsche und Rahmen starten zugeklappt mit Zusammenfassung. Abnahme: höchstens 4 Bildschirmhöhen; gemessen 3,5.

**Ums Eck:**
- Voraussetzungen: keine, weil die Ebenen-Funktion vorhanden war.
- Folgen: Klicktest öffnet die Ebenen ausdrücklich.
- Randfälle: gesetzte Wünsche bei zugeklappter Ebene, 320 px, Kartenstapel, Neuladen.
- Scheitern: jemand findet die Einzelwünsche nicht; die Zusammenfassung nennt Themen und Anzahl.
- Gegenprobe: wenn fast alle nur Schnellprofile nutzen, könnten die Einzelwünsche ganz auf ein Blatt.
- Betroffene: keine, weil kein Ablauf entfällt.
- Danach: Suchblock nach dem Ergebnis ebenfalls einklappen, falls die Trefferliste am Handy zu tief liegt.

**Risiken:** Weniger sichtbare Möglichkeiten. Gegenmittel: Zustand bleibt je Browser gemerkt.
**Nicht enthalten:** Änderung der Bewertung von Zielen.
**Fertig, wenn** die Seite ohne Ergebnis höchstens vier Bildschirmhöhen hat.

## B2 „Heute“ ab drei Tagen vorher
**Erledigt am 29.12.2026 mit commit fc187a6.**

**Prio P2, Risiko niedrig.** Nutzen: Vor der Abfahrt stehen offene Punkte und der Anreisetag auf einer Seite.

**Ausgangslage:** Am Code geprüft: „Heute“ war bis zum ersten Reisetag leer und fehlte in der Navigation.

1. **Vorabend-Ansicht.** Resttage, „Als Nächstes“, Anreisetag, Schnellzugriffe. Abnahme: ab drei Tagen vorher, laufende Reise unverändert.

**Ums Eck:**
- Voraussetzungen: feste Reisedaten.
- Folgen: Navigation zeigt „Heute“ früher.
- Randfälle: mehrere Reisen, Tagesausflug, Reise ohne Datum, Tageswechsel um Mitternacht.
- Scheitern: falscher Tag wegen Zeitzone; vorhandene Tageslogik wird weiter genutzt.
- Gegenprobe: wenn der Überblick genügt, wäre die Seite doppelt; sie fasst aber Anreisetag und Offenes zusammen.
- Betroffene: keine, weil nur Vorhandenes angezeigt wird.
- Danach: Wetter für den Anreisetag auf Knopfdruck ergänzen.

**Risiken:** Zu viele Punkte am Vorabend. Gegenmittel: nur die wichtigsten offen, Rest zugeklappt.
**Nicht enthalten:** Benachrichtigungen aufs Handy.
**Fertig, wenn** am Vorabend kein Leerzustand mehr erscheint.

## B3 Unterkunft am Handy kürzen
**Erledigt am 29.12.2026 mit commit eb0e7fb.**

**Prio P2, Risiko mittel.** Nutzen: Am Handy ist sofort klar, welche Unterkunft gewählt ist und was als Nächstes zu tun ist.

**Ausgangslage:** Gemessen bei 390 × 844 mit der Beispielreise: 11 Bildschirmhöhen, der längste Bereich der App.

1. **Gewählt zuerst.** Gewählte Unterkunft offen, Alternativen in einer Ebene; ohne Auswahl die drei günstigsten. Abnahme: 4,4 Bildschirmhöhen mit, 5,3 ohne Auswahl.
2. **Angebote vor Filtern.** Vergleich erst ab dem ersten Angebot; Suche, Filter und Sicherung in Ebenen mit Zusammenfassung. Abnahme: Preisgrenze und aktive Filter stehen in der Zusammenfassung.
3. **Arten als Liste zum Aufklappen.** Abnahme: der Knopf „Unterkunftsarten ansehen“ öffnet sie.

**Ums Eck:**
- Voraussetzungen: keine Datenänderung, weil nur die Anordnung wechselt.
- Folgen: erzwungen offene Ebenen werden nirgends mehr als Wunsch gemerkt.
- Randfälle: ohne Ort, ohne Angebot, gebuchtes Angebot, Reise ohne Katalog, alle Filter aktiv, nicht mehr auffindbares Inserat.
- Scheitern: gebuchte Angaben werden übersehen; der Stand ganz oben nennt sie immer.
- Gegenprobe: eine eigene Unterseite für die Suche wäre auch möglich, kostet aber einen Weg mehr.
- Betroffene: Philipp beurteilt die neue Anordnung am Handy.
- Danach: Angebotskarte selbst ist noch lang; `stayQuote` später als normales Angebot führen.

**Risiken:** Versteckte Möglichkeiten. Gegenmittel: jede Ebene nennt Inhalt und Anzahl, Test zählt alle Wege.
**Nicht enthalten:** neue Anbieter oder Live-Preise.
**Fertig, wenn** der Bereich höchstens fünf Bildschirmhöhen mit gewählter Unterkunft hat und der Klicktest grün ist.

## B4 Oberflächenprüfung und Klicktest schnell
**Erledigt am 29.12.2026 mit commit 043faff (Prüfung) und 775725e (Klicktest).**

**Prio P2, Risiko niedrig.** Nutzen: Fehler bei Kontrast, Beschriftung und Tippflächen fallen vor der Veröffentlichung auf.

**Ausgangslage:** `npm run audit:ui` war nach 115 Sekunden nicht fertig und erreichte die Reisebereiche am Handy nicht. Der Klicktest lief in 47 Teilen nacheinander, auf GitHub acht Minuten.

1. **Audit parallel.** Vier Größen und Farbschemata, drei Darstellungen, 16 Ansichten, alle Ebenen aufgeklappt. Abnahme: unter 30 Sekunden, jede nicht erreichte Ansicht ist ein Befund.
2. **Befunde behoben.** Textfelder ohne Typ mit 44 px, Reisename beschriftet. Abnahme: 0 Befunde.
3. **Klicktest parallel.** `TEILE` und `NUR` steuern den Lauf. Abnahme: 47 Teile in unter zwei Minuten im Container, absichtlicher Fehler ergibt Exit 1 mit Namen des Teils.

**Ums Eck:**
- Voraussetzungen: Playwright-Version der CI bleibt gepinnt.
- Folgen: jede neue Ansicht muss in die Liste der Prüfung.
- Randfälle: Schrift nicht geladen, Animation aktiv, Tippfehler in `NUR`, feste Leiste über dem Seitenende.
- Scheitern: unruhige Ergebnisse auf GitHub; `TEILE=1` stellt den alten Ablauf wieder her.
- Gegenprobe: wenn der Klicktest alles abdeckte, wäre die Prüfung doppelt; Kontrast misst er nicht.
- Betroffene: keine, weil nur Prüfungen betroffen sind.
- Danach: nach einer Woche grüner Läufe `continue-on-error` in der CI entfernen; Lauf mit späterer Uhr ergänzen.

**Risiken:** Rote Prüfung blockiert Veröffentlichungen. Gegenmittel: meldet zuerst nur.
**Nicht enthalten:** Test auf echtem iPhone.
**Fertig, wenn** beide Prüfungen in der CI laufen und grün sind.

## B5 Seitentitel und Farben der installierten App
**Erledigt am 29.12.2026 mit commit abb4d40.**

**Prio P3, Risiko niedrig.** Nutzen: Mehrere offene Tabs sind sofort unterscheidbar.

**Ausgangslage:** Am Code geprüft: `document.title` wurde nirgends gesetzt, alle Ansichten hießen gleich. `manifest.webmanifest` nannte noch #1E4D59.

1. **Titel je Ansicht.** Etwa „Kosten · Silvester im Schnee · Reiseplaner“. Abnahme: jeder Bereich hat einen eigenen Titel, auch die Fehleransicht.
2. **Farben.** Manifest nutzt dieselbe Farbe wie die Startseite. Abnahme: Vergleich im Test.

**Ums Eck:**
- Voraussetzungen: keine, weil Farben und Logo feststehen.
- Folgen: Startseite behält ihren Titel für Suchmaschinen.
- Randfälle: sehr langer Reisetitel, unbekannte Reise, Fehler beim Aufbau, Reiseart mit eigenem Bereichsnamen.
- Scheitern: altes Symbol bleibt auf dem Handy, bis man es neu ablegt.
- Gegenprobe: wenn kaum jemand mehrere Tabs nutzt, reichte der Reisename.
- Betroffene: wer den Rechner teilt: der Reisename steht im Verlauf.
- Danach: Symbolbild im neuen Stil gestalten; neue Ansichten brauchen einen Titel.

**Risiken:** Reisename im Browserverlauf. Gegenmittel: nur der Titel, nie Ort oder Datum.
**Nicht enthalten:** neues Symbolbild.
**Fertig, wenn** jeder Bereich seinen Titel trägt und das Manifest die neuen Farben nennt.

## C1 Varianten vergleichen und wählen
**Prio P2, Risiko hoch.** Nutzen: Wellness, Schnupperkurs oder günstige Ausflüge lassen sich fair vergleichen, bevor man bucht.

**Ausgangslage:** `variantCopy` legt Kopien ohne Buchungen an, das Feld `variant` ist in Format 5 vorhanden. Es fehlen Gruppe, Vergleich und Auswahl.

1. **Gruppe anlegen.** Kopie mit Name in derselben Gruppe. Abnahme: Quelle bleibt bis auf die Gruppenangabe unverändert.
2. **Vergleich.** Kosten, Offenes, Fahrzeit, Programm, Storno, Vor- und Nachteile. Abnahme: Rechenfälle V2 bis V4 der Modulplanung.
3. **Wählen mit Schutz.** Andere Varianten werden verworfen, bezahlte Beträge bleiben dort sichtbar. Abnahme: Rechenfälle V5 und V8.
4. **Regal.** Eine Sammelkarte je Gruppe. Abnahme: alle Varianten in zwei Schritten erreichbar.

**Ums Eck:**
- Voraussetzungen: Entscheidung, ob Varianten im Regal einzeln oder gesammelt stehen; Empfehlung gesammelt.
- Folgen: Regal, Suche, Sicherung und Rückblick müssen Gruppen kennen.
- Randfälle: nur eine Variante, verschiedene Personenzahl, zwei gewählt nach Abgleich, gelöschte Variante, geteilte Reise.
- Scheitern: eine Buchung geht in der verworfenen Fassung unter; Hinweis bleibt dauerhaft stehen.
- Gegenprobe: reicht der Angebotsvergleich? Er deckt nur die Unterkunft ab, nicht Programm und Anreise.
- Betroffene: Mitreisende sehen nur Varianten, die mit ihnen geteilt sind.
- Danach: Abstimmung über Varianten mit der vorhandenen Abstimmungsfunktion.

**Risiken:** Unfaire Rangfolge bei offenen Kosten. Gegenmittel: keine Rangfolge, solange etwas offen ist.
**Nicht enthalten:** Vorschläge von selbst erzeugen.
**Fertig, wenn** drei Fassungen der Silvesterreise verglichen und eine gewählt werden kann.

## D1 Sicherung durch den Betreiber
**Prio P1, Risiko hoch.** Nutzen: Gespeicherte Reisen überstehen auch einen Fehler auf dem Server.

**Ausgangslage:** Laut `docs/PLAN_SYSTEME.md` gibt es kein Betreiber-Backup und der Supabase-Free-Tarif sichert nicht automatisch. Den Tarif von heute habe ich nicht geprüft.

1. **Ablageort wählen.** Privater Speicher außerhalb des öffentlichen Repositorys. Abnahme: Entscheidung von Philipp dokumentiert.
2. **Sicherung automatisieren.** Wöchentlicher verschlüsselter Auszug. Abnahme: Datei liegt vor, enthält keine Zugangsdaten im Klartext.
3. **Wiederherstellung proben.** In eine leere lokale Datenbank. Abnahme: Anzahl der Reisen stimmt, Anmeldung und Rechte geprüft.

**Ums Eck:**
- Voraussetzungen: Zugang zu Speicher und Datenbank, den nur Philipp anlegen kann.
- Folgen: Datenschutztext muss Sicherungen und Löschfristen nennen.
- Randfälle: leere Datenbank, abgebrochener Auszug, gelöschtes Konto in alter Sicherung.
- Scheitern: eine fehlende Sicherung fällt nicht auf; deshalb Meldung bei Ausbleiben.
- Gegenprobe: wechselt das Projekt in einen Tarif mit Sicherung, genügt die Probe der Wiederherstellung.
- Betroffene: alle Konten.
- Danach: Probe vierteljährlich wiederholen.

**Risiken:** Sicherung gelangt an Fremde. Gegenmittel: verschlüsselt, Schlüssel getrennt, nie im Repository.
**Nicht enthalten:** Fotos, die bisher nur auf dem Gerät liegen.
**Fertig, wenn** eine Wiederherstellung nachweislich gelungen ist.

## D2 E-Mail-Versand an echte Nutzer
**Prio P1, Risiko hoch.** Nutzen: Menschen außerhalb des Projekts bekommen ihren Anmeldecode.

**Ausgangslage:** `docs/PHILIPP_TODO.md`: Domain, Absender und SMTP-Dienst fehlen. Ohne sie ist eine öffentliche Nutzung mit Konto nicht nachgewiesen.

1. **Domain und Absender festlegen.** Abnahme: Name steht in der Aufgabenliste.
2. **Dienst verbinden.** Zugangsdaten nur in Supabase. Abnahme: Testmail an eine fremde Adresse kommt an.
3. **Anmeldung abnehmen.** Neues Konto, Code, zweites Gerät, Reise teilen. Abnahme: Protokoll mit Datum.

**Ums Eck:**
- Voraussetzungen: Domain im Konto von Philipp.
- Folgen: öffentliche Adresse, Datenschutz- und Betreibertext werden nötig.
- Randfälle: Spamordner, abgelaufener Code, Tippfehler in der Adresse, viele Anfragen.
- Scheitern: Mails kommen nicht an; Gastnutzung funktioniert weiter.
- Gegenprobe: bleibt der Planer privat zu zweit, ist der Punkt unnötig.
- Betroffene: Philipp als Betreiber.
- Danach: Versandgrenzen und Kosten im Blick behalten.

**Risiken:** Zugangsdaten geraten ins Repository. Gegenmittel: nur im Supabase-Dashboard eintragen.
**Nicht enthalten:** Werbe- oder Erinnerungsmails.
**Fertig, wenn** ein fremdes Konto angelegt und eine Reise geteilt wurde.

## D3 Register in der Datenbank
**Prio P3, Risiko hoch.** Nutzen: Falsche oder fehlende Angaben lassen sich korrigieren, ohne eine neue Version zu veröffentlichen.

**Ausgangslage:** Das Unterkunftsregister ist eine Datei mit 16 Betrieben, der Katalog liegt in der Datenbank ohne Quelle je Feld. Philipp hat am 17.11. entschieden, dass das Register vorerst Datei bleibt.

1. **Quelle und Prüfdatum je Angabe.** Zuerst in der Datei. Abnahme: Prüfung lehnt Angaben ohne Quelle ab.
2. **Tabellen und Rechte.** Migration mit Änderungsverlauf. Abnahme: lokal geprüft, Freigabe vor der Produktion.
3. **Korrektur melden.** Formular mit Prüfung vor Übernahme. Abnahme: nichts erscheint ungeprüft.

**Ums Eck:**
- Voraussetzungen: neue Entscheidung zum Speicherort; D1 wegen Sicherung.
- Folgen: Suche, Karten und Unterkunft lesen aus einer Quelle.
- Randfälle: Dublette, geschlossener Betrieb, widersprüchliche Quellen, offline.
- Scheitern: falsche Übernahme; Verlauf erlaubt Rücknahme.
- Gegenprobe: bei wenigen Einträgen bleibt die Datei einfacher; Schwelle etwa 100 Betriebe.
- Betroffene: wer Einträge meldet, und Philipp als Prüfer.
- Danach: regelmäßige Nachprüfung nach den Frischegrenzen.

**Risiken:** Fremde Inhalte ohne Erlaubnis. Gegenmittel: nur Kennungen und eigene Texte.
**Nicht enthalten:** Preise und Verfügbarkeiten.
**Fertig, wenn** eine gemeldete Korrektur geprüft sichtbar wird.

## D4 Hilfe und Quellen
**Prio P3, Risiko niedrig.** Nutzen: Wer neu ist, findet Antworten in der App statt zu raten.

**Ausgangslage:** Vermutung nach Durchsicht der Navigation: Erklärungen stehen verstreut in den Bereichen, eine gemeinsame Hilfe- und Quellenseite gibt es nicht.

1. **Quellenseite.** OpenStreetMap, Open-Meteo, Katalog mit Lizenz und Prüfdatum. Abnahme: jede externe Quelle der App ist genannt.
2. **Kurze Hilfe.** Fünf Fragen: Speichern, Teilen, offene Kosten, offline, Handywechsel. Abnahme: von jeder Ansicht in zwei Schritten erreichbar.
3. **Betreiberangaben.** Erst nach Entscheidung von Philipp. Abnahme: keine erfundenen Rechtstexte.

**Ums Eck:**
- Voraussetzungen: Lizenzbedingungen der Dienste neu nachlesen.
- Folgen: Hinweistexte in den Bereichen können kürzer werden.
- Randfälle: offline, große Schrift, Vorlesehilfe.
- Scheitern: veraltete Angaben; Prüfdatum steht auf der Seite.
- Gegenprobe: wenn die Bereiche sich selbst erklären, genügt die Quellenseite.
- Betroffene: Philipp für Kontakt und Betreiber.
- Danach: bei jedem neuen Dienst ergänzen.

**Risiken:** Rechtliche Aussage ohne Prüfung. Gegenmittel: nur Tatsachen, Rechtstexte fachkundig prüfen lassen.
**Nicht enthalten:** Impressum oder Datenschutzerklärung ohne Freigabe.
**Fertig, wenn** Quellen und Hilfe in der App stehen.
