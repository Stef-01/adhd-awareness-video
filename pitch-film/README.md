# ADHDme pitch films

Two 60-second films about ADHDme, each drawn entirely in code as one HTML file.
`window.seek(t)` draws frame `t` and nothing else moves the picture: no timers,
no CSS animation, and every random number is seeded. They share one toolchain
(`tools/`) for voice, timing, rendering, sound and encoding.

| | `space/` | `pov/` |
|---|---|---|
| Idea | "What if ADHD help was specific?" HELP is a fogged Sun; the search spreads darkness to your pin; ADHDme rewinds it | You, at 1am, then the next morning: the endless list, then telling ADHDme what you need and getting three doctors who fit |
| Look | Flat space explainer: Fredoka, captions in caps, a WebGL globe | Your hands, your phone, your room: ADHDme's own palette (`src/theme.ts`), Inter and the real logo lockup |
| Voices | One narrator | Narrator, plus "you" speaking into the app |
| Length | 60.0 s | 59.6 s |
| Contact sheet | `space/contact-sheet.jpg` | `pov/contact-sheet.jpg` |

## What the films claim, and what they don't

Both scripts were checked against what the repo says ADHDme is. It is a vetted
list of clinicians who assess adults. They are trained in ADHD and interviewed
for how they practise. Each listing says whether they work in person or online,
and shows costs before you book. You book with the clinician directly, and the
list is free.

Both scripts were also checked against what it says ADHDme cannot do
(`src/carousels/CX44WhatADirectoryCannot.tsx`). Neither film says or shows that
ADHDme gets anyone seen faster, guarantees availability, assesses, diagnoses,
treats, or books for you. There are no statistics, no testimonials (the POV film
never shows a face and ends before any appointment), no villains, and no names
of clinics or clinicians. Both end cards carry the repo's standard line:
"ADHDme is a public good directory. Assessment and diagnosis are made by the
listed clinicians."

Two details depend on what a listing carries, and the repo does not confirm either:

- `space/`: the CITY tag ("your age, your city") assumes location is a match
  field. The repo confirms online or in person, but never a location filter.
- `pov/`: "Woman doctor" assumes clinician gender is a field. It appears only in
  the NGO film's match cards (`src/ngo/AdhdNgo.tsx`).

## Script: `pov/`

Voices are kokoro-onnx, run locally. The narrator is a 60/40 blend of `bm_george`
and `am_michael`; "you" is a 60/40 blend of `af_heart` and `bf_emma`. Word times
come from faster-whisper. The bold word fires the event.

| Time | Who | Line | What it triggers |
|---|---|---|---|
| 0.45 | narrator | It's **1am**, and a **reel** just described your **whole** life. | POV caption; the reel's six half-finished tasks; a double-tap like |
| 4.80 | narrator | So you **search** for an ADHD **doctor**. | You type "adhd doctor near me", key by key |
| 7.71 | narrator | And get a **list** that never **ends**. | Results load; your thumb flicks, and flicks again |
| 10.05 | narrator | Do they see **adults**? Do they do **online**? What will it **cost**? | Three questions pop out beside the phone |
| 15.03 | narrator | You **close** the app. **Again**. | 1:47am, the screen goes dark, so does the room |
| 17.63 | narrator | Next **morning**, you try **ADHDme**. | Light sweeps in; the kitchen table; the app opens |
| 20.68 | narrator | No **tick** boxes. You just **tell** it what you need. | A tick-box form is flicked away; you hold the mic |
| 24.40 | you | I'm **thirty-four**, and I think I've had this since **school**. I work **nights**, so **online** is easier. I'd feel better seeing a **woman**. And I need to know the **cost** before I **book**. | Your words transcribe as you say them |
| 33.90 | narrator | It **picks** out what matters to you. | Four phrases light up and lift out as chips |
| 36.25 | narrator | Then builds a **short** list out of what you actually **said**. | Three cards; dashed links from each chip into each card |
| 40.00 | narrator | Each one **trained** in ADHD, and **interviewed** for how they practise. | Both checks stamped onto every card |
| 44.97 | narrator | The **price** is on it, before you book. | The price row lights on every card |
| 47.66 | narrator | You still make the **call**. | You open the first match: "You book with them directly." |
| 49.46 | narrator | But this time, you **know** who you're **calling**. | Call clinic; Australian ringback; the phone goes to your ear |
| 52.48 | narrator | **ADHDme**. The list is **free** to use. | The lockup from `src/adhd/graphics/Logo.tsx`; the standard line |

## Script: `space/`

The narrator is the same blend, at 163 wpm.

| Time | Line | What it triggers |
|---|---|---|
| 0.35 | What if ADHD help was **specific**? | Tight on HELP at 2.25x; the Sun swells 6%, snaps back, flash and shockwave, pull back to 1x |
| 2.96 | Right now, help is **everywhere**. | HELP labels pop up all over the frame |
| 4.96 | And it's **vague**. | The Sun fogs out, the HELP letters drift apart |
| 6.21 | You are **seen**. You are **valid**. Every story **matters**. | Pull back; three awareness stars; the astronaut shrugs |
| 10.23 | All **true**. | The astronaut nods |
| 11.40 | But then **you** go looking for an actual doctor. | Dive to 2.3x with light streaks; the YOU pin drops on Australia |
| 14.27 | Directories that list **everyone**. | 90 pins rain across the continent |
| 16.71 | So you open a **tab**. Then **another**. Then **forty**. | Tab strip and counter slam in; long pull back to 0.42x; the OVERWHELM front leaves the Sun |
| 20.93 | Then a **form** asks you to describe your brain in a **dropdown**. | The pin morphs into a form; FINE / NOT FINE / OTHER; the astronaut squints |
| 24.73 | And for an ADHD brain, that's where the search goes **dark**. | The front sweeps the Earth in 0.7 s, city lights flicker on, the counter turns gold |
| 29.23 | ADHDme **flips** it. | 0.8 s rewind on the story clock; tabs close, the dark retracts, the pins fly back up |
| 31.13 | You just **talk**. | A headset drops onto the astronaut; voice rings from the YOU pin |
| 32.40 | Out loud, in your own **words**. | Words leave the pin as photons and form an orbit |
| 34.51 | We **listen** for what matters. | The orbit draws itself |
| 36.40 | Your **age**, your **city**, what's actually going **on**. | AGE, CITY, WHAT'S GOING ON ride the orbit |
| 39.57 | Then we **match** you with **doctors** who treat people like **you**. | Tags dive into the pin; zoom to 6x on Australia; doctor pins pop; dashed links to YOU |
| 43.07 | Not **everyone**. | The far pins drop out |
| 44.34 | A **shortlist**. | The linked pins merge into three gold pins |
| 45.57 | So you stop **scrolling**, and start with someone who **fits**. | The astronaut relaxes; a gold photon lands on YOU; START HERE |
| 48.90 | Help that's **specific**. | Pull back; the fog snaps back into a sharp Sun, flash, shockwave |
| 50.47 | In your own **voice**. | A SPECIFIC photon crosses to YOU; voice rings |
| 52.04 | **ADHDme**. | Title |
| 53.57 | ADHD **care**, matched by voice. | Tagline and the standard line; the music swells 5 dB and resolves |

## Rebuild

```sh
cd pitch-film && npm i                                    # playwright-core only
python3 tools/voice.py  --film pov --models <dir>         # kokoro-v1.0.onnx + voices-v1.0.bin
python3 tools/inject.py --film pov --font inter=assets/Inter-latin.woff2 --font slab=assets/RobotoSlab-latin.woff2
FILM=pov node tools/render.mjs events pov/build/events.json   # the cue list the film defines
python3 tools/audio_pov.py                                # or: tools/audio.py --film space
FILM=pov node tools/render.mjs frames pov/out/frames [from] [to]   # run several ranges in parallel
python3 tools/contact_sheet.py --film pov pov/contact-sheet.png
tools/encode.sh pov                                       # CRF 16 master, CRF 20 delivery
```

For `space/`, inject with `--font assets/fredoka-latin.woff2` and use
`tools/audio.py --film space`. Python needs `kokoro-onnx faster-whisper
soundfile scipy pyloudnorm pillow`. Open `<film>/index.html?t=12.5` in a browser
to see any single frame.

## Build notes

- **Camera.** Moves ease in-out cubic, zoom is interpolated in log space, and every
  pop is a damped spring (damping 0.42-0.5, frequency 12-16). On-screen text
  rises 1.3x its own height through a clip on ease-out-quint.
- **Render.** Headless Chromium, with WebGL on SwiftShader and the 2D canvas on the
  CPU. Two subframes are blended per frame (shutter 0.6). Vignette and grain are
  re-randomised 24 times a second. Encoded with libx264 at CRF 16 (master) and
  CRF 20 (delivery).
- **`space/` specifics.** It has two clocks: ambient time drives twinkle, spin and
  grain, and a separate story clock lets the search rewind while the stars keep
  moving. The globe is an orthographic sphere shader, 4x supersampled, from a
  4096x2048 map painted from longitude/latitude polygons. Its canvas covers
  2 x radius x zoom x 1.18 every frame, cropped only where it leaves the screen.
  The darkness front ramps from about 47 px/s to about 470 px/s near the Earth.
- **Sound.** Everything is synthesised in `tools/audio.py` and `tools/audio_pov.py`,
  so nothing needs a licence. Music sits 7 dB under the voice and swells 5 dB
  under the end card. Effects are peak-aligned to their frame and sit 4-10 dB
  under the voice (room tone, ticks and taps sit lower). The master is -14 LUFS
  with a -2.2 dBTP ceiling. Whisper still transcribes each finished mix with
  94-96% word match.
- **Fonts.** Fredoka and Inter (SIL OFL) and Roboto Slab (Apache 2.0) are embedded,
  and their licences are in `assets/`.
