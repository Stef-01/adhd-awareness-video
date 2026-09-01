# ADHDme — the journey

**31 August 2026.** `AdhdNgo` · 1080×1920 · 30fps · **3600 frames = 2:00 exactly**
Source: `src/ngo/AdhdNgo.tsx`. Twelve scenes plus the standard end card.

Shown to organisations — NGOs, community services, anyone who might send someone
here — to answer *"what actually happens if I refer someone to you?"* by showing
it rather than arguing it.

---

## What changed, and why

The first build of this film was a twelve-scene argument aimed at a service
manager: your caseload, your referral list, the ring-around, what we are not,
put it in your intake pack. It said true things and said far too many of them.

The direction was **"way more simple, like Uber"**: follow one customer through
the product. So the argument became a story, and the copy budget became **one
headline per scene, a second line only where the scene turns**. If a scene needs
a third line, the interface is not doing its job — fix the interface.

Then three corrections on top of that:

1. **$399 is the only number.** Comparative listing prices were invented and are
   gone. One clear price, once, on the listing she opened.
2. **It is not a chat.** It is one text box you talk to. The ten-bubble
   conversation was both wrong about the product and the most repetitive scene in
   the film.
3. **The picking is tailoring.** The matches are ranked on culture and life
   background — her words become the filter, visibly, before any listing appears.
4. **The sleep thread.** A mother of a toddler who has not slept properly in two
   years gets told that is why she cannot concentrate, and it is the single most
   reasonable-sounding way this gets missed. Only a clinician can separate the
   two, and the film shows one doing it.
5. **Stethoscopes.** Both consult scenes read as two anonymous shapes with no way
   to tell who the clinician was.

---

## The journey

| # | Scene | What happens |
|---|---|---|
| 1 | **Wondered** | She has wondered for two years. She types *adhd in women* and the autocomplete completes it: *symptoms · checklist · after a baby*. |
| 2 | **TheGP** | She gets one turn; he gets three. Hers: *"I can't finish anything. I've been like this since school."* His: *"You're too successful to have it." "You've got a uni degree."* Then the one the film turns on: *"You've got a toddler. You're not sleeping. That is all this is."* She does not reply — her head just drops. **And that was that.** |
| 3 | **SheTried** | **New.** A brush-off is not one bad appointment. She took the advice, because it was reasonable advice from a doctor: *in bed by nine · no screens after eight · cut the coffee · sleep when she sleeps*. Four ticks, all yes. *"Eighteen months of it. She still could not start anything."* |
| 4 | **TheSearch** | The clinics near her. Private psychiatric assessment does not have a price, it has a range — **$2,000 · $1,200 · $1,500 · $1,850** — and not being able to work out what it will cost is its own barrier. *"$1,200 to $2,000, to find out if she even has it."* |
| 5 | **TheReels** | The feed keeps telling her — and one tile carries her GP's own line back to her. |
| 6 | **OpensSite** | She opens adhdme.au. One button. |
| 7 | **TheSpeaking** | **The scene that does the most work.** Not a chat — *one text box she talks to*, the way you talk to ChatGPT. A placeholder, a microphone, and her own words transcribing in as one unbroken utterance: a woman · her family is Chinese and nobody in it thinks this is a real thing · no school reports, not in English · a toddler · *"I don't want to be told I'm too successful for this again"* · *"I think I might be twice exceptional."* No assistant replies. A clock runs to 0:58. |
| 8 | **TheOptions** | **The tailoring.** Her own words arrive first, as the criteria the list is filtered on — *woman · Chinese family · no school records · a toddler · no brush-off · twice exceptional*. Then four listings, each showing which of those needs it answers. The one she opens lifts out of the list and carries the price: **$399**. |
| 9 | **TheSwipe** | Two cards rotate away out of frame. The third stays and grows, spelling out the tailoring: understands Chinese family stigma · no school records needed · works around a toddler · knows twice exceptional · **$399**. |
| 10 | **TheRoom** | Same shot as scene 2, opposite outcome. *"Tell me about school."* Her bubble grows as she keeps going: *"I have never said this out loud."* Then: *"That makes sense."* **Heard. For the first time.** |
| 11 | **Behind** | The listing she picked flips over. We found her · checked her training · interviewed her · trained her further · gave her the resources. **None of this was on her screen.** |
| 12 | **WholeProduct** | One conversation. One price. One doctor already checked. |
| 13 | **End card** | *"Send someone here, and this is what happens."* |

**The turn of the film is scene 11.** The vetting is invisible to the patient and
it is the entire product. Scenes 1–10 exist so that the flip lands.

---

## Numbers and claims on screen

| On screen | Basis |
|---|---|
| **$399** on the matched GP | Given by Stefan as that GP's price. |
| **$2,000 · $1,850 · $1,500 · $1,200** on private psychiatry | Given by Stefan as the real spread. Varied on purpose: the barrier is not one number, it is that she cannot work out in advance what this will cost. |
| **Eighteen months** in scene 3 | Her story, not a statistic. It is how long she spent on the sleep advice. |
| Any other price | **None.** Two numbers in the whole film. The matched listings in scene 7 carry attributes only. |
| "price on enquiry" / "call for a quote" on the clinics in scene 3 | Deliberately not invented competitor prices. The point is opacity, which is also the setup for the transparent price in scene 7. |

| We found her · checked her training · interviewed her | The vetting, as stated in the slate. |
| **We trained her further · gave her the resources** | **New.** Stefan added this ("extra training and resources given by adhdme.au"). It goes beyond the slate's vetting-only framing, so if the slate is meant to stay the source of truth, that document needs the same addition. |
| The listing keywords (*Chinese-Australian*, *first-generation*, *mothers*, *maternal mental health*, *perinatal*, *twice exceptional*, *adult ADHD*) | Special interests and populations seen — the sort of thing a clinician profile actually carries. An earlier version used *"no school records"*, which was the giveaway: no clinic lists that, because it is her problem, not their attribute. |

**Absent on purpose:** no wait times anywhere, no clinician counts, no state
coverage, no prevalence figure (the 1-in-20 attribution from the previous cut is
gone — this film argues nothing, so it cites nothing). The clinical small print
stays in the post description, never burned in.

**One thing worth deciding before this goes out.** Scenes 7 and 8 assert that the
list can be filtered and ranked on *culture and life background* — Chinese family
stigma, no school records in English, hours that work around a toddler, twice
exceptional. That is the promise the film makes, and it means the listing surface
has to actually carry attributes at that resolution. If it carries fewer, the
chips in scene 7 are the shortlist of what to add.

**The correspondence between scenes 6 and 7 is load-bearing.** The `NEEDS` array
in scene 7 is lifted word for word out of `SPOKEN` in scene 6, because the whole
point is that the filter is *her sentence*. If one changes, change both.

---

## Caption / post description

> She had wondered for two years. Her GP told her she was too successful to have
> it, and that she had a uni degree.
>
> This is what happened when she used ADHDme instead: a minute saying what she
> actually needed — a woman, someone who understood why her family would not
> call this real, no school reports because they are not in English, a toddler at
> home — then four matches with the price on each one, before booking anything.
>
> The part she never saw is the part we do. Every clinician on the list was found,
> checked for training, interviewed about how they practise, and given further
> training and resources by us.
>
> If you work in a service that keeps meeting this wall, send people here:
> adhdme.au
>
> Assessment and diagnosis by AHPRA-registered clinicians. What can be prescribed
> and reviewed varies by state.

---

## Structure

Grounds rotate so no two adjacent scenes share one. Sequence lengths sum to
5510; eleven 10-frame transitions are absorbed between them, giving 5400.

| # | Scene | Frames | Ground | Framing | Copy |
|---|---|---|---|---|---|
| 1 | Wondered | 190 | ink | macro — no device, the search field fills the canvas | bottom, centred |
| 2 | TheGP | 440 | stone | wide — two figures, small, in a lot of empty room | top left |
| 3 | SheTried | 260 | **blueDeep** | inventory — a panel of ticks, on the one cool ground in the film | top left |
| 4 | TheSearch | 280 | tint | tilted −7°, bleeding off the base of frame | top left |
| 5 | TheReels | 180 | ink | full bleed — the feed edge to edge | bottom left, over a scrim |
| 6 | OpensSite | 150 | tint | **calm** — the one symmetrical shot in the film | top, centred |
| 7 | TheSpeaking | 480 | ink | close, pushing 1.10 → 1.20 as she speaks | top left |
| 8 | TheOptions | 360 | tint | full-bleed cards, no device | top left **and** bottom left |
| 9 | TheSwipe | 190 | ember | arc — cards rotating out of frame | **none for seven seconds**, then centred |
| 10 | TheRoom | 420 | stone | **close two-shot** — scene 2 pushed in, both cropped at the waist | top left |
| 11 | Behind | 340 | ink | flip, with a slow push | top left |
| 12 | WholeProduct | 208 | tint | type only | centred, middle |
| 13 | End card | 230 | ink | `wayFor("NGO", 3)` | centred |

Sequence lengths sum to
5510; eleven 10-frame transitions are absorbed between them, giving 5400.

| # | Scene | Frames | Ground | Framing | Copy |
|---|---|---|---|---|---|
| 1 | Wondered | 200 | ink | macro — no device, the search field fills the canvas | bottom, centred |
| 2 | TheGP | 420 | stone | wide — two figures, small, in a lot of empty room | top left |
| 3 | TheSearch | 280 | tint | tilted −7°, bleeding off the base of frame | top left |
| 4 | TheReels | 208 | ink | full bleed — the feed edge to edge | bottom left, over a scrim |
| 5 | OpensSite | 170 | tint | **calm** — the one symmetrical shot in the film | top, centred |
| 6 | TheSpeaking | 520 | ink | close, pushing 1.10 → 1.20 as she speaks | top left |
| 7 | TheOptions | 400 | tint | full-bleed cards, no device | top left **and** bottom left |
| 8 | TheSwipe | 220 | ember | arc — cards rotating out of frame | **none for eight seconds**, then centred |
| 9 | TheRoom | 460 | stone | **close two-shot** — scene 2 pushed in, both figures cropped at the waist | top left |
| 10 | Behind | 380 | ink | flip, with a slow push | top left |
| 11 | WholeProduct | 220 | tint | type only | centred, middle |
| 12 | End card | 240 | ink | `wayFor("NGO", 3)` | centred |

Sequence lengths sum to 3728; ten 10-frame and two 14-frame transitions are
absorbed between them, which is 128 frames, giving 3600.

**The shot list is the point.** An early pass put a centred phone and a top-left
headline in six consecutive scenes and read as a slide deck. Framing and copy
position now vary independently. Scene 5 is calm and centred *because* everything
either side of it is tilted, cropped or full-bleed; scene 8 is silent for eight
seconds because the swipe is visible and saying "she swiped" was telling the
audience what it could already see. Both only work as beats if they are the only
one of their kind.

**Transitions vary, and two of them mean something:** a clock wipe into scene 5,
where the film changes gear, and a flip into scene 10, which is the scene where
the listing flips. No dissolves — the house rule holds, because a dissolve
superimposes two headlines into mush.

### Harmony

Before this pass the film used 21 different type sizes and 11 different corner
radii, which is what made it feel unresolved even once the layout was correct.
Everything now comes from tokens at the top of the file:

| Token | Values |
|---|---|
| `TYPE` | 116 payoff · 100 headline · 88 long headline · 72 loud turn · 56 turn · 44 card name · 36 body · 30 chip · 26 clock |
| `R` | 16 · 24 · 32 · 56 (device only) · pills computed |
| `W` | 3 hairline · 5 rule · 7 mark |
| `GUT` 90 · `PAD` 48 · `MID` 540 |

Anything full-width is centred on `MID` and symmetric about it: the device
(150–930), the cards (90–990), the feed tiles (60–1020), both chip rows (each
exactly 850px including gaps, so they start at the same x), the buttons, the
microphone. Scene 2's two figures sit at 290 and 790 so their midpoint is 540.

Cards have one vertical alignment, not two: the avatar's left edge and the text
beneath it share an x. That was the fix for the scene 8 card, which had the name
at 400 and the reasons at 250.

Registered as `FILM-05` in `scripts/publish.mjs`, cover frame 2180 — the
tailoring: her words as the filter, the listings under them, one price.

---

## Narration

Generated, not committed. `public/voiceover/` is gitignored, so a fresh clone
renders the film **silent** and correct — regenerate with:

```
export ELEVENLABS_API_KEY=...
node scripts/generate-voiceover.mjs --eleven
```

Drop `--eleven` for a keyless rough cut on the macOS voice, useful for checking
pace and script before spending API calls.

### It does not read the screen

The first draft narrated the headlines, which is the fastest way to make an ad
sound like a corporate explainer: the viewer is told, at dictation speed, a
thing they are already reading. Every line now does something the picture
cannot.

| picture | narration |
|---|---|
| the third brush-off lands | *"and then he said the thing that's almost impossible to argue with"* — why it worked |
| a checklist, every box ticked | *"and when it didn't work, she assumed that was her fault too"* — what it cost her, which is nowhere on screen |
| the doctor's bubbles | *"whether any of this predated her daughter. It did. By about twenty years."* — reported, not read |
| the card she keeps, showing $399 | *"which she knew before she picked up the phone"* — what the number is worth, not what it says |

### Pacing is computed, not guessed

The generator runs **two passes**: synthesise and measure every line, then lay
them end to end — each starts at the later of its own `anchor` and the previous
line's end plus a breath (9 frames within a scene, 16 across a change).

That is not a nicety. The first version pinned one clip per scene to that
scene's start and let it end wherever it ended, which produced 73 seconds of
speech scattered through 120 seconds of film with the holes landing *mid-scene*.
Now a line cannot overlap the one before it, gaps are uniform rather than
accidental, and shortening a line pulls everything after it earlier instead of
leaving a hole.

`anchor` is the earliest frame a line may start, and it is what keeps narration
locked to picture: a line about the search results cannot drift back into the
scene before it, however long the previous line ran.

**Now: 20 clips, 92.1s of speech in 120s, largest gap 3.7s** — at the scene 8→9
change, where it reads as a beat. Overruns past a scene end are reported; a few
frames into a wipe is a sentence carrying over a cut and is fine, more than 25
is a bug.

### The voice

`IKne3meq5aSn9XLyUdCD` — **Charlie**, the only Australian voice on the default
ElevenLabs roster. The film is Australian to its bones and an American narrator
undercuts that before the first line is out.

He is male and young. **A mature Australian woman would suit a film about a
mother being dismissed considerably better**, and every such voice lives in the
shared library — which free-tier accounts cannot use over the API (400
`free_users_not_allowed`, 402 `paid_plan_required`). On a Creator plan:

```
node scripts/generate-voiceover.mjs --eleven --voice=LtXykOlb88eh0k6SD28d
```

That is Olivia — Australian, middle-aged, calm, narrative register. Nothing else
needs to change.

**There is no music bed.** An ad would normally have one; adding it means
sourcing a licensed track, which is a decision rather than a build step.

**The captions stay burned in.** The slate assumes mute and that has not changed
— the narration is for the cut played in a meeting or embedded in an email.

## Notes for whoever picks this up next

- `src/ngo` was added to the DIRS list in both `scripts/contrast-audit.mjs` and
  `scripts/layout-audit.mjs`, so this film is covered by `npm run verify`.
  Scenes are declared as non-exported `const X: React.FC` in one file precisely
  so the layout audit's scene regex sees them — `export const` does not match it,
  which is why the `adult/` and `gp/` film scenes are not currently audited.
- `scripts/check-reel.mjs` used to resolve composition sources only under
  `src/reels/`. It now accepts any `src/` path, which is what makes
  `node scripts/check-reel.mjs AdhdNgo` work.
- **SVG text does not wrap.** Every bubble and card label is hand-broken with an
  explicit width, and the layout audit's `svgLabelFits` check is what caught the
  scene 5 button overflowing by 53px. Keep giving it real widths to measure.
- **A 16:9 recut is not built.** Everything in this repo — `Copy.tsx`, both
  audits, the colourway table — is measured for 1080×1920, so this film is
  vertical like the rest. If it needs to play in a partnership meeting or sit in
  an email at 1920×1080, that is a separate build and the layouts do not carry
  over unchanged.
