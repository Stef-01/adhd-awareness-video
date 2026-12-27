"""Put the word times and the font into pitch-film/index.html.

Beat times come from build/beats.json (written by voice.py). Beats are looked
up again here from the per-word times, so a beat can be added to
narration.json without generating the voice again.

    python3 pitch-film/tools/inject.py --film pitch-film/space --font assets/fredoka-latin.woff2
    python3 pitch-film/tools/inject.py --film pitch-film/pov --font inter=assets/Inter-latin.woff2 --font lobster=assets/Lobster-latin.woff2 --font newsreader=assets/Newsreader-latin.woff2

A named font fills `url(@@FONT:name@@) format('woff2') /*font:name*/` in the page
(and refills it later); an unnamed one replaces the page's single embedded font.
"""

import argparse
import base64
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voice import script_tokens  # noqa: E402

ROOT = Path(__file__).resolve().parents[1] / "space"


def main():
    global ROOT
    ap = argparse.ArgumentParser()
    ap.add_argument("--film", default=str(ROOT))
    ap.add_argument("--font", action="append", default=[], help="woff2 to embed, as path or name=path")
    args = ap.parse_args()
    ROOT = Path(args.film).resolve()

    cfg = json.loads((ROOT / "narration.json").read_text())
    built = json.loads((ROOT / "build" / "beats.json").read_text())
    words = built["words"]

    beats, i, words_out = {}, 0, []
    for si, s in enumerate(cfg["sentences"]):
        counts = {}
        for tok, raw, key in script_tokens(s["text"]):
            t = words[i]["t"]
            i += 1
            words_out.append({"w": raw, "t": t, "s": si})
            if key is None:
                continue
            counts[key] = counts.get(key, 0) + 1
            for bid, spec in s["beats"].items():
                word, _, nth = spec.partition("#")
                if word == key and counts[key] == int(nth or 1):
                    beats[bid] = t
    if i != len(words):
        sys.exit(f"word count mismatch: script {i}, timings {len(words)}")
    missing = [b for s in cfg["sentences"] for b in s["beats"] if b not in beats]
    if missing:
        sys.exit(f"beats not found: {missing}")

    duration = round(built["voiceEnd"] + cfg.get("tail", 4.0), 2)   # the end card holds this long after the last word
    html = ROOT / "index.html"
    src = html.read_text()
    block = ("// @@BEATS_START\n"
             f"const BEATS = {json.dumps(beats)};\n"
             f"const SENTENCES = {json.dumps(built['sentences'])};\n"
             f"const WORDS = {json.dumps(words_out)};\n"
             f"const VOICE_END = {built['voiceEnd']};\n"
             f"const DURATION = {duration};\n"
             "// @@BEATS_END")
    src = re.sub(r"// @@BEATS_START.*?// @@BEATS_END", lambda m: block, src, flags=re.S)
    for spec in args.font:
        name, _, path = spec.rpartition("=")
        b64 = base64.b64encode(Path(path).read_bytes()).decode()
        if name:
            pat = rf"url\((?:@@FONT:{name}@@|data:font/woff2;base64,[A-Za-z0-9+/=]+)\) format\('woff2'\) /\*font:{name}\*/"
            src, n = re.subn(pat, lambda m: f"url(data:font/woff2;base64,{b64}) format('woff2') /*font:{name}*/", src)
            if n == 0:
                sys.exit(f"no slot for font {name}")
        else:
            src = re.sub(r"src:url\((?:@@FONT@@|data:font/woff2;base64,[A-Za-z0-9+/=]+)\)",
                         lambda m: f"src:url(data:font/woff2;base64,{b64})", src)
    html.write_text(src)
    print(f"{len(beats)} beats, film {duration}s", file=sys.stderr)


if __name__ == "__main__":
    main()
