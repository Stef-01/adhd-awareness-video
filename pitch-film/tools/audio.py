"""Soundtrack for the ADHDme pitch film: music bed, sound effects, mix, master.

Every sound here is synthesised in this file, so the soundtrack is owned
outright and nothing needs a licence. The cue list comes from the film itself
(tools/render.mjs events), so each effect fires on the same word as its picture.

    python3 pitch-film/tools/audio.py [--film pitch-film/space]

Reads <film>/build/narration.wav and <film>/build/events.json.
Writes <film>/build/soundtrack.wav (48 kHz, 24-bit stereo) and prints the loudness.

Levels: music 7 dB under the voice, swelling 5 dB under the title. Each
effect peak-aligned to its frame, 4-10 dB under the voice (the many tiny taps
and ticks sit lower, as texture). Master: -14 LUFS integrated, -2.2 dBTP.
"""

import json
from pathlib import Path

import numpy as np
import pyloudnorm as pyln
import scipy.signal as sig
import soundfile as sf

ROOT = Path(__file__).resolve().parents[1] / "space"
BUILD = ROOT / "build"
SR = 48000
FPS = 30
RNG = np.random.default_rng(7)


def tt(dur):
    return np.arange(int(round(dur * SR))) / SR


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def db(x):
    return 20 * np.log10(np.maximum(x, 1e-12))


def gain_db(g):
    return 10 ** (g / 20)


def lowpass(x, fc, order=2):
    sos = sig.butter(order, min(fc, SR * 0.45), "low", fs=SR, output="sos")
    return sig.sosfilt(sos, x, axis=0)


def highpass(x, fc, order=2):
    sos = sig.butter(order, fc, "high", fs=SR, output="sos")
    return sig.sosfilt(sos, x, axis=0)


def bandpass(x, lo, hi, order=2):
    sos = sig.butter(order, [lo, min(hi, SR * 0.45)], "band", fs=SR, output="sos")
    return sig.sosfilt(sos, x, axis=0)


def sweep_noise(dur, fc_of_u, width_oct=0.8):
    """Noise through a band that moves: fc_of_u(u) gives the centre at u = 0..1."""
    n = int(dur * SR)
    noise = RNG.standard_normal(n + 2048)
    f, frames, Z = sig.stft(noise, SR, nperseg=1024)
    u = np.clip(frames / dur, 0, 1)
    fc = np.array([fc_of_u(v) for v in u])
    lf = np.log2(np.maximum(f, 1.0))[:, None]
    mask = np.exp(-0.5 * ((lf - np.log2(fc)[None, :]) / width_oct) ** 2)
    _, y = sig.istft(Z * mask, SR, nperseg=1024)
    return y[:n]


def phase_of(freq):
    """Phase for a (possibly time-varying) frequency array."""
    return 2 * np.pi * np.cumsum(freq) / SR


def bell(f0, dur=1.8, decay=1.1, bright=1.0):
    t = tt(dur)
    partials = [(1.0, 1.0, decay), (2.76, 0.45 * bright, decay * 0.5), (5.40, 0.22 * bright, decay * 0.3), (8.93, 0.1 * bright, decay * 0.18)]
    y = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t / d) for r, a, d in partials)
    y *= np.minimum(1, t / 0.002)
    return y


def fm_bell(f0, dur=2.6, decay=1.5, index=2.2):
    t = tt(dur)
    mod = index * np.exp(-t / 0.45) * np.sin(2 * np.pi * f0 * 3.5 * t)
    y = np.sin(2 * np.pi * f0 * t + mod) * np.exp(-t / decay)
    return y * np.minimum(1, t / 0.004)


def stereo(x, pan=0.0):
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    return np.stack([x * l * np.sqrt(2), x * r * np.sqrt(2)], axis=1)


# ---------------------------------------------------------------- effects
def sfx(kind, k, beats):
    """One synthesised effect. k varies pitch so repeated cues are not identical."""
    r = np.random.default_rng(1000 + k)
    if kind == "swell":  # the Sun swells: a short riser that peaks at its end
        t = tt(0.34)
        e = (t / t[-1]) ** 3
        y = np.sin(phase_of(np.linspace(260, 780, len(t)))) * 0.6 + bandpass(r.standard_normal(len(t)), 900, 5000) * 0.5
        return y * e
    if kind == "impact":  # flash + shockwave
        t = tt(1.6)
        boom = np.sin(phase_of(38 + 60 * np.exp(-t / 0.12))) * np.exp(-t / 0.42)
        burst = lowpass(r.standard_normal(len(t)), 1800) * np.exp(-t / 0.05)
        shimmer = (np.sin(2 * np.pi * 2350 * t) + 0.7 * np.sin(2 * np.pi * 3520 * t)) * np.exp(-t / 0.7) * 0.12
        return boom + 0.55 * burst + shimmer
    if kind == "whoosh":
        d = 0.9
        y = sweep_noise(d, lambda u: 380 * (2400 / 380) ** np.sin(np.pi * u) if u < 1 else 380, 0.7)
        t = tt(d)
        return y * np.sin(np.pi * t / d) ** 2
    if kind == "dive":  # rising rush into a close-up, peaks near the end
        d = 1.2
        y = sweep_noise(d, lambda u: 250 * (3200 / 250) ** (u ** 1.5), 0.6)
        t = tt(d)
        e = (t / d) ** 2.2 * np.exp(-np.maximum(0, t - 0.95 * d) / 0.05)
        sub = np.sin(phase_of(np.linspace(42, 70, len(t)))) * (t / d) ** 2 * 0.6
        return y * e + sub * np.exp(-np.maximum(0, t - 0.95 * d) / 0.08)
    if kind == "pop":
        t = tt(0.16)
        f = (720 + 380 * r.random()) * (1 + 0.6 * np.exp(-t / 0.012))
        return np.sin(phase_of(f)) * np.exp(-t / 0.035) * np.minimum(1, t / 0.001)
    if kind == "fog":
        t = tt(2.2)
        e = np.sin(np.pi * np.minimum(t / 2.2, 1)) ** 1.5
        air = lowpass(r.standard_normal(len(t)), 900) * 0.8 + highpass(r.standard_normal(len(t)), 5000) * 0.08
        pad = (np.sin(2 * np.pi * midi(62) * t) + np.sin(2 * np.pi * midi(69) * 1.003 * t)) * 0.15
        return (air + pad) * e
    if kind == "chime":
        return bell(midi([86, 90, 93][k % 3]), 2.2, 1.0)
    if kind == "pin":
        t = tt(0.25)
        return np.sin(2 * np.pi * 1180 * t) * np.exp(-t / 0.03) * 0.6 + np.sin(phase_of(120 + 80 * np.exp(-t / 0.02))) * np.exp(-t / 0.05)
    if kind == "tap":
        t = tt(0.07)
        return highpass(r.standard_normal(len(t)), 2500) * np.exp(-t / 0.004) * 0.6 + np.sin(2 * np.pi * (1800 + 1400 * r.random()) * t) * np.exp(-t / 0.018) * 0.5
    if kind == "slam":
        t = tt(0.6)
        return np.sin(phase_of(55 + 70 * np.exp(-t / 0.05))) * np.exp(-t / 0.14) + highpass(r.standard_normal(len(t)), 1500) * np.exp(-t / 0.012) * 0.5
    if kind == "tick":
        t = tt(0.05)
        return np.sin(2 * np.pi * (2900 + 500 * r.random()) * t) * np.exp(-t / 0.007) + highpass(r.standard_normal(len(t)), 4000) * np.exp(-t / 0.003) * 0.4
    if kind == "drone":  # rises from the first tab to the moment the dark hits
        d = max(1.0, beats["dark"] - beats["_drone_t"])
        t = tt(d)
        u = t / d
        y = (np.sin(2 * np.pi * midi(38) * t) + 0.8 * np.sin(2 * np.pi * midi(38) * 1.006 * t) + 0.5 * np.sin(2 * np.pi * midi(45) * 0.997 * t))
        n = r.standard_normal(len(t))
        lo = lowpass(n, 300) * 0.5 + bandpass(n, 300, 1400) * 0.4 * u
        return (y * 0.6 + lo) * (u ** 2.5) * np.exp(-np.maximum(0, t - d + 0.03) / 0.02)
    if kind == "click":
        t = tt(0.06)
        a = np.sin(2 * np.pi * 1900 * t) * np.exp(-t / 0.006)
        b = np.zeros_like(t)
        o = int(0.014 * SR)
        b[o:] = (np.sin(2 * np.pi * 2700 * t) * np.exp(-t / 0.008))[: len(t) - o]
        return a + 0.7 * b
    if kind == "blip":
        t = tt(0.14)
        return np.sin(phase_of(np.linspace(1400 + 200 * k, 1650 + 200 * k, len(t)))) * np.exp(-t / 0.045)
    if kind == "hit":  # the darkness reaches the Earth
        t = tt(3.0)
        boom = np.sin(phase_of(30 + 32 * np.exp(-t / 0.25))) * np.exp(-t / 1.0)
        body = lowpass(r.standard_normal(len(t)), 420) * np.exp(-t / 0.3) * 0.7
        return boom + body
    if kind == "lights":  # city lights switching on, unevenly
        t = tt(1.0)
        y = np.zeros_like(t)
        for i in range(16):
            o = int(r.random() ** 0.8 * 0.85 * SR)
            n = int(0.012 * SR)
            f = 2000 + 3000 * r.random()
            y[o:o + n] += np.sin(2 * np.pi * f * tt(0.012)) * np.exp(-tt(0.012) / 0.003) * (0.5 + 0.5 * r.random())
        return y
    if kind == "rewind":  # tape rewinding: chirps that speed up, under a warbling hiss
        d = 0.85
        t = tt(d)
        y = np.zeros_like(t)
        pos = 0.0
        while pos < d - 0.05:
            n = int(0.05 * SR)
            o = int(pos * SR)
            seg = np.sin(phase_of(np.linspace(2600, 700, n))) * np.hanning(n)
            y[o:o + n] += seg[: len(y) - o]
            pos += 0.075 - 0.035 * (pos / d)
        hiss = bandpass(r.standard_normal(len(t)), 1500, 7000) * (0.5 + 0.5 * np.sin(2 * np.pi * 26 * t)) * 0.35
        return (y * 0.7 + hiss) * np.sin(np.pi * t / d) ** 0.7
    if kind == "drop":  # the headset falls and lands, with a spring
        d = 1.0
        t = tt(d)
        land = 0.26
        whistle = np.sin(phase_of(np.linspace(1700, 650, len(t)))) * (t < land) * (t / land) ** 2 * 0.35
        after = np.maximum(0, t - land)
        clunk = (np.sin(phase_of(90 + 140 * np.exp(-after / 0.02))) * np.exp(-after / 0.06) + highpass(r.standard_normal(len(t)), 1800) * np.exp(-after / 0.01) * 0.6) * (t >= land)
        boing = np.sin(phase_of(260 * (1 + 0.18 * np.sin(2 * np.pi * 9 * after)))) * np.exp(-after / 0.32) * (t >= land) * 0.45
        return whistle + clunk + boing
    if kind == "ring":
        t = tt(1.0)
        return np.sin(phase_of(880 * (1 - 0.04 * t))) * np.exp(-t / 0.4) * np.minimum(1, t / 0.01)
    if kind == "sparkle":
        t = tt(1.8)
        y = np.zeros_like(t)
        notes = [86, 90, 93, 97, 98, 102]
        for i in range(12):
            o = int((0.06 * i + 0.02 * r.random()) * SR)
            b = bell(midi(notes[i % len(notes)]), 0.6, 0.18, 0.6)
            y[o:o + len(b)] += b[: len(y) - o] * 0.5
        return y
    if kind == "zip":
        t = tt(0.32)
        return np.sin(phase_of(np.linspace(480, 2600, len(t)))) * (t / t[-1]) ** 1.5 * np.exp(-np.maximum(0, t - 0.3) / 0.01)
    if kind == "chord":  # the shortlist resolves
        d = 2.8
        y = np.zeros(int(d * SR))
        for i, m in enumerate([74, 78, 81, 85, 88]):
            o = int(0.035 * i * SR)
            b = fm_bell(midi(m), d - 0.2, 1.4, 1.6)
            y[o:o + len(b)] += b[: len(y) - o] * 0.6
        return y
    if kind == "photon":  # rises into the moment it lands
        t = tt(0.5)
        return np.sin(phase_of(np.linspace(700, 2600, len(t)))) * (t / t[-1]) ** 2 * 0.7 + highpass(r.standard_normal(len(t)), 6000) * (t / t[-1]) ** 3 * 0.15
    if kind == "land":
        t = tt(1.6)
        return bell(midi(93), 1.6, 0.9) * 0.8 + np.sin(phase_of(140 + 60 * np.exp(-t / 0.02))) * np.exp(-t / 0.06) * 0.6
    if kind == "reveal":  # into the title: a reverse-swell into a bright chord
        d = 4.0
        pre = 0.45
        t = tt(d)
        riser = highpass(r.standard_normal(len(t)), 3000) * (t < pre) * (t / pre) ** 3 * 0.4
        y = np.zeros_like(t)
        for i, m in enumerate([74, 81, 86, 90, 93]):
            b = fm_bell(midi(m), d - pre, 2.2, 1.2)
            o = int((pre + 0.02 * i) * SR)
            y[o:o + len(b)] += b[: len(y) - o] * 0.5
        return riser + y
    raise ValueError(kind)


# ---------------------------------------------------------------- music
CHORDS = {
    "Dmaj9": [50, 57, 61, 64, 66], "Gmaj7": [55, 59, 62, 66], "Bm9": [47, 54, 57, 61, 62], "Em9": [52, 55, 59, 62, 66],
    "Asus4": [57, 62, 64], "A": [57, 61, 64], "Bm": [59, 62, 66], "G6": [55, 59, 62, 64], "F#m": [54, 57, 61],
    "Dm": [50, 53, 57, 62], "Gmaj9": [55, 59, 62, 66, 69], "A6": [57, 61, 64, 66], "A7sus": [57, 62, 64, 67],
}
ROOTS = {"Dmaj9": 38, "Gmaj7": 43, "Bm9": 35, "Em9": 40, "Asus4": 45, "A": 45, "Bm": 47, "G6": 43, "F#m": 42, "Dm": 38, "Gmaj9": 43, "A6": 45, "A7sus": 45}


def pad_tone(f, dur, attack=0.9, release=1.8, cutoff=1400.0):
    n = int((dur + release) * SR)
    t = np.arange(n) / SR
    vib = 1 + 0.0025 * np.sin(2 * np.pi * 0.23 * t)
    out = np.zeros((n, 2))
    for cents, pan in ((-7, -0.6), (0, 0.0), (7, 0.6)):
        ph = 2 * np.pi * f * 2 ** (cents / 1200) * np.cumsum(vib) / SR
        y = sum(np.sin(h * ph + 0.3 * h) / h ** 1.2 for h in range(1, 8))
        out += stereo(y, pan)
    env = np.minimum(1, t / attack) * np.clip((dur + release - t) / release, 0, 1)
    out *= env[:, None] / 3
    return lowpass(out, cutoff)


def music(beats, length):
    B = beats
    rw0, rw1 = B["_rw_start"], B["_rw_start"] + 0.8
    # (start, chord, cutoff, arpeggio: 0 none, 1 sparse, 2 eighths, 3 pulse)
    plan = [
        (0.0, "Dmaj9", 1300, 1), (B["vague"] - 0.2, "Gmaj7", 1100, 1), (B["matters"] - 0.4, "Bm9", 1100, 1),
        (B["but"] - 0.3, "Em9", 1300, 1), (B["everyone"] - 0.3, "Asus4", 1300, 1),
        (B["tab"] - 0.4, "Bm", 1000, 3), (B["form"] - 0.3, "G6", 950, 3), (B["and14"] - 0.2, "F#m", 800, 3),
        (B["dark"], "Dm", 420, 0),
        (rw1 + 0.05, "Dmaj9", 1500, 1), (B["words"] - 0.2, "Gmaj9", 1600, 2), (B["listen"] - 0.2, "Bm9", 1600, 2),
        (B["age"] - 0.1, "Gmaj7", 1700, 2), (B["match"] - 0.2, "A6", 1800, 2), (B["doctors"] - 0.2, "Bm9", 1800, 2),
        (B["notEveryone"] - 0.2, "G6", 1800, 2), (B["shortlist"] - 0.2, "A", 1900, 2), (B["scrolling"] - 0.2, "Gmaj7", 1700, 1),
        (B["fits"] - 0.4, "Asus4", 1900, 2), (B["fits"] + 0.3, "A", 2000, 2), (B["specific2"] - 0.3, "Gmaj9", 2000, 2),
        (B["voice"] - 0.2, "A7sus", 2100, 2), (B["title"] - 0.05, "Dmaj9", 2400, 1),
    ]
    out = np.zeros((length, 2))
    beat = 60 / 72.0
    for i, (t0, name, cut, arp) in enumerate(plan):
        t1 = plan[i + 1][0] if i + 1 < len(plan) else length / SR - 2.2
        last = i == len(plan) - 1
        dur = max(0.4, t1 - t0 + (0.0 if last else 0.25))
        rel = 3.2 if last else 1.6
        vel = 1.0 if name != "Dm" else 0.8
        for m in CHORDS[name]:
            y = pad_tone(midi(m), dur, attack=0.9 if not last else 0.25, release=rel, cutoff=cut) * vel * 0.16
            a = int(max(0, t0 - 0.15) * SR)
            out[a:a + len(y)] += y[: max(0, length - a)]
        # sub
        n = int((dur + rel) * SR)
        ts = np.arange(n) / SR
        root = midi(ROOTS[name])
        sub = np.sin(2 * np.pi * root * ts) * np.minimum(1, ts / 0.6) * np.clip((dur + rel - ts) / rel, 0, 1) * 0.16
        a = int(max(0, t0 - 0.1) * SR)
        out[a:a + n] += stereo(sub)[: max(0, length - a)]
        # bells
        tones = [m + 12 for m in CHORDS[name]]
        step = {1: beat * 2, 2: beat / 2, 3: beat / 2}.get(arp)
        if step:
            k, tb = 0, t0 + 0.05
            while tb < t1 - 0.05:
                if arp == 3:
                    m, dec, v = tones[0] - 12, 0.25, 0.10   # the search: a muted repeated note
                else:
                    m = tones[(k * 2 + (k // len(tones))) % len(tones)]
                    dec, v = (1.6, 0.12) if arp == 1 else (1.0, 0.085)
                b = fm_bell(midi(m), 2.4, dec, 1.4 if arp != 3 else 0.6) * v
                a = int(tb * SR)
                pan = 0.35 if k % 2 else -0.35
                out[a:a + len(b)] += stereo(b, pan)[: max(0, length - a)]
                k += 1
                tb += step
    # final chord strum on the title
    for i, m in enumerate([74, 78, 81, 85, 88, 93]):
        b = fm_bell(midi(m), 6.0, 2.6, 1.3) * 0.11
        a = int((B["title"] + 0.03 * i) * SR)
        out[a:a + len(b)] += stereo(b, -0.4 + 0.16 * i)[: max(0, length - a)]

    # room: a stereo exponential tail
    ir_n = int(3.2 * SR)
    ti = np.arange(ir_n) / SR
    ir = np.stack([RNG.standard_normal(ir_n), RNG.standard_normal(ir_n)], 1) * np.exp(-ti / 0.85)[:, None]
    ir = lowpass(ir, 5500)
    ir /= np.sqrt((ir ** 2).sum(0, keepdims=True))
    wet = np.stack([sig.fftconvolve(out[:, c], ir[:, c])[:length] for c in range(2)], 1)
    mix = out * 0.8 + wet * 0.55

    # the rewind: the last three seconds of music played backwards, fast
    a, b = int(rw0 * SR), int(rw1 * SR)
    u = np.arange(b - a) / (b - a)
    src_t = rw0 - 3.0 * (u * u * (3 - 2 * u))
    idx = np.clip(src_t * SR, 0, length - 2)
    i0 = idx.astype(int)
    fr = (idx - i0)[:, None]
    rev = mix[i0] * (1 - fr) + mix[i0 + 1] * fr
    xf = int(0.02 * SR)
    w = np.ones(b - a)
    w[:xf] = np.linspace(0, 1, xf)
    w[-xf:] = np.linspace(1, 0, xf)
    mix[a:b] = mix[a:b] * (1 - w[:, None]) + rev * w[:, None] * 0.9
    # fade out the last second and a half
    fo = int(1.5 * SR)
    mix[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
    return mix


# ---------------------------------------------------------------- mix + master
def short_rms_db(x, win=0.05):
    m = x if x.ndim == 1 else x.mean(axis=1)
    n = int(win * SR)
    k = len(m) // n
    r = np.sqrt((m[: k * n].reshape(k, n) ** 2).mean(1))
    return db(r)


def true_peak(x):
    up = sig.resample_poly(x, 4, 1, axis=0)
    return db(np.abs(up).max())


def limiter(x, ceiling_db, look=0.003, release=0.12):
    """Look-ahead peak limiter driven by a 4x oversampled (true-peak) detector."""
    from scipy.ndimage import minimum_filter1d
    up = np.abs(sig.resample_poly(x, 4, 1, axis=0)).max(axis=1)
    det = up[: len(x) * 4].reshape(-1, 4).max(axis=1)
    need = np.minimum(1.0, gain_db(ceiling_db) / np.maximum(det, 1e-9))
    la = max(1, int(look * SR))
    g = minimum_filter1d(need, size=2 * la + 1)
    a = np.exp(-1 / (release * SR))
    out = np.empty_like(g)
    cur = 1.0
    for i, v in enumerate(g.tolist()):
        cur = v if v < cur else a * cur + (1 - a) * v
        out[i] = cur
    win = np.hanning(2 * la + 1)
    smooth = sig.convolve(out, win / win.sum(), mode="same")
    return x * np.minimum(smooth, out)[:, None]


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--film", default=str(ROOT))
    args = ap.parse_args()
    global BUILD
    BUILD = Path(args.film).resolve() / "build"
    ev = json.loads((BUILD / "events.json").read_text())
    beats = dict(ev["beats"])
    beats["_rw_start"] = ev["rw"]["start"]
    duration = ev["duration"]
    length = int(round(duration * SR))

    v, vsr = sf.read(BUILD / "narration.wav", dtype="float64")
    if vsr != SR:
        g = np.gcd(SR, vsr)
        v = sig.resample_poly(v, SR // g, vsr // g)
    voice = np.zeros((length, 2))
    voice[: min(length, len(v))] = stereo(v[:length])
    vr = short_rms_db(voice)
    ref = np.percentile(vr[vr > -45], 80)

    meter = pyln.Meter(SR)
    v_lufs = meter.integrated_loudness(voice)

    # effects, each peak on its frame
    fx = np.zeros((length, 2))
    base = {"impact": -4, "hit": -4, "drone": -8, "whoosh": -7, "dive": -6, "rewind": -5, "chime": -8, "pop": -9, "tap": -13,
            "tick": -11, "slam": -6, "click": -9, "blip": -11, "lights": -10, "drop": -5, "ring": -10, "sparkle": -9, "zip": -9,
            "chord": -7, "photon": -9, "land": -7, "reveal": -6, "swell": -8, "fog": -9, "pin": -6}
    counts = {}
    for e in ev["sfx"]:
        kind = e["kind"]
        k = counts.get(kind, 0)
        counts[kind] = k + 1
        if kind == "drone":
            beats["_drone_t"] = e["t"]
        y = sfx(kind, k, beats)
        y = np.asarray(y, dtype=float)
        env = np.abs(sig.hilbert(y)) if len(y) < 600000 else np.abs(y)
        env = sig.convolve(env, np.ones(480) / 480, mode="same")
        peak_off = np.argmax(env) / SR
        level = min(ref + base[kind] + 0.5 * e.get("gain", 0), ref - 4)
        cur = short_rms_db(y).max()
        y = y * gain_db(level - cur)
        pan = 0.0 if kind in ("impact", "hit", "drone", "reveal", "rewind", "chord") else ((k * 0.37) % 1.2 - 0.6) * 0.5
        t_peak = round(e["t"] * FPS) / FPS
        if kind == "drone":
            t_peak = round(beats["dark"] * FPS) / FPS
        start = int(round((t_peak - peak_off) * SR))
        ys = stereo(y, pan)
        a, b = max(0, start), min(length, start + len(ys))
        if b > a:
            fx[a:b] += ys[a - start:b - start]

    # music: 7 dB under the voice, +5 dB under the title
    mus = music(beats, length)
    m_lufs = meter.integrated_loudness(mus[: int(beats["title"] * SR)])
    mus *= gain_db(v_lufs - 7 - m_lufs)
    tl = np.arange(length) / SR
    swell = 1 + (gain_db(5) - 1) * np.clip((tl - (beats["title"] - 0.3)) / 1.4, 0, 1)
    mus *= swell[:, None]

    mix = highpass(voice + mus + fx, 20)
    # master: -14 LUFS integrated, -2.2 dBTP
    for _ in range(4):
        lufs = meter.integrated_loudness(mix)
        mix *= gain_db(-14.0 - lufs)
        mix = limiter(mix, -2.6)  # AAC adds ~0.15 dB; the encoded file stays under -2.2 dBTP
    lufs = meter.integrated_loudness(mix)
    tp = true_peak(mix)
    sf.write(BUILD / "soundtrack.wav", mix.astype(np.float32), SR, subtype="PCM_24")
    sf.write(BUILD / "music_only.wav", (mus * gain_db(-14.0 - lufs)).astype(np.float32), SR, subtype="PCM_24")
    m_rel = meter.integrated_loudness(mus[: int(beats["title"] * SR)]) - v_lufs
    print(f"voice {v_lufs:.1f} LUFS, music {m_rel:+.1f} dB vs voice, master {lufs:.2f} LUFS, true peak {tp:.2f} dBTP, cues {sum(counts.values())}")


if __name__ == "__main__":
    main()
