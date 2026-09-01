# The performance spec

**31 August 2026.** What the ranking systems actually reward, an honest audit of
our format against it, and the rules every future reel has to pass.

The premise, and it is correct: **rigour that nobody sees helps nobody.** A
sourced reel buried at 400 impressions does less good than a sloppy one at
400,000. This document exists so we stop treating reach as somebody else's
problem.

---

## Part one · What actually ranks, on the record

Consistent across Hootsuite (15 July 2026), Buffer (21 Aug 2026), CreatorFlow
(24 Aug 2026), miraflow (11 Mar 2026) and Dataslayer, all citing Adam Mosseri:

**Three signals decide distribution.**

1. **Watch time** — total watch time *and replay rate*. Named the #1 ranking
   factor since January 2025.
2. **Sends per reach** — DM shares. Buffer: *"DM shares are king: for reels,
   sends via DM are the most heavily weighted signal for distribution."*
   CreatorFlow: **DM shares are 3–5× more valuable than likes** for reaching new
   audiences.
3. **Likes per reach** — a distant third.

**The finding that decides our whole strategy**, from miraflow: *Reels weight
shares and saves more heavily than raw retention, which means a reel that gets
heavily shared can succeed even if its retention is lower.*

Two more mechanics that matter:

- **Reels autoplay muted.** Blitzcut, 25 May 2026: *"A text overlay in the first
  1–2 seconds gives you a hook channel for the large percentage of viewers
  watching silently."* BrandGhost's test: watch your first 3 seconds with sound
  off; if you would not keep watching, rebuild the opening.
- **Length is now a signal of purpose**, and reels up to 3 minutes are being
  recommended to non-followers. Short-and-loopable and long-and-substantial are
  both viable. Medium-and-shapeless is not.

---

## Part two · The honest audit

I assumed our format was fighting the algorithm. Half of that was wrong.

### What we are already doing right, and should do harder

**Silent, typographic, text-first is correct.** Reels autoplay muted. A format
whose entire payload is legible with the sound off is aligned with how the
surface is actually consumed. Every creator adding burned-in captions is
converging on what we already are.

**Sourced, screenshot-worthy facts are send-bait**, and sends are the most
heavily weighted distribution signal there is. A reel that ends "copy that into
the replies" (TR09) is not a nice touch — it is aimed directly at the strongest
lever in the system. **We have been optimising for the right metric by accident.
Now do it on purpose.**

**Being unlike other ADHD content is a distribution asset, not just a brand
one.** The recommendation engine scores against a pool of candidates. Looking
different from the forty warm first-person reels around us is a feature.

### What is actively suppressing us

These are real and they are fixable.

**1. Dead air in the opening.** `Copy.tsx`'s `Beat` uses a `rise` — opacity and
translate from 0 over 18 frames. At frame 0 the hook is *invisible and moving*.
Meanwhile the artefact zone is usually empty until frame 60+. We are spending
the single most valuable second of the reel on a fade-in. Y02 deliberately holds
4 seconds before the headline; TR03's stamp lands at 5.4s. Those were good
editorial calls and bad distribution calls.

**2. No pattern interrupt.** The house build is one slow accumulation over
20–23 seconds. The retention guidance is a visual change roughly every 3
seconds. Several of our reels have two events in twenty seconds.

**3. The payoff is at the end.** Our grammar is hook → artefact → turn → end
card, with the turn at 60–80%. Anyone who leaves at 5 seconds got a headline and
some furniture. The most interesting thing we know is behind a 15-second paywall.

**4. Nothing loops.** Every reel ends on a static end card that sits for ~6
seconds. Replay rate is part of the #1 signal and we terminate hard, on our
least interesting frame, every single time.

**5. No send instruction.** TR09 is the only reel that tells you who to send it
to. The rest leave the strongest distribution lever unpulled.

**6. The end card is 190 frames of logo.** That is roughly a quarter of every
reel spent on the thing least likely to be watched, and it drags average watch
time down on every single asset in the library.

---

## Part three · The spec

Every new reel passes all nine. Existing reels get retrofitted in priority
order, cheapest first.

### S1 · The hook is fully legible at frame 0
No rise, no fade, no translate on the first line. It is already there when the
reel starts. `Beat` gets a `hard` variant that skips the animation.

### S2 · Something moves before frame 20
The artefact starts, or the hook completes a second clause, inside the first
0.6 seconds. No empty artefact zone at the open, ever.

### S3 · The sound-off test
Read only what is on screen in the first 3 seconds. If that is not enough to
make a person stop, the opening is wrong. Not "is it good" — *would you stop*.

### S4 · A visible change every 3 seconds
Count the events. A 22-second reel needs seven or more. A reveal, a number
landing, a colour flip, a strike-through, a cut. Slow accumulation is a film
technique and this is not film.

### S5 · The best fact goes in the first 5 seconds
Invert the grammar. Lead with the number, then explain it. RS02's real asset is
"7.38% to 10.84%" and it currently arrives at second 12. The turn can stay at
the end; the *evidence* cannot.

### S6 · It loops
The last frame flows into the first. Kill the static hold. Where the end card
must stay, it shortens to ~110 frames and ends on a frame that reads as the
beginning of something, not the end of it.

### S7 · Every reel names its recipient
One line, on screen or in the last two seconds: **who you send this to.** "Send
this to whoever said everyone's got it these days." That is the 3–5× lever and
it costs one line.

### S8 · Length matches shape — three tiers
- **8–12s · the send cut.** One fact, one source, one recipient. Loops hard.
  Built for shares, not retention. This tier does not exist yet and should be
  roughly a third of output.
- **20–24s · the standard reel.** What we make now, restructured to S1–S7.
- **45–90s · the explainer.** Now recommended to non-followers. We have nothing
  between 24s and the 60s films. RS14, PC06, TR07 and the whole CO block are
  better long.

### S9 · The caption is a second asset
First line is a standalone hook, because that is all that shows before "more".
Then the citation. Then the send instruction repeated. Captions are also the
searchable surface — write them for a person typing "is ADHD overdiagnosed"
into Instagram search.

### What does not change

No faces, no voiceover, no trending audio, no dance. Those are not what is
suppressing us and adopting them would cost the only thing we have that the
other forty accounts do not. The fix is structural, not cosmetic.

---

## Part four · The retrofit, in cost order

1. ~~**Add the send line to the 20 best-performing existing reels.**~~ **Done,
   1 Sep 2026.** One string each, no re-animation. The recipient is matched to
   each reel's own argument rather than a generic "share this" — A04 goes to
   whoever says you need an earlier night, K01 goes to your partner, S05 goes to
   both people arguing. D07 and K02 were left alone: both already say it inside
   their existing copy, and twice reads as nagging.
2. **Shorten the end card from 190 to ~110 frames, library-wide.** *Deliberately
   not done, and this is the reasoning so it does not get re-litigated.* It is
   one constant, but it is also ~220 reel files, 220 durations in `Root.tsx`,
   220 `secs` in `publish.mjs` and a full re-render of the deliverable folder.
   And the gain is not clearly a gain: a shorter reel earns *less* total watch
   time even when completion rate goes up, and watch time is the number one
   signal. Revisit only with real completion data showing viewers leaving during
   the end card.
3. **Cut 12s send versions of the 15 most quotable reels.** *3 of 15.* SC01
   (everyone's got it), SC02 (you'd have known as a kid), SC03 (dopamine detox).
   Twelve to go — see Block C, which is the source list.
4. ~~**Hard-hook the top 30** — `Beat` legible at frame 0.~~ **Done, 1 Sep
   2026.** Eligibility was checked rather than assumed: rule S2 still requires
   motion before frame 20, so only reels whose *artefact* animates at frame
   10–18 independently of the copy qualified. 57 candidates, 30 chosen — all of
   TR, all of RS, five of PC, plus Y01, X05, Z09, Z11. E04 excluded; it stays
   out of the pipeline pending clinician review.
5. **Rebuild the five worst openings.** Y02 and TR03 first; both hold too long
   before anything happens. *Not started.* Note TR03 is now hard-hooked, which
   fixes the frame-0 half of its problem but not the pacing.

---

## Part five · The hundred, rebuilt for reach

Every idea now carries a **hook** (verbatim, what is on screen at frame 0), a
**send trigger** (who a viewer forwards it to), and a **tier** (S/M/L per S8).
Where the original idea was warm but not shareable, the hook has been changed —
noted **[re-angled]**.

The test applied to all hundred: *would a real person send this to a specific
named individual in their phone?* Eleven ideas failed it and were rewritten
rather than kept.

### Block A · October (12)

| # | Hook at frame 0 | Send trigger | Tier |
|---|---|---|---|
| 1 | "ADHD prevalence has not moved since 1990." | the friend who forwarded the "epidemic" article | S |
| 2 | "31 facts. 31 sources. Starting now." | anyone who asked where you get this stuff | S |
| 3 | "Awareness is at an all-time high. So are the waits." | someone who says awareness is the answer | M |
| 4 | "Count the ADHD ads you see this month." | anyone who just saw one | S |
| 5 | "'Many faces of ADHD' — here are the actual numbers." | the person who posted the graphic | M |
| 6 | "Six things we got wrong this year." | a sceptic, as proof we correct | M |
| 7 | "Everyone endorsed it. Nobody funded it." | your MP, literally | M |
| 8 | "One question to ask your MP this month." | your electorate group chat | S |
| 9 | "Awareness month is aimed at people who don't know yet." | someone diagnosed last year | S |
| 10 | "A month is 1/40th of an average wait." | anyone on a waitlist | S |
| 11 | "Who profits from the ribbon." | the colleague organising morning tea | M |
| 12 | "November 1st. Nothing changed." | post-month, to everyone | S |

### Block B · Comorbidity — CO (14)

| # | Hook at frame 0 | Send trigger | Tier |
|---|---|---|---|
| 13 | "80% of adults with ADHD have something else too." | anyone newly diagnosed | M |
| 14 | "More than half have two or more." | the person who thinks their case is complicated | M |
| 15 | "Half of us have an anxiety disorder." | the friend treated for anxiety for a decade | M |
| 16 | "'Which came first' is the wrong question." ⚕ | the clinician who asked it | L |
| 17 | "Some depression lifts when the ADHD is treated. Some doesn't." ⚕ | someone on their third antidepressant | L |
| 18 | "Nobody screened you for dyslexia either." | a parent mid-assessment | M |
| 19 | "Nobody warned you about the tics." ⚕ | someone frightened by a new one | M |
| 20 | "Binge eating and ADHD, in an Australian sample." ⚕ | someone told it was willpower | M |
| 21 | "Sleep disorder, ADHD, or both?" | the partner who says you snore | M |
| 22 | "Trauma and ADHD are not the same question." ⚕ | the therapist who conflated them | L |
| 23 | "The second diagnosis takes years. Here is the name for why." | anyone still waiting for one | M |
| 24 | "Treating one made the other visible." | someone who thinks treatment failed | M |
| 25 | "One clinician, or four? Nobody funds the coordination." | a GP | M |
| 26 | "What 'complex presentation' means on your referral." | anyone who read theirs upside down | S |

### Block C · Answer the internet (16)

Every one of these is a **response cut** — 8–12s, designed to be pasted under
the claim it answers. This block is the purest send-bait on the slate.

| # | Hook at frame 0 | Send trigger | Tier |
|---|---|---|---|
| 27 | "You can't switch hyperfocus on for the tax return." | under the superpower post | S |
| 28 | "Prevalence hasn't moved. Diagnosis has." | under "everyone's got it" | S |
| 29 | "The manual changed the age from 7 to 12." | under "you'd have known as a kid" | S |
| 30 | "You are not detoxing from a neurotransmitter." | under any dopamine-detox reel | S |
| 31 | "Sugar. Twelve trials. No effect." ⚕ *[re-angled]* | the relative at dinner | S |
| 32 | "Prevalence is the same in countries with no phones." | under "screens caused this" | S |
| 33 | "Gut health: no ADHD trial has shown it." ⚕ | under the probiotic ad | S |
| 34 | "Magnesium: here is the actual effect size." ⚕ *[re-angled]* | the friend about to buy some | S |
| 35 | "Omega-3 works. By about this much." ⚕ *[re-angled]* | anyone quoting it as proven | S |
| 36 | "Same prevalence in 40 countries." | under "Western construct" | S |
| 37 | "The condition was described in 1798." *[re-angled]* | under "big pharma invented it" | S |
| 38 | "Discipline is the thing that is impaired." | under "just try harder" | S |
| 39 | "No cold plunge trial has ever measured ADHD." | under the ice bath reel | S |
| 40 | "Trauma and ADHD can both be true." ⚕ | under "your ADHD is trauma" | S |
| 41 | "A label that gets you a treatment is a diagnosis." | under "it's just a label" | S |
| 42 | "No AI has been approved to diagnose this." | under the AI-screening ad | S |

### Block D · The demand list (14)

The crowded, high-traffic end of the category. Each concedes the real thing
first — PC06's discipline — or it reads as smug and loses.

| # | Hook at frame 0 | Send trigger | Tier |
|---|---|---|---|
| 43 | "The 10 'ADHD brain foods', checked one by one." ⚕ | whoever sent you the listicle | L |
| 44 | "Signs that get missed because they look like personality." | someone who half-recognises themselves | M |
| 45 | "Nine calming strategies, ranked by evidence." ⚕ | a friend mid-spiral | L |
| 46 | "What the medication comparison actually shows." ⚕ | someone deciding | L |
| 47 | "The biggest barrier to treatment is not stigma." | a policymaker | M |
| 48 | "About 3% of adults. Not 20%." | under any inflated stat | S |
| 49 | "How to tell an ADHD book with a bibliography." | someone in a bookshop | M |
| 50 | "The online test is a screener, not a diagnosis." | anyone who just took one | S |
| 51 | "What is actually in a private assessment." | someone about to pay for one | L |
| 52 | "Itemised: what an assessment costs here." | someone quoted a price | M |
| 53 | "ADHD coaching: unregulated, and sometimes useful." | someone considering it | M |
| 54 | "Executive function, without the phrase 'executive function'." | a parent explaining it to a teacher | S |
| 55 | "The morning routine advice assumes you already have one." | anyone who has failed at 5am | S |
| 56 | "Week one after diagnosis. What actually happens." | someone diagnosed on Tuesday | M |

### Block E · Formats (10)

Not topics — the shapes S8 says we are missing. Each is a production decision.

| # | What it is | Why it earns reach |
|---|---|---|
| 57 | **The response cut** — 8–12s, loops, one claim | the send-bait tier; Block C is 16 of them |
| 58 | **The two-parter** | comment-driven; part two in the replies |
| 59 | **The correction reel** | uniquely shareable — nobody else posts these |
| 60 | **The source card** (still) | saves, and it survives screenshotting intact |
| 61 | **The 45–90s explainer** | now recommended to non-followers; we have none |
| 62 | **The carousel** | saves-heavy surface we do not touch |
| 63 | **The comment-reply reel** | strongest single trigger for comments |
| 64 | **The printable "ask your GP" card** | saves, and it leaves the platform |
| 65 | **The clinician cut** | re-voiced from existing reels, near-zero cost |
| 66 | **The caption library** | first-line hooks + search surface for all 219 |

### Block F · Australian structure (12)

Unavailable to every overseas competitor. High send value because it is
*actionable* and *local*.

| # | Hook at frame 0 | Send trigger | Tier |
|---|---|---|---|
| 67 | "What Medicare actually gives you back." | anyone about to book | L |
| 68 | "Ask your GP for these five words." | a friend who cannot afford a psychiatrist | S |
| 69 | "ADHD and the NDIS: the honest answer." ⚕ | a parent who was told to apply | L |
| 70 | "Thriving Kids does not say ADHD." | every parent you know | M |
| 71 | "Your script may not work interstate." | anyone moving, or on holiday | S |
| 72 | "Why your pharmacy needs an authority number." | someone stuck at a counter | M |
| 73 | "What telehealth can and cannot do out here." | anyone rural | M |
| 74 | "Your employer has to consider it. Here is the section." | a colleague being managed out | M |
| 75 | "What a school access plan must contain, in your state." | a parent before the meeting | L |
| 76 | "Fifteen recommendations. One fully supported." | your MP | M |
| 77 | "The guideline says you should get this." | someone who got ten minutes | M |
| 78 | "How to check the person assessing you is registered." | anyone booking privately | S |

### Block G · The uncomfortable set (12)

The credibility block. Also, structurally, the most shareable — people forward
things that say what everyone was thinking.

| # | Hook at frame 0 | Send trigger | Tier |
|---|---|---|---|
| 79 | "That free ADHD quiz ends at one clinic's booking page." | anyone who just took one | S |
| 80 | "Your paid assessment may not be accepted." | someone about to pay | M |
| 81 | "ADHD coaching is unregulated in Australia." | someone hiring one | M |
| 82 | "The reel that taught you this was an ad." | the whole feed | S |
| 83 | "'ADHD-friendly' is a marketing term." | someone with a cart open | S |
| 84 | "The creators who got worse stopped posting." | anyone comparing themselves | M |
| 85 | "Relatable is not the same as accurate." | under a viral symptom list | S |
| 86 | "Here is what a directory cannot do for you." | anyone expecting more | M |
| 87 | "Our three biggest reels were our three weakest." | posted against ourselves | M |
| 88 | "Sometimes treatment does not work." ⚕ | someone blaming themselves | L |
| 89 | "What people actually do in a shortage." ⚕ | anyone at an empty pharmacy | M |
| 90 | "Declining treatment is a real choice." ⚕ | someone being pressured | M |

### Block H · Supply side (10)

Different audience, so the send trigger is professional, not personal.

| # | Hook at frame 0 | Send trigger | Tier |
|---|---|---|---|
| 91 | "Why be on a list at all." | a colleague thinking about it | M |
| 92 | "What we check before we list you." | a practice manager | M |
| 93 | "Three workplace adjustments that cost nothing." | your HR lead | S |
| 94 | "What a school plan is supposed to contain." | a head of wellbeing | M |
| 95 | "For GPs: the ten-minute version." | a GP colleague | L |
| 96 | "For pharmacists: what they are actually asking you." | the pharmacy team chat | M |
| 97 | "The disability office nobody visits." | a student, and their tutor | M |
| 98 | "What we will co-sign, and what we won't." | another advocacy body | M |
| 99 | "Journalists: the three numbers you keep swapping." | a health reporter, by name | M |
| 100 | "Researchers: nobody has measured the thing that matters." | an academic | L |

### Tier split

Of the 90 ideas that are reels (Block E's ten are format builds, not topics):
**S · send cuts, 8–12s: 36.** **M · standard, 20–24s: 41.**
**L · explainer, 45–90s: 13.**

That is deliberately front-loaded on the short tier, because sends are the
lever and short-plus-loopable is what gets sent.

---

## Already built: the reference implementation

**SC01 · "Everyone's got it these days"** is live in the library — 12 seconds,
send-cut tier, and it passes all nine rules. It is the proof the S tier works
before we cut fifteen more.

Two additive changes went into the shared components to support it, both
defaulting to current behaviour so none of the 219 built reels moved:

- `Beat` gained a **`hard`** prop — no fade, no rise, legible at frame 0 (S1).
- `ReelEnd` gained a **`send`** prop — the recipient line (S7).

**One bug worth recording, because it is the easiest mistake in this codebase.**
The first cut of SC01 faded out two-thirds of the way through. `useReelFrame`
multiplies by 1/0.7, so a 360-frame composition runs 0–514 in the space the
timing constants live in. Every constant in a reel is in *reel* frames; every
`durationInFrames` is in *composition* frames. They differ by 43%.

**And a gap in our own tooling — since closed.** `layout-audit.mjs` did not
catch the headline running off the right edge, because it measured text against
a containing shape and these are bare `<text>` elements with no card behind
them. Fixing that on 1 Sep 2026 turned up four more holes in the same script:

- `scenesOf()` anchored on `/^const \w+: React.FC/`, so anything declared
  `export const` was skipped **entirely** — 57 files, including every Series PT
  reel, every film scene, and SC01 itself. Those files were never reported as
  clean; they were never looked at.
- collisions were tested on the vertical axis only, so side-by-side columns
  (the films use them) read as overlaps.
- blocks with an explicit `width` were wrapped at an assumed gutter instead.
- and the width model priced Inter Medium as Regular, leaving every weight-500
  sub, note and citation line about 5% narrow. That is how SC03's source line
  ran off the frame with the audit reporting clean.

The last one was fixed by measurement, not guesswork: fifteen strings measured
off real stills with Pillow — ink extent, first lit pixel to last — against the
model's prediction. Weight 500 came back narrow every time. Weights 700 and 800
were left alone because their error turned out to be content-dependent (0.949 to
1.062 depending on digits vs caps vs lowercase), and widening them made the
audit over-wrap headlines that render fine.

All five checks are now tested by breaking a real file and confirming they fire.

**One process note.** Do not run `npx prettier` on this repo. `.prettierrc` sets
no `printWidth`, so it defaults to 80 while the code is written to about 100,
and a single run produced ~900 lines of pure churn across six files.

## The one thing to measure

Not views. **Sends per reach**, per reel, weekly. It is the signal with the
highest weight, it is the one our format is naturally best at, and it is the
only number that tells us whether a reel reached someone who needed it or just
entertained someone who did not.

If a reel has high views and low sends, it was content. If it has modest views
and high sends, it was useful. We should optimise for the second one and be
honest when we get the first.
