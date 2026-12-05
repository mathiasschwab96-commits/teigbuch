# Teigbuch – Pizza & Brot

Installierbare Web-App (PWA) für Teigrezepte mit Bäckerprozenten, mehrstufiger Teigführung,
Backplaner mit Timer und Backtagebuch. Läuft offline, ohne Server, ohne Konto. Alle Daten bleiben auf dem Handy.

## Funktionen

| Bereich | Was es kann |
|---|---|
| **Rezepte** | Vorlagen (Napoletana mit Biga, Poolish, Lievito Madre, NY Style, Sauerteigbrot, Croissants, Plunder, Brioche, Hefezopf, Marmorkuchen, Biskuit, Käsekuchen) oder leer starten. Editor in 7 Schritten (Kuchen: 5). |
| **Feingebäck** | Milch, Ei, Butter mit „wirksamer Flüssigkeit“. Ziehfett zum Tourieren (% vom Mehl, zählt zum Stückgewicht) mit Butterplatten-Größe und Schritt-Art „Tourieren“. |
| **Kuchen & Torten** | Zutaten in g, ml, Stk, EL, TL, Pck, Prise, aufgeteilt in Bestandteile. Backform im Rezept; Umrechnen auf jede Form (nach Fläche), Stückzahl oder Faktor. Abschaltbar. |
| **Teigberechnung** | Bäckerprozente. Hydration ⇄ Wassermenge und Öl % ⇄ g in beide Richtungen. Mehlmischungen, Verlustzuschlag, Menge nach Teiglingen oder nach Mehl. |
| **Temperaturen** | Pro Schritt eine Soll-Temperatur. Während des Backens lassen sich Teig- (nach dem Kneten), Raum- und Kühlschranktemperatur notieren; die Werte landen automatisch im Tagebuch. |
| **Vorteige** | Biga, Poolish, Sauerteig/Levain, Lievito Madre (fest, mit Madre-Anteil und -Hydration), eigener Vorteig. Mehrere Vorteige gleichzeitig möglich. Mehl und Wasser des Vorteigs werden automatisch vom Hauptteig abgezogen. |
| **Teigführung** | Schritte mit Dauer und Ort (RT / Kühlschrank / Warm / Ofen), z. B. Biga 2 h RT, dann 24 h Kühlschrank. Schritte können parallel laufen. Wiederholte Erinnerungen (Dehnen & Falten 4× alle 30 min). Ablauf-Vorschlag auf Knopfdruck. |
| **Backen planen** | Reiter „Jetzt · Backzeit · Startzeit“: sofort starten oder ab der Backzeit rückwärts rechnen. Warnt vor Schritten in der Nacht, und 🪄 passt die Kühlschrankzeiten automatisch an. Pro Backtag lassen sich Hydration und Menge ändern; Schritte ohne Dauer werden gemeldet („Typische Zeiten einsetzen“). |
| **Timer** | Countdown bis zum nächsten Schritt, Ton, Vibration und Benachrichtigung. Dazu „Erledigt“, ±15 min und die Zutaten des aktuellen Schritts zum Abhaken. Export in den Kalender (.ics) mit Alarm. Überfällige Schritte: „✓ War um … fertig“; ⋯ → „Backzeit verschieben“. Bis zum ersten erledigten Schritt lässt sich die Menge noch ändern (z. B. 8 → 6 Teiglinge). |
| **Meine Kulturen** | Anstellgut, Lievito Madre, LiCoLi, Hefewasser: Fütter-Rhythmus, Fälligkeits-Hinweis, Fütterungsprotokoll, Füttern-Rechner, wiederkehrende Kalender-Erinnerung, Auffrischen automatisch vor dem Backtag. Eigene Datenart (`cultures`) in Sicherung und Sync. |
| **Vorteige & Vorstufen** | Zusätzlich Dampfl, Pâte fermentée (mit Salz), Tangzhong, Yudane, Quellstück (aus Schrot, Saaten oder Altbrot); Mehlmischung im Vorteig; Flüssigkeit Wasser, Milch & Co. (Bier, Buttermilch …) oder gemischt; Zutaten im Vorteig (z. B. Panettone); mehrstufiger Sauerteig (vorige Stufe als Anstellgut). |
| **Meine Mehle** | Getreide × Art aus einem Katalog (AT/DE/IT-Typen mit Richtwerten, ⓘ-Einschätzungen, Mehl-Analyse für Mischungen, Wasser-Hinweis beim Mehltausch). Eigene Mehle mit Packungsangaben (W, Eiweiß, Wasseraufnahme, P/L, Fallzahl – alles freiwillig), Vorrat, Preis und MHD. Farbig hervorgehoben in Rezepten, Planer und beim Backen; die Werte fließen in Ampel, Hydrations-Vorschlag, Vorratsabzug, Kosten und Tagebuch-Auswertung ein. Eigene Datenart (`flours`) in Sicherung und Sync. |
| **Mehl-Ampel** | Prüft, ob das Mehl zu Hydration, Gärzeit (Backstärke W, auch im Vorteig), Roggenanteil und Anreicherung passt – 🟢/🟡/🔴 mit Grund und Tipp, live im Editor, auf der Rezeptseite und im Planer. |
| **Gärzeit & Hefe** | Im Planer Gärzeiten für einen Backtag ändern – die Hefe passt sich an (doppelte Zeit ≈ halbe Hefe). Rezept per Menü als Variante auf Sauerteig, Lievito Madre oder Hefe umstellen. |
| **Backprotokoll** | Pro Backtag: Schritte im Vergleich zum Rezept (tatsächlich, korrigierbar; „Zeiten ins Rezept“), Notiz, Foto und Teiggefühl je Schritt, „🎨 Anpassen“ der Mengen beim Backen (Übersicht Vorteig-/Gesamt-Hydration, Salz/Hefe, Teigmenge mit „Ausgleichen“-Knöpfen; Mehlsorte dazu/tauschen auch im Vorteig, Zutat dazu), „Ins Rezept“ / „Als Variante“, Vergleich zweier Backtage (nur Unterschiede). Parallele Schritte: Danach · Zusammen starten · Zusammen fertig. |
| **Tagebuch** | Bewertung mit Teilnoten (Pizza: Rand, Boden …; Brot: Kruste, Krume …). Die Parameter des Tages werden aus dem Backvorgang übernommen. Dazu Bedingungen, Fotos und „Nächstes Mal“. Diagramm Hydration gegen Bewertung, „So nochmal backen“ und „Ins Rezept übernehmen“. |
| **Fingertest** | Bei der Stückgare ein eigener Reiter „👆 Fingertest“: Die App ordnet den Teig nach Hydration im Verhältnis zum Mehl ein (fest · mittel · weich · sehr weich; Roggen ab 50 % mit eigener Anleitung) und berücksichtigt Kühlschrank, Vollkorn und Anreicherung. Drei Ergebnisse mit Skizze; „braucht noch“ verlängert den Timer, „bereit“ springt weiter. Das Ergebnis steht im Backprotokoll, beim nächsten Mal zeigt die App, wann der Teig bisher bereit war. |
| **Krumen-Analyse** | Im Tagebuch die Anschnittfläche fotografieren: Die App misst direkt auf dem Gerät (ohne Server) Offenheit und Gleichmäßigkeit der Poren (0–100), zeigt die erkannten Poren und gibt vorsichtige Hinweise. Über mehrere Backtage entsteht die Kurve „🔬 Krume im Verlauf“ mit „Wirkt es?“ (was sich geändert hat und wie sich die Krume verändert hat). Rechenlogik in `crumb.js`. |
| **Sauerteig** | Levain-Rechnung mit Anstellgut, Wassertemperatur-Rechner für die Zielteigtemperatur, Brot-Vorlage mit Autolyse und Stockgare mit Dehnen & Falten. |
| **Temperatur-Ausgleich** | Garzeiten bei Raumtemperatur und in der Gärbox passen sich der tatsächlichen Temperatur an (+4 °C ≈ 30 % kürzer). Die Temperatur kann vorab im Planer stehen oder während des Backens gemessen werden. Kühlschrankphasen bleiben unverändert. |
| **Teighände-Modus** | Große Ansicht mit riesigem Weiter-Knopf und „Rückgängig“ (8 s). Der Bildschirm bleibt an, Sprachansagen auf Deutsch. |
| **QR-Code** | Ein Rezept wird als QR-Code geteilt, komprimiert im #-Teil des Links, also ohne Server und ohne Fotos. Empfang über die Kamera-App, den In-App-Scanner (Android/Chrome) oder einen eingefügten Link. |
| **Geräte-Sync** | Optional über Supabase: Anmeldung per E-Mail-Code, Abgleich von Rezepten, Tagebuch und Fotos. Offline-first, bei Konflikten gewinnt die neuere Version. Einrichtung: **ANLEITUNG.txt**, Datenbank: `supabase-setup.sql`, Wecker: `.github/workflows/supabase-keepalive.yml`. |
| **Funktionen** | Alle Zusatzfunktionen lassen sich unter Einstellungen → Funktionen einzeln abschalten. |
| **Daten** | Fotos werden komprimiert gespeichert. Export als Sicherung (JSON inkl. Fotos) oder pro Rezept, Import mit Zusammenführen. Ein Hinweis erinnert, wenn die letzte Sicherung zu alt ist. |

## Aufs Handy bringen

Eine PWA braucht eine **HTTPS-Adresse**. Die App ist eine rein statische Seite, darum reicht kostenloses Hosting.
Es werden **keine** Rezeptdaten hochgeladen, nur der App-Code.

### Variante A: GitHub Pages (empfohlen, dauerhaft und kostenlos)
1. Auf github.com ein Konto anlegen und ein neues Repository erstellen, z. B. `teigbuch` (öffentlich).
2. **Add file → Upload files** wählen und den *Inhalt* dieses Ordners hochladen (`index.html`, `app.js`, … und den Ordner `icons`).
3. Unter **Settings → Pages** als Source „Deploy from a branch“ wählen, dann Branch `main` und `/ (root)`. Speichern.
4. Nach ca. 1 Minute läuft die App unter `https://<dein-name>.github.io/teigbuch/`.

### Variante B: Netlify Drop
Auf app.netlify.com/drop den Ordner `teigbuch` ins Browserfenster ziehen. Mit einem kostenlosen Konto bleibt die Adresse dauerhaft.

### Installieren
- **Android (Chrome):** Adresse öffnen, dann **⋮ → App installieren**. Danach Benachrichtigungen erlauben.
- **iPhone (Safari):** Adresse öffnen, dann **Teilen → Zum Home-Bildschirm**. Benachrichtigungen gibt es erst ab iOS 16.4 und nur in der installierten App.

### Updates
Geänderte Dateien neu hochladen und in `sw.js` die Versionsnummer in `CACHE` erhöhen.

## Grenzen und Lösungen

| Anforderung | Stand | Lösung |
|---|---|---|
| Push-Benachrichtigung bei **komplett geschlossener** App | Eine Web-App ohne Server kann keine Benachrichtigung zu einer festen Uhrzeit planen. Sie funktioniert, solange die App offen ist oder kurz im Hintergrund läuft. | **📅 In Kalender eintragen** legt jeden Schritt mit Alarm im Handy-Kalender an. Das ist zuverlässig, auch nach einem Neustart. Ausbaustufe 1: die App als echte Android/iOS-App verpacken (Capacitor + Local Notifications). Ausbaustufe 2: ein kleiner Push-Server. |
| Daten beim Handywechsel | Die Daten liegen lokal auf dem Gerät, ohne automatische Cloud. | **Sicherung exportieren**, z. B. in Google Drive oder iCloud, und auf dem neuen Gerät **Importieren**. Die App erinnert an fällige Sicherungen. **Gelöst:** Geräte-Sync über Supabase (siehe ANLEITUNG.txt). |
| Vorteig aus einem anderen Vorteig (z. B. 3-stufiger Roggensauer) | **Gelöst (2.2):** ab dem 2. Sauerteig „Anstellgut: Ganze Stufe …“. | – |

## Dauerhaft gültige Sicherungen
Jede Sicherung trägt eine Datenversion (`schema`, je Eintrag `v`). Beim Import, beim Geräte-Sync, beim QR-Empfang
und nach einem App-Update werden ältere Daten über `migrate.js` schrittweise auf den aktuellen Stand gebracht.
Nicht ableitbare neue Angaben fragt die App über „Angaben nachtragen“ (`#/fix`) ab. Unbekannte Felder aus neueren
Versionen bleiben erhalten. Prüfung: `tests/compat.html` (mit echten Sicherungen in `tests/fixtures/`).
Regeln für künftige Änderungen: **CLAUDE.md**.

## Technik
Vanilla JavaScript (ES-Module) ohne Abhängigkeiten. Speicher: IndexedDB. Offline über einen Service Worker.
Dateien: `index.html`, `styles.css`, `app.js` (Oberfläche), `calc.js` (Teigmathe, Kuchen-Umrechnung, Zeitplanung, Vorlagen), `db.js` (Speicher, Export), `migrate.js` (Datenversionen), `sync.js` (Supabase), `qr.js`, `extras.js` (Mehl-Bibliothek, Erfolge), `ki-import.js` (Rezept aus Bild/Link/Text per KI-Brücke), `sw.js`, `manifest.webmanifest`, `icons/`.
