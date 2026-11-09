# ADHDme pitch film

A 60-second animated pitch for ADHDme, in the flat space-explainer style: one
2D canvas plus one WebGL globe, drawn entirely in code, 1920x1080 at 30 fps.
The whole film is `index.html`. `window.seek(t)` draws frame `t` and nothing
else moves the picture: no timers, no CSS animation, every random number seeded.

The question it asks is "What if ADHD help was specific?" HELP is the Sun:
everywhere, warm, and vague. You are a pin in south-east Australia. The old
search (a directory that lists everyone, forty tabs, a dropdown for your brain)
spreads darkness out from the fog until it reaches you. ADHDme rewinds the
search, you talk instead, and a shortlist finds its way back to your pin.

## Script and beats

Voice: kokoro-onnx, run locally (a 60/40 blend of `bm_george` and `am_michael`),
163 wpm, 0.24 s between sentences and a 0.36 s beat before the reveal. Word times
come from faster-whisper (`small.en`), and Whisper heard every sentence of the dry
read correctly. Every event fires on the word in bold.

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
| 53.57 | ADHD **care**, matched by voice. | Tagline; the music swells 5 dB and resolves; the astronaut waves |

`tools/contact_sheet.py` renders one frame per beat (`contact-sheet.jpg`).

### What the film does not claim

The script was checked against `src/carousels/CX44WhatADirectoryCannot.tsx`,
the list of things ADHDme says it cannot do. The film never says or shows that
ADHDme gets anyone seen faster, guarantees availability, assesses, or treats.
The rewind undoes the search, not a waiting list. There are no statistics on
screen: forty tabs is a joke about a search, and the shortlist shows three pins
without a number attached.

## Rebuild

```sh
cd pitch-film && npm i                                  # playwright-core only
python3 tools/voice.py --models <dir>                   # kokoro-v1.0.onnx + voices-v1.0.bin
python3 tools/inject.py --font assets/fredoka-latin.woff2
node tools/render.mjs events build/events.json          # the cue list the film defines
python3 tools/audio.py                                  # music, effects, mix, master
node tools/render.mjs frames out/frames [from] [to]     # run several ranges in parallel
tools/encode.sh                                         # CRF 16 master, CRF 20 delivery
```

Python needs `kokoro-onnx faster-whisper soundfile scipy pyloudnorm pillow`.
Open `index.html?t=12.5` in a browser to see any single frame.

## Build notes

- **Camera.** Moves ease in-out cubic, zoom is interpolated in log space, and every
  pop is a damped spring (damping 0.42-0.5, frequency 12-16).
- **Clocks.** There are two. Ambient time drives twinkle, spin, bob and grain. The
  story clock drives the search, so the rewind runs the search backwards while the
  stars keep twinkling forwards.
- **Globe.** An orthographic sphere in a fragment shader, 4x supersampled, from a
  4096x2048 map painted from longitude/latitude polygons. The canvas covers
  2 x radius x zoom x 1.18 every frame, cropped only where it leaves the screen.
- **Darkness front.** It leaves the Sun at about 47 px/s and ramps to about 470 px/s
  near the Earth, so it crosses the planet in 0.7 s.
- **Render.** Headless Chromium, with WebGL on SwiftShader and the 2D canvas on the
  CPU. Two subframes are blended per frame (shutter 0.6), then encoded with libx264
  at CRF 16 (master) and CRF 20 (delivery).
- **Sound.** Everything is synthesised in `tools/audio.py`, so nothing needs a licence:
  the music bed and one effect per event kind. The music sits 7 dB under the voice,
  resolves on the title and swells 5 dB under it. Effects are peak-aligned to their
  frame and sit 4-10 dB under the voice; the many tiny ticks and taps sit lower.
  The master is -14 LUFS with a -2.2 dBTP ceiling.
