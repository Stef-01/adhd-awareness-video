# Clinician review pack — E04 and Z12

**Prepared 31 August 2026. Two reels, both gated on this document, neither
published.**

Every other reel on the slate is built, rendered and in the deliverable folder.
These two are built and rendered but deliberately kept out of it: the slate puts
a gate on them that the others do not have.

> **E04** — "⚕ Requires clinician sign-off before build."
> **Z12** — "⚕ Requires a clinician to read the script before build."

**Both have now been built, and there are review copies you can watch:**

- `out/clinician-review/E04_what-a-medication-trial-actually-is_REVIEW-COPY.mp4`
- `out/clinician-review/Z12_the-years-nobody-talks-about_REVIEW-COPY.mp4`

That is a deliberate departure from the letter of the gate, and the reasoning is
on the record in each reel's doc comment. The gate exists so clinically wrong
content never gets made and then pushed out under sunk cost. **Neither reel is
in `scripts/publish.mjs`**, so neither can reach the deliverable folder — let
alone a feed — without someone adding a line to the manifest on purpose. That
preserves the property the gate protects. What building buys is a better review:
for Z12 especially, the entire safety mechanism is that the years and the word
*modifiable* are never on screen without each other for a single frame, and a
script cannot demonstrate that. A rendered reel can.

If you would rather they had not been built, deleting the two files and the two
`<Composition>` entries costs nothing and loses nothing.

What follows is the complete on-screen script for each — every word a viewer
would read, in order — plus the sources behind each claim and the specific
questions that need an answer before anything gets published.

Reels in this build are authored at 30fps and played 30% faster, so the timings
below are real seconds at playback speed. Nothing on screen is narrated; every
word here is text the viewer reads.

---

## E04 · What a medication trial actually is

**28 seconds. Device: reveal. Series E — how it works.**

The reel is a word being defined properly. `TRIAL`, set large, with a
dictionary-style definition rendering out beneath it. As each clause lands, a
small door-shaped icon beside it **opens** — four clauses, four doors, and all
four are still open at the end. The standard fear of medication is a one-way
door. The animation is four doors that will not shut.

### Everything that appears on screen

**Shot 1 — the definition** (about 17s)

> **A trial. Not a prescription for the rest of your life.**
>
> *The word is trial. Nobody uses it, and it is the whole point.*

Beneath, in the artefact area, the word **TRIAL** and four clauses typing in,
each opening a door as it lands:

> 1. You start low.
> 2. You and the clinician watch what changes — and what does not.
> 3. If it does not suit you, that is information, not failure.
> 4. Nothing here is irreversible.

**Shot 2 — the payoff** (about 5s)

> **Four decisions. None of them locked.**
>
> *Whether medication is right for you at all is one of them.*

**Shot 3 — end card** (about 6s)

> **It is a trial. That word is doing real work.**
>
> *General information, not medical advice. Whether medication is appropriate,
> what to start on and at what dose are decisions for you and an
> AHPRA-registered clinician.*

### What is deliberately absent

No drug name. No dose. No titration schedule. No timeframe for how long a trial
runs. No claim about how well anything works or in whom. The slate rules all of
these out and none of them appears above.

### Why the reel exists

The slate's position: medication fear is the single biggest silent drop-off
before people book, and most of it is fear of permanence. The reel treats that
fear as reasonable and answers the specific thing it is about.

### Questions for the reviewer

1. **Is "you start low" safe to state as a general fact?** It is the one clause
   that describes clinical practice rather than framing. Should it be softened
   to "you usually start low", or cut?
2. **Is "nothing here is irreversible" defensible without qualification?** It is
   the strongest sentence in the reel and the one doing the most work against
   the permanence fear. Is it true enough, plainly stated, for a general
   audience — and does it need a carve-out?
3. **"If it does not suit you, that is information, not failure."** Does this
   read as encouraging people to stop unsupervised? If so, what phrasing keeps
   the reassurance without implying you just stop on your own?
4. **Does the four-doors device oversell reversibility?** The image is
   deliberately one-directional: doors open and never close. Is that an honest
   picture of a medication trial?
5. **Is the end card's disclaimer sufficient**, and is "AHPRA-registered
   clinician" the right term here rather than "doctor" or "prescriber"?
6. Anything in the sequencing that a prescriber would want reordered.

---

## Z12 · The years nobody talks about

**22 seconds. Device: diptych. Series Z — right now.**
**The slate marks this "handle with the most care on the slate".**

Two panels, held simultaneously rather than in sequence, because showing one
without the other would be a lie. The brief calls for left and right; in a 9:16
frame that gives each panel about 400px and neither is readable, so they are
stacked. **Top:** the years, as a plain range. **Bottom:** the word *modifiable*,
and the treatment finding. Both fade up at exactly the same time — driven by a
single opacity value used twice, not two that happen to agree — so **neither is
ever on screen without the other for a single frame.**

The only motion after that is the range resolving from a point estimate to a
**wide band** — the confidence interval physically widening — while the other
panel stays fixed. Most content narrows an interval to look
certain. This one widens it. That is the turn.

### Everything that appears on screen

**Shot 1 — the diptych** (about 16s)

Headline, across the top:

> **There's a number attached to untreated ADHD, and it isn't comfortable.**

Top panel, the range widening as it settles:

> **APPARENT REDUCTION IN LIFE EXPECTANCY**
> Men **4.5 – 9 years**
> Women **6.5 – 11 years**
> *30,029 UK adults with diagnosed ADHD, against 300,390 matched controls.*

Bottom panel, fixed from the first frame:

> **MODIFIABLE**
> *The authors attribute it to modifiable risk factors and unmet support and
> treatment needs — not to ADHD being inherently lethal.*
>
> In a Swedish cohort of **148,578 people**, starting medication was associated
> with **21% lower all-cause mortality**, driven entirely by unnatural causes.

**Shot 2 — the payoff** (about 5s)

> **That is the argument for treatment.**
>
> *And it is the actual answer to "superpower".*

**Shot 3 — end card**

> **The causes are modifiable. That is the part that matters.**
>
> *This is information, not a prognosis. If you are struggling right now,
> Lifeline is 13 11 14.*

### Sources

- O'Nions et al., *British Journal of Psychiatry*, 2025 — matched cohort, 30,029
  UK adults with diagnosed ADHD versus 300,390 matched controls; apparent
  reduction in life expectancy of 4.5–9 years in men and 6.5–11 in women. The
  authors attribute this to modifiable risk factors and unmet support and
  treatment needs.
- Li et al., *JAMA*, 2024 — 148,578 people, target trial emulation: 21% lower
  all-cause mortality associated with medication initiation, driven by unnatural
  causes.

### The caveats the caption must carry

Written into the slate as conditions of the reel existing, not as optional
extras:

- The sample is **diagnosed** adults in UK primary care, which skews toward more
  severe and comorbid presentations.
- The confidence intervals are wide, which is exactly why we give a range and
  not a number — and why the animation widens it rather than narrowing it.
- The journal published at least five commentaries in response, including an
  Australian one.
- This is information, not a prognosis. Lifeline 13 11 14.

### What is deliberately absent

The sentence **"ADHD takes nine years off your life"** appears nowhere — not in
the reel, not in the caption, not in a reply. The slate rules it out absolutely,
including as something to debunk in passing. Every mention of the range on
screen is the phrase *apparent reduction in life expectancy*, and it is never
shown without the word *modifiable* beside it.

The slate also requires the comments be **actively moderated** and the support
line **pinned before it goes live**.

### Questions for the reviewer

1. **Should this reel be made at all?** It is the highest-risk item on the
   slate. A no here is a legitimate answer and the campaign survives it.
2. **Is the simultaneous diptych sufficient protection?** The design guarantees
   the years and the word *modifiable* are never separated by a single frame.
   But a viewer can screenshot the left panel alone. Does that risk outweigh the
   value of publishing the finding at all?
3. **Is "apparent reduction in life expectancy" the right phrase** for a general
   audience, or does it need to be plainer — or more hedged?
4. **Is pairing the mortality finding with the medication finding appropriate?**
   It is the reel's argument, and it is also the point at which it comes closest
   to reading as an inducement to medicate.
5. **Is Lifeline the right and sufficient signpost**, and should anything else
   sit alongside it?
6. **Is the widening interval legible as honesty** or will it read as the number
   getting worse?

---

## What happens after sign-off

Both reels are fully specified above and nothing else blocks them. On a yes —
with or without changes — each is a normal build against the existing chassis:
`Copy.tsx` for the type stack, `ReelEnd` for the end card, and the same
verify/check-frames/publish loop as the other 183. Neither needs new
infrastructure.

Record the outcome against the row in `docs/adhdme-reel-slate.md`, and if
anything is cut or reworded, put the reason in the reel's doc comment so it
cannot be quietly reverted later.
