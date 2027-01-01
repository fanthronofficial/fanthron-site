# Fanthron – fanthron.de

Statische Website auf Cloudflare Pages. Kein Build-Schritt bei Cloudflare: `public/` wird fertig eingecheckt.

## Aufbau

| Ordner | Inhalt |
|---|---|
| `artifact/` | 1:1-Export des Prototyps (Claude-Artifact „Fanthron – Top 5 erraten“). Nicht von Hand ändern. |
| `artifact/secret.js`, `secret-data.js` | Geheimspieler der Woche. Daten neu erzeugen mit `tools/secret_build.py` (Klartext liegt in den Projektdateien, nicht im Repo). |
| `artifact/abzeichen.js` | Gezeichnete Abzeichen (SVG): Kronen, Thron, sechs Ränge. Genutzt von Flamme, Jubel und Geheimspieler. |
| `artifact/flamme.js` | Flamme mit Belohnungen, Frage des Tages (Plan ab 2.1.2027), Bonusliste, Legenden-Fragen. |
| `tools/preview.html` | Testknöpfe für Branch-Vorschauen (`build.py --preview`), nie nach `main` bauen. |
| `legal/` | Impressum und Datenschutz. Werden erst veröffentlicht, wenn keine `[Platzhalter]` mehr drin sind. |
| `tools/build.py` | Baut `public/` aus `artifact/` + `legal/` (Titel, Footer mit Disclaimer, Impressum-/Datenschutz-Links, Statistik-Adresse). |
| `tools/_headers` | Cache- und Sicherheits-Header, `noindex` für *.pages.dev. |
| `functions/api/stats.js` | Anonyme Opt-in-Statistik (Datenschutz 4a), speichert in D1 `fanthron-stats`. Aktiv erst mit Rechtstexten. |
| `tools/stats.sql` | Auswertungen (Spiele/Besuch, Teilen-Quote, D1/D7). |
| `public/` | Ergebnis, das Cloudflare ausliefert. |

## Neue Prototyp-Version veröffentlichen

1. Alle Dateien des Artifacts nach `artifact/` exportieren (gleiche Pfade).
2. `python3 tools/build.py`
3. Commit + Push auf `main` → Cloudflare veröffentlicht automatisch in ca. 1 Minute.

Bei Änderungen an Schriften oder Icons in `artifact/sw.js` die `VERSION` erhöhen.

## Live

- Cloudflare Pages Projekt `fanthron` (Git-verbunden, Branch `main`, Output `public`), Vorschau: https://fanthron.pages.dev
- Web Analytics im Pages-Projekt aktiv (Skript wird beim Ausliefern automatisch eingefügt).
- D1-Binding `STATS_DB` kommt aus `wrangler.toml`.
