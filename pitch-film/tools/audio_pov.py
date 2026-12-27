"""Soundtrack for the POV film: a room at 1am, a kitchen the next morning.

Same rules as tools/audio.py, whose synthesis, limiter and loudness code this
reuses: everything is synthesised here, the music sits 7 dB under the voice and
swells 5 dB under the end card, each effect is peak-aligned to its frame and
4-10 dB under the voice (room tone, ticks and taps sit lower), and the master is
-14 LUFS with a -2.2 dBTP ceiling.

    python3 pitch-film/tools/audio_pov.py [--film pitch-film/pov]
"""

import argparse
import json
import sys
from pathlib import Path

import numpy as np
import pyloudnorm as pyln
import scipy.signal as sig
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import audio as A  # noqa: E402

SR, FPS = A.SR, A.FPS
tt, midi, gain_db = A.tt, A.midi, A.gain_db


def phone_speaker(x):
    """What a phone's own speaker does to a sound: no lows, no air."""
    return A.bandpass(x, 450, 3800, order=3)


def sfx_pov(kind, k, B):
    r = np.random.default_rng(3000 + k)
    if kind == "roomNight":  # a still bedroom: air, a fridge two rooms away
        d = B["morning"] + 0.4
        t = tt(d)
        y = A.lowpass(r.standard_normal(len(t)), 350) + 0.25 * np.sin(2 * np.pi * 98 * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * t))
        return y * np.minimum(1, t / 1.2) * np.clip((d - t) / 0.5, 0, 1)
    if kind == "roomDay":  # morning: brighter air, a far-off street
        d = B["_end"] - B["_roomDay"]
        t = tt(d)
        n = r.standard_normal(len(t))
        y = A.lowpass(n, 900) * 0.8 + A.bandpass(n, 1500, 4000) * 0.08 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t))
        return y * np.minimum(1, t / 1.0) * np.clip((d - t) / 1.5, 0, 1)
    if kind == "note":  # the reel's sticky notes, through the phone speaker
        return phone_speaker(A.sfx("pop", k, B)) * 1.5
    if kind == "like":
        y = A.sfx("pop", k, B) * 0.8
        o = int(0.07 * SR)
        y = np.concatenate([y, np.zeros(o)])
        y[o:] += A.sfx("pop", k + 7, B)[: len(y) - o]
        sp = A.bell(midi(96), 0.6, 0.15, 0.5) * 0.25
        y = np.concatenate([y, np.zeros(max(0, len(sp) - len(y)))])
        y[: len(sp)] += sp
        return y
    if kind == "tap":  # a fingertip on glass
        t = tt(0.12)
        return np.sin(A.phase_of(180 + 220 * np.exp(-t / 0.01))) * np.exp(-t / 0.02) + A.highpass(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.003) * 0.35
    if kind == "key":  # a phone keyboard
        t = tt(0.06)
        return A.bandpass(r.standard_normal(len(t)), 1800, 6000) * np.exp(-t / 0.006) + np.sin(2 * np.pi * (1200 + 300 * r.random()) * t) * np.exp(-t / 0.01) * 0.4
    if kind == "swipe":
        d = 0.3
        y = A.sweep_noise(d, lambda u: 900 * (3500 / 900) ** u, 0.5)
        t = tt(d)
        return y * np.sin(np.pi * t / d) ** 2
    if kind == "bubble":
        t = tt(0.3)
        y = np.sin(A.phase_of(320 * (1 + 0.5 * np.exp(-t / 0.03)))) * np.exp(-t / 0.08)
        p = A.sfx("pop", k + 3, B)
        y[: len(p)] += p[: len(y)] * 0.5
        return y
    if kind == "lock":  # the side button
        t = tt(0.25)
        return A.highpass(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.004) + np.sin(A.phase_of(90 + 60 * np.exp(-t / 0.02))) * np.exp(-t / 0.05) * 0.6
    if kind == "morning":  # the night lifts
        d = 1.6
        t = tt(d)
        y = A.highpass(r.standard_normal(len(t)), 4000) * 0.2 + sum(np.sin(2 * np.pi * midi(m) * t) * 0.18 for m in (74, 78, 81))
        return y * np.sin(np.pi * t / d) ** 2
    if kind == "chime":
        return A.bell(midi(86), 1.4, 0.6, 0.6) + A.bell(midi(93), 1.4, 0.5, 0.5) * 0.6
    if kind == "flick":  # the form flicked away
        d = 0.35
        y = A.sweep_noise(d, lambda u: 2500 * (700 / 2500) ** u, 0.6)
        t = tt(d)
        return y * (t / d) ** 0.5 * np.exp(-t / 0.12)
    if kind in ("mic", "micOff"):
        t = tt(0.2)
        f = np.linspace(520, 980, len(t)) if kind == "mic" else np.linspace(900, 480, len(t))
        return np.sin(A.phase_of(f)) * np.sin(np.pi * t / t[-1]) ** 0.7
    if kind == "marker":  # a highlighter across a word
        d = 0.32
        y = A.bandpass(r.standard_normal(int(d * SR)), 2200, 7000)
        t = tt(d)
        return y * np.sin(np.pi * t / d) * (0.6 + 0.4 * np.sin(2 * np.pi * 30 * t))
    if kind == "card":
        d = 0.5
        y = A.sweep_noise(d, lambda u: 600 * (1800 / 600) ** u, 0.5)
        t = tt(d)
        return y * np.sin(np.pi * t / d) ** 2 + np.sin(A.phase_of(140 + 80 * np.exp(-np.maximum(0, t - 0.4) / 0.02))) * np.exp(-np.maximum(0, t - 0.4) / 0.05) * (t > 0.4) * 0.4
    if kind == "stamp":
        t = tt(0.3)
        return np.sin(A.phase_of(110 + 90 * np.exp(-t / 0.015))) * np.exp(-t / 0.06) + A.lowpass(r.standard_normal(len(t)), 1500) * np.exp(-t / 0.02) * 0.5
    if kind == "ding":
        return A.bell(midi(91), 1.6, 0.9, 0.7)
    if kind == "ringback":  # an Australian ringing tone: 425 Hz at 25 Hz, ring-ring, pause, until someone picks up
        d = B.get("_ring", 3.4)
        t = tt(d)
        tone = np.sin(2 * np.pi * 425 * t) * (0.55 + 0.45 * np.sin(2 * np.pi * 25 * t))
        gate = ((t % 3.0) < 0.4) | (((t % 3.0) >= 0.6) & ((t % 3.0) < 1.0))
        g = sig.convolve(gate.astype(float), np.ones(240) / 240, mode="same")
        return phone_speaker(tone * g) * np.clip((d - t) / 0.3, 0, 1)
    if kind == "pickup":  # the line opens: a click, then a moment of the room at the other end
        t = tt(0.6)
        click = A.highpass(r.standard_normal(len(t)), 2000) * np.exp(-t / 0.004)
        line = A.bandpass(r.standard_normal(len(t)), 300, 3400) * 0.06 * np.clip(t / 0.05, 0, 1) * np.exp(-t / 0.35)
        return phone_speaker(click + line)
    if kind == "tick":
        return A.sfx("tick", k, B) * 0.6
    return A.sfx(kind, k, B)


# (start, chord, cutoff, style): 0 sustain, 1 sparse electric piano, 2 arpeggio, 3 arpeggio + pulse
CH = {
    "Bm9": [47, 54, 57, 61, 62], "Gmaj7": [55, 59, 62, 66], "Em9": [52, 55, 59, 62, 66], "F#m7": [54, 57, 61, 64],
    "D": [50, 57, 62, 66], "Dmaj9": [50, 57, 61, 64, 66], "Gmaj9": [55, 59, 62, 66, 69], "A6": [57, 61, 64, 66], "Asus4": [57, 62, 64], "A": [57, 61, 64],
}
ROOT = {"Bm9": 35, "Gmaj7": 43, "Em9": 40, "F#m7": 42, "D": 38, "Dmaj9": 38, "Gmaj9": 43, "A6": 45, "Asus4": 45, "A": 45}


def music_pov(B, length):
    plan = [
        (0.0, "Bm9", 900, 1), (B["search"] - 0.2, "Gmaj7", 900, 1), (B["adults"] - 0.2, "Em9", 850, 1), (B["cost"] - 0.2, "F#m7", 800, 1),
        (B["close"], "Bm9", 500, 0),
        (B["morning"] - 0.1, "Dmaj9", 1800, 1), (B["tick"] - 0.1, "Gmaj9", 1900, 2), (B["y34"] - 0.3, "Dmaj9", 1500, 1),
        (B["woman"] - 0.2, "Bm9", 1500, 1), (B["picks"] - 0.1, "Gmaj9", 2100, 3), (B["short"] - 0.2, "A6", 2200, 3),
        (B["trained"] - 0.2, "Bm9", 2200, 3), (B["price"] - 0.2, "Gmaj9", 2200, 3), (B["call"] - 0.2, "Asus4", 2000, 2),
        (B["know"] - 0.2, "A", 2100, 1), (B["title"] - 0.05, "Dmaj9", 2600, 1),
    ]
    out = np.zeros((length, 2))
    beat = 60 / 84.0
    for i, (t0, name, cut, style) in enumerate(plan):
        t1 = plan[i + 1][0] if i + 1 < len(plan) else length / SR - 2.0
        last = i == len(plan) - 1
        dur, rel = max(0.4, t1 - t0 + (0.0 if last else 0.25)), (3.0 if last else 1.4)
        for m in CH[name]:
            y = A.pad_tone(midi(m), dur, attack=0.6 if not last else 0.2, release=rel, cutoff=cut) * 0.12
            a = int(max(0, t0 - 0.1) * SR)
            out[a:a + len(y)] += y[: max(0, length - a)]
        n = int((dur + rel) * SR)
        ts = np.arange(n) / SR
        sub = np.sin(2 * np.pi * midi(ROOT[name]) * ts) * np.minimum(1, ts / 0.4) * np.clip((dur + rel - ts) / rel, 0, 1) * 0.14
        a = int(max(0, t0 - 0.05) * SR)
        out[a:a + n] += A.stereo(sub)[: max(0, length - a)]
        if style >= 1:  # electric piano: the chord, softly struck
            step = beat * (4 if style == 1 else 2)
            tb = t0 + 0.04
            while tb < t1 - 0.1:
                for j, m in enumerate(CH[name]):
                    b = A.fm_bell(midi(m + 12), 2.2, 1.1, 0.7) * 0.05
                    b = A.lowpass(b, cut * 1.6)
                    a = int((tb + 0.018 * j) * SR)
                    out[a:a + len(b)] += A.stereo(b, -0.3 + 0.15 * j)[: max(0, length - a)]
                tb += step
        if style >= 2:  # arpeggio
            tones = [m + 12 for m in CH[name]]
            k, tb = 0, t0 + 0.05
            while tb < t1 - 0.05:
                m = tones[(k * 2 + k // len(tones)) % len(tones)]
                b = A.fm_bell(midi(m), 1.6, 0.6, 1.1) * 0.06
                a = int(tb * SR)
                out[a:a + len(b)] += A.stereo(b, 0.3 if k % 2 else -0.3)[: max(0, length - a)]
                k += 1
                tb += beat / 2
        if style == 3:  # a light pulse under the matching
            tb = t0
            while tb < t1:
                n2 = int(0.25 * SR)
                tk = np.arange(n2) / SR
                kick = np.sin(A.phase_of(48 + 50 * np.exp(-tk / 0.03))) * np.exp(-tk / 0.12) * 0.22
                a = int(tb * SR)
                out[a:a + n2] += A.stereo(kick)[: max(0, length - a)]
                for half in (0.5, 1.0):
                    n3 = int(0.05 * SR)
                    sh = A.highpass(np.random.default_rng(int(tb * 100)).standard_normal(n3), 6000) * np.exp(-np.arange(n3) / SR / 0.012) * 0.05
                    a3 = int((tb + beat * half) * SR)
                    out[a3:a3 + n3] += A.stereo(sh, 0.4)[: max(0, length - a3)]
                tb += beat
    # the reel, playing through the phone's speaker until you leave it
    t_end = B["search"] - 0.12
    n = int(t_end * SR)
    ts = np.arange(n) / SR
    reel = np.zeros(n)
    mel = [74, 76, 78, 81, 78, 76, 74, 69]
    for i in range(int(t_end / 0.25)):
        b = A.fm_bell(midi(mel[i % len(mel)]), 0.4, 0.12, 0.8)
        a = int(i * 0.25 * SR)
        reel[a:a + len(b)] += b[: max(0, n - a)]
    reel = phone_speaker(reel) * 0.18 * np.clip((t_end - ts) / 0.08, 0, 1)
    out[:n] += A.stereo(reel, 0.1)

    ir_n = int(2.6 * SR)
    ti = np.arange(ir_n) / SR
    ir = np.stack([A.RNG.standard_normal(ir_n), A.RNG.standard_normal(ir_n)], 1) * np.exp(-ti / 0.6)[:, None]
    ir = A.lowpass(ir, 5000)
    ir /= np.sqrt((ir ** 2).sum(0, keepdims=True))
    wet = np.stack([sig.fftconvolve(out[:, c], ir[:, c])[:length] for c in range(2)], 1)
    mix = out * 0.85 + wet * 0.4
    fo = int(1.5 * SR)
    mix[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
    return mix


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--film", default=str(Path(__file__).resolve().parents[1] / "pov"))
    args = ap.parse_args()
    build = Path(args.film).resolve() / "build"
    ev = json.loads((build / "events.json").read_text())
    B = dict(ev["beats"])
    length = int(round(ev["duration"] * SR))
    B["_end"] = ev["duration"]

    v, vsr = sf.read(build / "narration.wav", dtype="float64")
    if vsr != SR:
        g = np.gcd(SR, vsr)
        v = sig.resample_poly(v, SR // g, vsr // g)
    voice = np.zeros((length, 2))
    voice[: min(length, len(v))] = A.stereo(v[:length])
    vr = A.short_rms_db(voice)
    ref = np.percentile(vr[vr > -45], 80)
    meter = pyln.Meter(SR)
    v_lufs = meter.integrated_loudness(voice)

    base = {"roomNight": -26, "roomDay": -26, "note": -16, "like": -9, "tap": -11, "key": -13, "whoosh": -9, "swipe": -10, "bubble": -7,
            "lock": -6, "morning": -8, "chime": -8, "flick": -9, "mic": -8, "micOff": -10, "tick": -20, "marker": -10, "pop": -9,
            "card": -8, "zip": -10, "stamp": -8, "ding": -7, "ringback": -9, "pickup": -9, "reveal": -6}
    fx = np.zeros((length, 2))
    ring = [e["t"] for e in ev["sfx"] if e["kind"] == "ringback"]
    pick = [e["t"] for e in ev["sfx"] if e["kind"] == "pickup"]
    if ring and pick:
        B["_ring"] = pick[0] - ring[0]
    counts = {}
    for e in ev["sfx"]:
        kind = e["kind"]
        k = counts.get(kind, 0)
        counts[kind] = k + 1
        if kind == "roomDay":
            B["_roomDay"] = e["t"]
        y = np.asarray(sfx_pov(kind, k, B), dtype=float)
        long = kind in ("roomNight", "roomDay")
        env = sig.convolve(np.abs(y), np.ones(480) / 480, mode="same")
        peak_off = 0.0 if long else np.argmax(env) / SR
        level = min(ref + base[kind] + 0.5 * e.get("gain", 0), ref - 4)
        y = y * gain_db(level - A.short_rms_db(y).max())
        pan = 0.0 if long or kind in ("ringback", "pickup", "reveal", "morning") else ((k * 0.37) % 1.2 - 0.6) * 0.4
        t_peak = e["t"] if long else round(e["t"] * FPS) / FPS
        start = int(round((t_peak - peak_off) * SR))
        ys = A.stereo(y, pan)
        a, b = max(0, start), min(length, start + len(ys))
        if b > a:
            fx[a:b] += ys[a - start:b - start]

    mus = music_pov(B, length)
    m_lufs = meter.integrated_loudness(mus[: int(B["title"] * SR)])
    mus *= gain_db(v_lufs - 7 - m_lufs)
    tl = np.arange(length) / SR
    duck = 1 - (1 - gain_db(-3)) * (np.clip((tl - (B["y34"] - 0.4)) / 0.4, 0, 1) * np.clip(((B["book"] + 0.6) - tl) / 0.4, 0, 1))
    swell = 1 + (gain_db(5) - 1) * np.clip((tl - (B["title"] - 0.2)) / 1.2, 0, 1)
    mus *= (duck * swell)[:, None]

    mix = A.highpass(voice + mus + fx, 20)
    for _ in range(4):
        lufs = meter.integrated_loudness(mix)
        mix *= gain_db(-14.0 - lufs)
        mix = A.limiter(mix, -3.0)  # AAC rings up to ~0.6 dB on sibilants; the encoded file stays under -2.2 dBTP
    lufs = meter.integrated_loudness(mix)
    tp = A.true_peak(mix)
    sf.write(build / "soundtrack.wav", mix.astype(np.float32), SR, subtype="PCM_24")
    m_rel = meter.integrated_loudness(mus[: int(B["title"] * SR)]) - v_lufs
    print(f"voice {v_lufs:.1f} LUFS, music {m_rel:+.1f} dB vs voice, master {lufs:.2f} LUFS, true peak {tp:.2f} dBTP, cues {sum(counts.values())}")


if __name__ == "__main__":
    main()
