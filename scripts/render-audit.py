#!/usr/bin/env python3
"""Look at what actually rendered, instead of modelling it.

WHY THIS EXISTS
layout-audit.mjs is a width model. It estimates. It has been wrong in both
directions — it priced Inter Medium as Regular and missed a real overflow, and
it over-wrapped headlines that render fine. Every fix to it has been another
guess checked against a handful of stills.

carousel.mjs just rendered roughly a thousand real frames covering every scene
of every reel at the frame where that scene has finished arriving. That is a
ground-truth corpus, and this reads it.

WHAT IT DETECTS, AND WHAT IT CANNOT
Reliably: ink inside the outer margin, which is text running off the frame or
sitting too close to it to survive a phone's rounded corners.

It cannot detect text overlapping text. Two overlapping strings produce ink in a
region that already had ink, and no pixel test separates that from a dense
paragraph. layout-audit.mjs remains the only check for collisions; this is the
check for edges, and it is empirical where that one is modelled.

A full-bleed rectangle also puts ink in the margin, legitimately. Those are
separated by run length: a background band lights up nearly every row of the
margin, a stray word lights up thirty of them.

  python3 scripts/render-audit.py [--margin 20] [--dir <path>]
"""
import argparse, collections, pathlib, sys
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument("--margin", type=int, default=20, help="outer band to police, in source px")
ap.add_argument("--dir", default=None)
ap.add_argument("--top", type=int, default=25, help="how many worst offenders to list")
a = ap.parse_args()

root = pathlib.Path(a.dir) if a.dir else pathlib.Path.home() / "Desktop/ADHDme-video/carousels"
if not root.exists():
    sys.exit(f"no such directory: {root}")

SCALE = 4                      # 1080x1920 -> 270x480, plenty for a 20px band
MARGIN = max(2, a.margin // SCALE)
DIFF = 48                      # per-channel sum that counts as "not the background"

# ── Checked by hand, and fine ────────────────────────────────────────────────
#
# A pixel test cannot tell an intentional bleed from an accidental overflow —
# both are just ink near an edge. Two heuristics were tried and both failed:
# contiguity (shifted text is contiguous too) and band density (text 0.21,
# solid bar 0.28 — too close to separate). So this is the same approach
# contrast-audit.mjs takes with KNOWN_OK: look at it, then say so here.
#
# Every entry below has been opened and looked at.
KNOWN_OK = {
    # A grid of 2,655 dots, one per child on a waiting list, deliberately
    # running off the bottom because the point is that it does not fit.
    "Z08/01.png",
    # A solid rule down the left edge, full height by design.
    "P02/01.png",
    # A field of scattered phrases bleeding off every edge — it is the noise
    # the reel is about.
    "Q04/01.png",
    "Q04/03.png",
    # The couch illustration runs off the bottom of the frame on purpose.
    "H01/02.png",
    # The in-tray and the hand below it run off the bottom.
    "X08/01.png",
    # The medicated/unmedicated bar chart starts hard against the left margin.
    "S12/01.png",
    # A full-bleed carpet texture with the count sitting on it.
    "X01/01.png",
    # The ground line the figure stands on runs to the right edge.
    "N07/01.png",
}

findings = []
unreviewed = []
scanned = 0

for png in sorted(root.rglob("*.png")):
    im = Image.open(png).convert("RGB")
    w, h = im.size
    im = im.resize((w // SCALE, h // SCALE), Image.BILINEAR)
    w, h = im.size
    px = im.load()
    scanned += 1

    # Background = the most common colour. Every scene in this library is flat
    # colour behind type, so the mode is the ground and nothing else comes close.
    bg = collections.Counter(im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata()).most_common(1)[0][0]
    inky = lambda p: abs(p[0]-bg[0]) + abs(p[1]-bg[1]) + abs(p[2]-bg[2]) > DIFF

    sides = {}
    for name, cols, rows in (
        ("left",  range(0, MARGIN),        range(h)),
        ("right", range(w - MARGIN, w),    range(h)),
    ):
        hit = sum(1 for y in rows if any(inky(px[x, y]) for x in cols))
        sides[name] = hit
    for name, rows in (("top", range(0, MARGIN)), ("bottom", range(h - MARGIN, h))):
        hit = sum(1 for x in range(w) if any(inky(px[x, y]) for y in rows))
        sides[name] = hit

    # A full-bleed band lights nearly the whole edge. Type lights a fraction.
    for side, hit in sides.items():
        span = h if side in ("left", "right") else w
        frac = hit / span
        if 0.02 < frac < 0.60:
            rel = png.relative_to(root).as_posix()
            if rel in KNOWN_OK:
                continue
            findings.append((frac, rel, side, hit, span))

findings.sort(reverse=True)
print(f"scanned {scanned} rendered frames in {root}")
print(f"edge-ink findings: {len(findings)}  (margin {a.margin}px, excluding full-bleed)\n")
for frac, name, side, hit, span in findings[: a.top]:
    print(f"  {frac*100:5.1f}%  {name:34} {side:6} {hit}/{span} rows")
if len(findings) > a.top:
    print(f"  ... and {len(findings) - a.top} more")
