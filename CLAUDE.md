# Teigbuch – Regeln für die Weiterentwicklung

Teigbuch ist eine offline-fähige PWA (Vanilla JS, ES-Module, IndexedDB, optionaler Supabase-Sync).
Nutzer-Anleitung: `ANLEITUNG.txt`. Überblick: `README.md`.

## Oberste Regel: Sicherungen und vorhandene Daten bleiben IMMER gültig

Der Nutzer hat ausdrücklich festgelegt: Jede Sicherungsdatei (und jeder Datenstand auf einem Gerät
oder in Supabase) muss mit jeder späteren App-Version weiter funktionieren. Braucht ein Update
zusätzliche Angaben, die sich nicht sicher ableiten lassen, wird der Nutzer danach gefragt –
es wird nichts geraten oder stillschweigend verworfen. Das gilt für **jedes** künftige Update.

### Pflicht-Checkliste bei jeder Änderung an gespeicherten Daten (Rezepte, Tagebuch, Fotos)
1. `migrate.js`: `SCHEMA` um 1 erhöhen und die Versionsgeschichte im Kopfkommentar ergänzen.
2. Migration „alte Version → neue Version“ in `RECIPE_MIGRATIONS` bzw. `LOG_MIGRATIONS` anlegen.
   - Nur ergänzen/umrechnen, nie Daten löschen.
   - Migrationen müssen **idempotent** sein (mehrfach ausführbar ohne Schaden).
3. Neuer Wert nicht sicher ableitbar → Feld leer lassen und eine Frage in `CHECKS` ergänzen.
   Die App zeigt dann „📝 … braucht noch eine Angabe“ und die Seite `#/fix`.
4. `calc.js` → `sanitizeRecipe`/`sanitizeLog`: neue Felder in die Listen `R_KEYS`/`L_KEYS`/`PF_KEYS`/
   `ST_KEYS` aufnehmen und bereinigen. Fehlende Pflichtangaben **nicht** mit Standardwerten füllen.
   Unbekannte Felder werden automatisch aufbewahrt (`keepUnknown`) – das nicht entfernen.
5. Felder niemals umbenennen oder entfernen ohne Migration.
6. Eine Sicherung der VORHERIGEN Version unter `tests/fixtures/` ablegen (Dateiname mit Format und
   App-Version) und `tests/compat.html` um Prüfungen dafür erweitern. Alte Fixtures nie löschen.
7. `tests/compat.html` im Browser öffnen (lokaler Server) – **alle Prüfungen müssen grün sein**.
8. Version erhöhen: `VERSION` in `app.js` und `CACHE` in `sw.js` (sonst bekommen Geräte das Update nicht).
9. `ANLEITUNG.txt` anpassen, wenn sich Bedienung oder Einrichtung ändert.

### Datenwege – alle Daten von außen laufen über `MG.importRecipe` / `MG.importLog`
- Sicherungsdatei (`db.importData` mit den Import-Funktionen aus `migrate.js`)
- QR-Link (`unpackRecipe`)
- Geräte-Sync (`sync.js` → `applyRow`)
- Daten auf dem Gerät nach einem Update (`migrateLocal` beim Start)

Neue Datenwege müssen denselben Weg nutzen.

### Weitere Hinweise
- Gespeicherte Einträge bekommen beim Speichern `v = max(SCHEMA, v)` – eine höhere Kennung aus einer
  neueren App-Version wird nie herabgesetzt.
- Supabase-Tabelle `items` speichert Einträge als JSON (`data`) – Formatänderungen brauchen dort keine
  SQL-Migration, solange obige Regeln eingehalten werden. Änderungen an `supabase-setup.sql` müssen
  mehrfach ausführbar bleiben.
- Nutzer-sichtbare Texte auf Deutsch; Benutzeroberfläche schlank halten (Zusatzinfos einklappbar).
- Zwei Rezept-Modelle (ab Schema 4): Pizza/Brot/Feingebäck/Sonstiges rechnen in Bäckerprozenten (`calc`),
  Kuchen (`category: 'cake'`) mit `parts` (Zutaten mit Einheit) und `pan` (Backform) über `calcCake`.
  In app.js immer `calcFor(r)` / `isCake(r)` verwenden; Backvorgänge erkennen Kuchen an `s.calc.kind === 'cake'`.
- Backvorgänge (`sessions`) liegen NUR auf dem Gerät (nicht in Sicherung/Sync). Was dauerhaft bleiben soll, kommt beim
  Tagebuch-Eintrag ins Backprotokoll `log.protocol` (Schema 5) – Mengen des Backtags immer über `sessCalc(s)` (inkl. „🎨 Anpassen“).
- „Meine Kulturen“ (Schema 6) sind eine eigene Datenart: IndexedDB-Speicher `cultures` (DB-Version 2), Sicherung `cultures`,
  Sync `kind: 'culture'` – immer über `MG.importCulture`. Der Sync sendet Kulturen in einer EIGENEN Anfrage, damit ein noch
  nicht aktualisiertes Supabase (Constraint `items_kind_check`) Rezepte/Tagebuch nicht blockiert.
- Vorteige ab Schema 8: `flours` (Mehlmischung, leer = eine Sorte über `flourName`; bei einer Mischung bleibt `flourName` = erste
  Sorte für ältere Apps) und `liquidName` ('' = Milch). Flüssigkeit/Zutaten im Vorteig kommen immer aus der gleichnamigen Zutat
  des Rezepts (`C.liquidIndex`). „🎨 Anpassen“: Vorteig-Mehl je Sorte (`flour` bzw. `fl0…`, dazu `a0…`), Hauptteig-Zutat dazu `_addX`.
- „Meine Mehle“ (Schema 9) sind eine eigene Datenart wie die Kulturen: IndexedDB `flours` (DB-Version 3), Sicherung `flours`,
  Sync `kind: 'flour'` in eigener Anfrage – immer über `MG.importFlour`. Rezepte verweisen nur per Name (`sameName`).
  Kennwerte sind freiwillig ('' = keine Angabe); `X.setMyFlours()` meldet sie an die Rechenlogik in extras.js.
- Mehl-Katalog (Schema 10): Meine Mehle haben `grain` (Getreide) + `type` (Art-ID aus `X.FLOUR_TYPES`, z. B. 'at-w700');
  `kind` bleibt für ältere Apps (`X.kindFor`). Richtwerte immer über `X.flourKind`/`X.flourProps` (gewählt → aus Namen → alte Sorte).
  Neue Arten nur ERGÄNZEN, IDs nie ändern (stehen in Sicherungen). Österreichische Typen (W480/W700/W1600) sind kein W-Wert (`X.wInName`).
- Backprotokoll ab Schema 11: Schritte haben optional `rec` (Dauer laut Rezept, null = nicht im Rezept) und `sid`
  (Rezept-Schritt-ID). Zeitvergleiche im Tagebuch IMMER gegen das Rezept (`protoRec`/`protoDelta(p, r)`), nie gegen `plan`.
  Ältere Einträge ohne `rec` → Rezeptschritt per ID bzw. eindeutigem Namen, sonst kein Vergleich.
- Backvorgang: laufender Schritt mit Reitern (`stepTabs`: Zutaten/Anpassen/Notieren, `S.bakeTab`); `adjBox`/`measBox`
  mit `bare = true` liefern den Inhalt ohne Aufklapp-Zeile.
- Schema 12 (2.8): Tagebuch `crumb` (Krumen-Messung oder null: open/even 0–100, por/big 0–1, d, grad, n, Ausschnitt x/y/s,
  photo, at – `C.sanitizeCrumb`); Backprotokoll-Schritte optional `poke: [{ r: 'under'|'ready'|'over', m: Minuten seit Start }]`.
  Krumen-Bildauswertung nur in `crumb.js` (reine Funktionen auf Graustufen, ohne Canvas testbar), Fingertest-Logik in
  `X.pokeContext` (extras.js). Beide Funktionen sind abschaltbar (`feat('poke')`, `feat('crumb')`).
- 2.9 „🎨 Anpassen“: Übersicht (`adjBox`) gegen das Rezept – Vorteig-Hydration `pfHyd`, Gesamt, Salz/Hefe, Teigmenge; Knöpfe
  `adjFix` (Vorteig `setPfHyd` / Gesamt `setStageHyd` in der Stufe aus `totalFixStage`) und `adjAlign`. Bereits gemischte Stufen
  (`stageMixed`) werden nie mehr verändert.
- 2.9 Menge vor dem Start (`feat('qtyLate')`): Backvorgang speichert `s.rp` (Rezept-Kopie beim Start, nur auf dem Gerät);
  `applyQty` rechnet `s.calc`, `s.ov.yield`, `s.adjust` (`scaleAdjust`) und den Mehlvorrat um. Ohne `s.rp` (Backvorgänge vor 2.9)
  nur, wenn das aktuelle Rezept noch dieselbe Rechnung ergibt (`qtyBase`).
- `finishStep` hakt offene Nebenher-Schritte vor einem erledigten Hauptschritt mit ab. `sessionEvents` meldet nichts für Schritte,
  deren Beginn noch mit der Uhr wandert (Vorgänger überfällig), und keinen Wecker für Schritte ohne Dauer.
- Planer-Änderungen (Gärzeiten `S.plan.dur`, Hefe-Faktor `C.yeastFit`) gelten nur für den Backtag und stecken danach in `s.calc`/`s.steps`.
- Textdateien unter Windows nie mit `Get-Content`/`Set-Content` ohne `-Encoding UTF8` umschreiben (PowerShell 5.1 zerstört sonst Umlaute).
