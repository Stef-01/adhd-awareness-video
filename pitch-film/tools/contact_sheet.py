"""Contact sheet: one still per beat, labelled with the word that fires it.

    python3 pitch-film/tools/contact_sheet.py <out.png>

Stills are taken a moment after each trigger word, once the event has landed.
"""

import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]

# (beat, seconds after the word, what should be on screen)
SHEET = [
    (None, 0.9, "Tight on HELP at 2.25x, the question rises"),
    ("specific", 0.62, '"specific": swell, flash, shockwave'),
    ("specific", 1.9, "Pull back to 1x: Earth and the astronaut"),
    ("everywhere", 0.7, '"everywhere": HELP pops up all over'),
    ("vague", 1.0, '"vague": the Sun fogs, HELP drifts apart'),
    ("matters", 0.35, '"matters": awareness stars, shrug'),
    ("you", 0.5, '"you": dive to 2.3x, YOU pin drops'),
    ("everyone", 1.0, '"everyone": directories rain pins'),
    ("another", 0.35, '"another": tab counter, pull back'),
    ("forty", 1.4, '"forty": 40 tabs, OVERWHELM leaves the Sun'),
    ("dropdown", 0.7, '"dropdown": the form opens, squint'),
    ("dark", 0.45, '"dark": front sweeps Earth, lights on'),
    ("flips", 0.45, '"flips": 0.8 s rewind of the search'),
    ("talk", 0.55, '"talk": headset drops, voice rings'),
    ("words", 0.7, '"words": your words become photons'),
    ("goingOn", 0.35, '"going on": AGE, CITY, WHAT\'S GOING ON'),
    ("doctors", 0.75, '"doctors": dive into Australia'),
    ("likeYou", 0.55, '"like you": linked to YOU'),
    ("notEveryone", 0.45, '"not everyone": the far ones drop'),
    ("shortlist", 0.65, '"shortlist": three gold pins'),
    ("scrolling", 0.6, '"scrolling": the astronaut relaxes'),
    ("fits", 0.55, '"fits": the match lands on YOU'),
    ("specific2", 0.5, '"specific": HELP snaps sharp again'),
    ("voice", 0.2, '"voice": the SPECIFIC photon arrives'),
    ("title", 1.0, '"ADHDme": title'),
    ("tagline", 1.6, '"care, matched by voice": tagline, wave'),
]


def main():
    out = Path(sys.argv[1])
    tmp = Path(tempfile.mkdtemp(prefix="sheet-"))
    subprocess.run(["node", str(ROOT / "tools/render.mjs"), "events", str(tmp / "ev.json")], check=True)
    beats = json.loads((tmp / "ev.json").read_text())["beats"]
    times = [round((beats[b] if b else 0.0) + dt, 2) for b, dt, _ in SHEET]
    subprocess.run(["node", str(ROOT / "tools/render.mjs"), "stills", str(tmp), ",".join(map(str, times))], check=True)

    cols, w, h, cap = 4, 480, 270, 46
    rows = (len(SHEET) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * w, rows * (h + cap) + 70), (8, 18, 30))
    d = ImageDraw.Draw(sheet)
    f_big = ImageFont.load_default(size=30)
    f = ImageFont.load_default(size=17)
    f_t = ImageFont.load_default(size=15)
    d.text((16, 18), "ADHDme pitch film: contact sheet, one frame per beat", font=f_big, fill=(255, 217, 138))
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
