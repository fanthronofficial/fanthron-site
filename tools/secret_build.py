#!/usr/bin/env python3
"""Erzeugt artifact/secret-data.js für den „Geheimspieler der Woche“.

Aufruf:  python3 tools/secret_build.py spieler.json

Die Klartext-Datei liegt NICHT im Repo (es ist öffentlich), sondern in den Projektdateien:
fanthron/geheimspieler/spieler.json. Die Daten werden nur verschleiert, damit man Namen
und kommende Hinweise nicht aus Versehen im Quelltext liest. Das ist kein echter Schutz.
"""
import base64
import json
import sys
from datetime import date, timedelta
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "artifact" / "secret-data.js"
KEY = b"fanthron"

rows = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
start = date.fromisoformat(rows[0]["w"])
assert start.weekday() == 0, "Start muss ein Montag sein"
out = []
for i, r in enumerate(rows):
    assert date.fromisoformat(r["w"]) == start + timedelta(weeks=i), f"Lücke bei {r['w']}"
    assert len(r["h"]) == 6 and len(r["s"]) >= 2, r["n"]
    assert r.get("e") and r.get("l"), f"Emoji (e) und Kartenspruch (l) fehlen: {r['n']}"
    raw = json.dumps([r["n"], r["a"], r["h"], r["s"], r["e"], r["l"]], ensure_ascii=False).encode()
    out.append(base64.b64encode(bytes(b ^ KEY[k % len(KEY)] for k, b in enumerate(raw))).decode())
OUT.write_text(
    "/* Erzeugt mit tools/secret_build.py – nicht von Hand ändern. Eine Zeile = eine Woche. */\n"
    f"window.FANTHRON_SECRET={{start:'{start}',weeks:[\n" + ",\n".join(f"'{x}'" for x in out) + "\n]};\n",
    encoding="utf-8")
print(f"{len(out)} Wochen, {start} bis {start + timedelta(weeks=len(out), days=-1)}")
