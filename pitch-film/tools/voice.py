"""Narration for the ADHDme pitch film.

Generates the read sentence by sentence with kokoro-onnx (local, free), joins it
with fixed gaps, finds every word's start with faster-whisper, and writes the
beat times the animation fires on. The animation never pads to fit the voice:
the voice sets the clock and the visuals follow it.

    python3 pitch-film/tools/voice.py --film pitch-film/space --models <dir with kokoro-v1.0.onnx + voices-v1.0.bin>

Writes <film>/build/narration.wav and <film>/build/beats.json.
Run tools/inject.py afterwards to put the times into index.html.

narration.json names its voices ("voices": {"narrator": "bm_george:0.6,...", ...})
and a sentence can say which one reads it ("voice": "you"). Only the narrator is
paced to targetWpm; other voices keep their own "speeds" entry.
"""

import argparse
import difflib
import json
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1] / "space"
BUILD = ROOT / "build"
NUMBERS = {"40": "forty", "1": "one", "2": "two", "3": "three", "34": "thirtyfour", "51": "fiftyone"}


def norm(tok):
    tok = tok.lower().replace("’", "'")
    tok = re.sub(r"[^a-z0-9']", "", tok)
    tok = tok.strip("'")
    return NUMBERS.get(tok, tok)


def script_tokens(text):
    """Tokens of a sentence, with ADHDme split so it can match 'ADHD me'."""
    out = []
    for raw in text.split():
        n = norm(raw)
        if not n:
            continue
        if n == "adhdme":
            out.append(("adhd", raw, "adhdme"))
            out.append(("me", raw, None))
        else:
            out.append((n, raw, n))
    return out


def whisper_tokens(words):
    out = []
    for w in words:
        n = norm(w.word)
        # whisper sometimes writes the initialism as "A.D.H.D." or "ADHD-me"
        n = n.replace("adhdme", "adhd me")
        for part in n.split():
            out.append((part, w.start, w.end))
    # collapse spelled letters a d h d into one token
    merged, i = [], 0
    while i < len(out):
        if [p[0] for p in out[i:i + 4]] == ["a", "d", "h", "d"]:
            merged.append(("adhd", out[i][1], out[i + 3][2]))
            i += 4
        else:
            merged.append(out[i])
            i += 1
    return merged


def trim(y, sr, pre=0.02, post=0.05, floor_db=-42):
    env = np.abs(y)
    thr = env.max() * (10 ** (floor_db / 20))
    idx = np.where(env > thr)[0]
    if len(idx) == 0:
        return y
    a = max(0, idx[0] - int(pre * sr))
    b = min(len(y), idx[-1] + int(post * sr))
    out = y[a:b].copy()
    fade = int(0.006 * sr)
    out[:fade] *= np.linspace(0, 1, fade)
    out[-fade:] *= np.linspace(1, 0, fade)
    return out


def main():
    global ROOT, BUILD
    ap = argparse.ArgumentParser()
    ap.add_argument("--models", required=True)
    ap.add_argument("--film", default=str(ROOT))
    ap.add_argument("--whisper", default="small.en")
    args = ap.parse_args()
    ROOT = Path(args.film).resolve()
    BUILD = ROOT / "build"

    from kokoro_onnx import Kokoro
    from faster_whisper import WhisperModel

    cfg = json.loads((ROOT / "narration.json").read_text())
    models = Path(args.models)
    kok = Kokoro(str(models / "kokoro-v1.0.onnx"), str(models / "voices-v1.0.bin"))

    def blend(spec):
        style = None
        for part in spec.split(","):
            name, w = part.split(":")
            v = kok.get_voice_style(name.strip()) * float(w)
            style = v if style is None else style + v
        return style

    specs = cfg.get("voices") or {"narrator": cfg["voice"]}
    styles = {k: blend(v) for k, v in specs.items()}
    langs = cfg.get("langs", {})
    fixed = cfg.get("speeds", {})

    def say(text):
        for k, v in cfg["say"].items():
            text = re.sub(rf"\b{k}\b", v, text)
        return text

    sents = cfg["sentences"]
    who = [s.get("voice", "narrator") for s in sents]
    words_total = sum(len(script_tokens(s["text"])) - s["text"].count("ADHDme") for s, w in zip(sents, who) if w == "narrator")

    def synth(speed):
        clips, sr = [], 24000
        for s, w in zip(sents, who):
            sp = speed if w == "narrator" else fixed.get(w, 1.0)
            y, sr = kok.create(say(s["text"]), voice=styles[w], speed=sp, lang=langs.get(w, "en-gb"))
            clips.append(trim(np.asarray(y, dtype=np.float32), sr))
        return clips, sr

    speed = 1.0
    for _ in range(3):
        clips, sr = synth(speed)
        talk = sum(len(c) for c, w in zip(clips, who) if w == "narrator") / sr
        wpm = words_total / talk * 60
        print(f"speed {speed:.3f}: {talk:.2f}s of speech, {wpm:.1f} wpm", file=sys.stderr)
        if abs(wpm - cfg["targetWpm"]) < 3:
            break
        speed = float(np.clip(speed * cfg["targetWpm"] / wpm, 0.8, 1.35))

    # join: lead, sentence, gap (+ the beat before the reveal)
    lead, gap, beat = cfg["lead"], cfg["gap"], cfg["revealBeat"]
    pieces, starts, t = [np.zeros(int(lead * sr), np.float32)], [], lead
    for i, (s, c) in enumerate(zip(sents, clips)):
        if i > 0:
            g = s.get("gapBefore", gap + (beat if s.get("reveal") else 0.0))
            pieces.append(np.zeros(int(round(g * sr)), np.float32))
            t += round(g * sr) / sr
        starts.append(t)
        pieces.append(c)
        t += len(c) / sr
    voice = np.concatenate(pieces)
    voice_end = len(voice) / sr
    BUILD.mkdir(exist_ok=True)
    sf.write(BUILD / "narration.wav", voice, sr, subtype="FLOAT")

    # word times, one sentence at a time so a slip never crosses sentences
    model = WhisperModel(args.whisper, device="cpu", compute_type="int8")
    pad = 0.25
    beats, sentences_out, words_out = {}, [], []
    for s, c, st in zip(sents, clips, starts):
        padded = np.concatenate([np.zeros(int(pad * sr), np.float32), c, np.zeros(int(pad * sr), np.float32)])
        # whisper wants 16 kHz
        import scipy.signal as sig
        y16 = sig.resample_poly(padded, 2, 3).astype(np.float32)
        segs, _ = model.transcribe(y16, language="en", word_timestamps=True, beam_size=5,
                                   initial_prompt="ADHD, ADHDme, dropdown, shortlist.")
        heard = [w for seg in segs for w in seg.words]
        wt = whisper_tokens(heard)
        stoks = script_tokens(s["text"])
        sm = difflib.SequenceMatcher(a=[x[0] for x in stoks], b=[x[0] for x in wt], autojunk=False)
        times = [None] * len(stoks)
        for a, b, n in sm.get_matching_blocks():
            for k in range(n):
                times[a + k] = max(0.0, wt[b + k][1] - pad)
        # interpolate any word whisper did not give us, by character position
        dur = len(c) / sr
        known = [(i, x) for i, x in enumerate(times) if x is not None]
        chars = np.cumsum([0] + [len(x[0]) + 1 for x in stoks])
        for i in range(len(times)):
            if times[i] is None:
                prev = max([k for k in known if k[0] < i], default=(None, 0.0), key=lambda k: k[0])
                nxt = min([k for k in known if k[0] > i], default=(None, dur), key=lambda k: k[0])
                ci = chars[i]
                c0 = chars[prev[0]] if prev[0] is not None else 0
                c1 = chars[nxt[0]] if nxt[0] is not None else chars[-1]
                f = (ci - c0) / max(1, c1 - c0)
                times[i] = prev[1] + (nxt[1] - prev[1]) * f
        heard_txt = " ".join(w.word.strip() for w in heard)
        print(f"{st:6.2f}  {s['text']}\n        heard: {heard_txt}", file=sys.stderr)
        sentences_out.append({"text": s["text"], "start": round(st, 3), "end": round(st + dur, 3), "voice": s.get("voice", "narrator")})
        counts = {}
        for (tok, raw, key), tt in zip(stoks, times):
            words_out.append({"w": raw, "t": round(st + tt, 3)})
            if key is None:
                continue
            counts[key] = counts.get(key, 0) + 1
            for bid, spec in s["beats"].items():
                word, _, nth = spec.partition("#")
                if word == key and counts[key] == int(nth or 1):
                    beats[bid] = round(st + tt, 3)

    missing = [b for s in sents for b in s["beats"] if b not in beats]
    if missing:
        sys.exit(f"beats not found: {missing}")
    duration = round(voice_end + 4.0, 2)
    out = {"beats": beats, "sentences": sentences_out, "words": words_out,
           "voiceEnd": round(voice_end, 3), "duration": duration, "speed": speed}
    (BUILD / "beats.json").write_text(json.dumps(out, indent=1))

    print(f"voice ends {voice_end:.2f}s, film {duration:.2f}s, speed {speed:.3f}", file=sys.stderr)


if __name__ == "__main__":
    main()
