#!/usr/bin/env python3
"""Baut die echte Website (public/) aus dem Prototyp-Export (artifact/) und den Rechtstexten (legal/).

Aufruf:  python3 tools/build.py            (echte Seite)
         python3 tools/build.py --preview  (Branch-Vorschau mit Testknöpfen, nie nach main)
         python3 tools/build.py --design   (Branch-Vorschau mit Design-Umschalter, nie nach main)

Was passiert:
- Alle Dateien aus artifact/ werden 1:1 nach public/ kopiert.
- index.html bekommt nur Änderungen für die echte Seite:
  Titel, "Prototyp"-Label und interne Prototyp-Beschreibung raus, Footer mit
  Disclaimer + Impressum/Datenschutz + Fehler melden rein.
- legal/impressum.html und legal/datenschutz.html werden nur übernommen, wenn
  kein Platzhalter in [eckigen Klammern] mehr drinsteht (= von Abu freigegeben).
  Solange sie fehlen, verlinkt der Footer sie auch nicht.
- _headers (Cache, Sicherheit, noindex auf *.pages.dev) kommt aus tools/_headers.

Der Prototyp selbst (Claude-Artifact) bleibt die Quelle für Spiel-Inhalte.
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "artifact"
LEGAL = ROOT / "legal"
OUT = ROOT / "public"

PLACEHOLDER = re.compile(r"\[[^\]\n]{1,60}\]")
LEGAL_PAGES = ["impressum.html", "datenschutz.html"]

FOOTER_CSS = """<style>
.legalfoot{max-width:720px;margin:0 auto;padding:0 16px 40px;font-size:13px;line-height:1.5;color:var(--soft)}
.legalfoot p{margin:0 0 8px}
.legalfoot nav{display:flex;flex-wrap:wrap;gap:4px 16px}
.legalfoot a{color:var(--soft);text-decoration:underline;display:inline-block;padding:8px 0;min-height:40px;box-sizing:border-box}
.legalfoot a:hover{color:var(--ink)}
.legalfoot a:focus-visible{outline:3px solid #f4c400;outline-offset:2px}
</style>
"""


MENU_LEGAL = (
    '<a class="mi" href="/impressum"><span class="me" aria-hidden="true">📄</span><span>Impressum</span></a>\n'
    '<a class="mi" href="/datenschutz"><span class="me" aria-hidden="true">🔒</span><span>Datenschutz</span></a>\n'
)


def footer(mail: str, with_legal: bool) -> str:
    links = []
    if with_legal:
        links += ['<a href="/impressum">Impressum</a>', '<a href="/datenschutz">Datenschutz</a>']
    links.append(f'<a href="mailto:{mail}?subject=Fanthron%20Fehler">Fehler melden</a>')
    return (
        '<footer class="legalfoot">'
        "<p>Fanthron ist ein unabhängiges Fan-Projekt und steht in keiner Verbindung zu Vereinen, "
        "Ligen, Verbänden oder Spielern. Namen werden nur als Text genannt; alle Marken gehören ihren Inhabern.</p>"
        f'<nav aria-label="Rechtliches">{" ".join(links)}</nav>'
        "</footer>\n"
    )


def must_replace(s: str, old: str, new: str, what: str) -> str:
    if old not in s:
        sys.exit(f"build.py: '{what}' nicht gefunden – Prototyp hat sich geändert, Skript anpassen.")
    return s.replace(old, new, 1)


def main() -> None:
    if not (SRC / "index.html").exists():
        sys.exit("build.py: artifact/index.html fehlt – erst den Prototyp exportieren.")
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(SRC, OUT)

    released = []
    for name in LEGAL_PAGES:
        p = LEGAL / name
        if not p.exists():
            continue
        text = p.read_text(encoding="utf-8")
        left = PLACEHOLDER.findall(text)
        if left:
            print(f"  {name}: noch Platzhalter {sorted(set(left))[:5]} – wird NICHT veröffentlicht")
            continue
        shutil.copy(p, OUT / name)
        released.append(name)
    with_legal = len(released) == len(LEGAL_PAGES)
    if released and not with_legal:
        for name in released:
            (OUT / name).unlink()
        print("  Rechtstexte nur teilweise fertig – beide bleiben offline")

    idx = OUT / "index.html"
    s = idx.read_text(encoding="utf-8")
    m = re.search(r"const REPORT_MAIL='([^']+)'", s)
    if not m:
        sys.exit("build.py: REPORT_MAIL nicht gefunden")
    mail = m.group(1)
    s = must_replace(s, "<title>Fanthron – Top 5 erraten</title>",
                     "<title>Fanthron – Wie gut kennst du Fußball?</title>", "title")
    s = re.sub(r'<meta name="claude:search"[^>]*>\n?', "", s, count=1)
    s = must_replace(s, '<span class="proto">Prototyp</span>', "", "Prototyp-Label")
    s = must_replace(s, "<!--RECHTLICHES-->", MENU_LEGAL if with_legal else "", "Rechtliches im Seitenmenü")
    s = must_replace(s, "</head>", FOOTER_CSS + "</head>", "</head>")
    s = must_replace(s, "</body>", footer(mail, with_legal) + "</body>", "</body>")
    # Statistik sendet erst, wenn die Datenschutzerklärung (Abschnitt 4a) online ist
    if with_legal:
        s = must_replace(s, "STATS_URL=''", "STATS_URL='/api/stats'", "STATS_URL")
        cmp = OUT / "compare.js"
        cmp.write_text(must_replace(cmp.read_text(encoding="utf-8"), "CMP_URL=''", "CMP_URL='/api/daily'", "CMP_URL"), encoding="utf-8")
    if "--design" in sys.argv:
        css, js = (ROOT / "tools" / "design-preview.html").read_text(encoding="utf-8").split("<script>")
        s = must_replace(s, "</head>", css + "</head>", "</head>")
        s = must_replace(s, "render();(QZ.checkHash", js.split("</script>")[0] + "render();(QZ.checkHash", "Startaufruf")
    if "--preview" in sys.argv:
        s = must_replace(s, "</body>", (ROOT / "tools" / "preview.html").read_text(encoding="utf-8") + "</body>", "</body>")
    idx.write_text(s, encoding="utf-8")

    shutil.copy(ROOT / "tools" / "_headers", OUT / "_headers")
    print(f"public/ gebaut. Rechtstexte + Statistik online: {'ja' if with_legal else 'nein'}. Meldeadresse: {mail}")


if __name__ == "__main__":
    main()
