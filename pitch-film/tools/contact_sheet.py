"""Contact sheet: one still per beat, labelled with the word that fires it.

    python3 pitch-film/tools/contact_sheet.py --film pitch-film/space <out.png>

The beats come from <film>/sheet.json: [beat, seconds after the word, label].
Stills are taken a moment after each trigger word, once the event has landed.
"""

import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

TOOLS = Path(__file__).resolve().parent

def main():
    import argparse
    import os
    ap = argparse.ArgumentParser()
    ap.add_argument("--film", default=str(TOOLS.parent / "space"))
    ap.add_argument("out")
    args = ap.parse_args()
    film = Path(args.film).resolve()
    spec = json.loads((film / "sheet.json").read_text())
    SHEET = spec["beats"]
    out = Path(args.out)
    tmp = Path(tempfile.mkdtemp(prefix="sheet-"))
    env = dict(os.environ, FILM=str(film))
    subprocess.run(["node", str(TOOLS / "render.mjs"), "events", str(tmp / "ev.json")], check=True, env=env)
    beats = json.loads((tmp / "ev.json").read_text())["beats"]
    times = [round((beats[b] if b else 0.0) + dt, 2) for b, dt, _ in SHEET]
    subprocess.run(["node", str(TOOLS / "render.mjs"), "stills", str(tmp), ",".join(map(str, times))], check=True, env=env)

    cols, w, h, cap = 4, 480, 270, 46
    rows = (len(SHEET) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * w, rows * (h + cap) + 70), (8, 18, 30))
    d = ImageDraw.Draw(sheet)
    f_big = ImageFont.load_default(size=30)
    f = ImageFont.load_default(size=17)
    f_t = ImageFont.load_default(size=15)
    d.text((16, 18), spec["title"], font=f_big, fill=(255, 217, 138))
    for i, ((b, dt, label), t) in enumerate(zip(SHEET, times)):
        im = Image.open(tmp / f"t{t:06.2f}.png").convert("RGB").resize((w, h), Image.LANCZOS)
        x, y = (i % cols) * w, 70 + (i // cols) * (h + cap)
        sheet.paste(im, (x, y))
        d.text((x + 8, y + h + 4), f"{i + 1:02d}  {t:5.2f}s", font=f_t, fill=(143, 216, 230))
        d.text((x + 8, y + h + 22), label, font=f, fill=(240, 246, 252))
    sheet.save(out)
    print(out, sheet.size)


if __name__ == "__main__":
    main()
