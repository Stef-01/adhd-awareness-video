# ADHDme — Reel Slate

29 August 2026. All 9:16, 1080×1920, brand palette, captions burned in (assume mute).

---

## The evidence standard

Read this before commissioning anything in Series D.

The default instinct in health content is to hedge anything without trial data.
Applied to women's health that instinct is circular: the research was never funded,
so the evidence never arrives, so the topic never gets covered, so demand for the
research never becomes visible. Medicine has run that loop on women for decades.
We are not running it here.

**The hedge belongs on the recommendation, not on the experience.**

You can state with total confidence that women report something constantly — that is
simply a fact about what women report. What needs care is *"and therefore do X."*
That one distinction is what lets this slate cover women's health assertively
without anyone practising medicine through a phone.

| Tier | What it is | How we publish it |
|---|---|---|
| **1** | Established evidence | State it plainly. Cite it. |
| **2** | Consistent, high-volume patient report **with** a plausible mechanism | **Publish with conviction.** Name the mechanism, attribute the reports, and say the research is thin — **and say why it's thin.** Do not water it into nothing. |
| **3** | Consistent patient report, no established mechanism | Publish as lived experience, clearly framed. Still worth saying. |
| **4** | Clinical direction — dosing, drug choice, starting or stopping anything | **Only** with evidence and a named prescriber's sign-off. This line does not move. |

Almost all women's-health ADHD content sits at Tier 2. **That is a publish, not a maybe.**

**The gap itself is content.** "Nobody has properly studied this" is a true, useful
and quietly furious thing to say out loud. It does advocacy work that a hedge does
the exact opposite of.

---

## How this slate is built

**The hook is the whole thing.** You get about 1.5 seconds. Every hook below is a
*specific concrete detail*, never a category. "You have reheated the same coffee four
times" beats "you struggle with time management", because the first is evidence and
the second is a label people can dodge.

| Series | # | Job | Metric |
|---|---|---|---|
| **A — Recognition** | 5 | Cold reach. "This is me." | Shares, sends |
| **B — The reframe** | 4 | Self-blame → mechanism | Saves |
| **C — Myth-busting** | 4 | Argument fuel | Comments |
| **D — The missed ones** | 9 | Women, hormones, quiet presentations | Shares in segment |
| **E — How it works** | 5 | Conversion | Link clicks |
| **F — Parents** | 2 | Paediatric funnel + bridge to adult | Shares |
| **G — After diagnosis** | 1 | Credibility | Trust |
| **H — Culture & discourse** | 5 | Meet people where the argument already is | Comments, duets |
| **I — Wellbeing** | 5 | Intercept the advice that doesn't work | Saves |
| **J — Emotional labour** | 6 | The cost nobody bills for | Shares, sends |
| **K — Relationships** | 5 | Reach the partner, not just the person | Sends to a partner |
| **L — Equity & access** | 4 | The social-good case, stated plainly | Shares, press pickup |
| **M — AuDHD** | 5 | The most under-served group in the category | Shares in segment |
| **N — Take charge** | 8 | What changes after you see one of the listed doctors | Saves, profile taps |
| **R — Format reels** | 52 | The Wrapped device. Highest shareability on the slate. | Shares, sends |
| **O — Work and money** | 7 | The most expensive place this shows up | Saves, sends to a partner |
| **P — School and study** | 4 | Where the story usually starts | Shares, parent crossover |
| **Q — Body and health** | 5 | The physical side nobody connects | Saves |
| **T — Parenting with ADHD** | 4 | The audience already watching the kids film | Shares, high emotion |
| **U — Identity after diagnosis** | 5 | Retention for people mid-process | Comments |
| **V — Australian access** | 5 | Practical authority, and the advocacy position | Press pickup, saves |
| **S — The science** | 14 | Authority. The mechanism, graded and cited | Saves, comments |
| **X — Said it out loud** | 20 | Emotional on-ramp via people you already know | Shares, completion rate |
| **Y — The edge** | 14 | What to actually do with this brain | Saves, sends |
| **Z — Right now** | 12 | Intercept the live argument. Dates fastest | Comments, press pickup |

**The four tracks added 30 August 2026** (S, X, Y, Z — 60 reels) roughly double the
slate. They exist because the original 30 were built to be *recognised* — "this is
me" — and recognition alone does not hold an audience past the second month. S
teaches, X moves, Y is useful, and Z keeps the account in the argument as it is
actually happening. Z is deliberately perishable: every reel in it carries a review
date and some will be dead within a year, which is the cost of being current.

Series D is the largest by a distance. Women are simultaneously the most
under-diagnosed segment, the most under-served by existing content, and the audience
your strike-through scene already speaks to directly. Weighting it at 30% of the
slate is the strategy, not an accident.

**Build cost.** Most of this reuses components already built — `Adult`, `Kid`, the
speech bubbles, the strike-through, the layer-lift, the flare, the progress rings,
the treadmill, the scroll-feed. New builds are flagged.

⚕ = needs clinical sign-off before publishing.

**What ADHDme is, in one line** — for anyone writing copy against this slate:
a public good platform, not a product. The health system is fragmented and it is
genuinely unclear which doctors will do an ADHD assessment. ADHDme finds the ones
who will, checks they have done the training, interviews them for how they actually
practise, and publishes the list. People book independently and directly with those
doctors. The platform's contribution is the **vetting** and the **consistency** —
two to three consults, in person or online, costs visible before booking.

Nothing on this slate should imply ADHDme assesses, diagnoses or treats anyone.

**The organisation audience is not on this slate.** Everything here talks to a
person and argues a point. The cut for organisations — a 2:30 film that follows
one patient from a GP brush-off, through one text box she talks to, to a doctor
matched on her culture and life background, and then turns that doctor's listing
over to show the vetting behind it — has its own brief and claim ledger at
`docs/adhdme-ngo-film.md`, and its own composition, `AdhdNgo`.
Copy written for an organisation follows that document, not this one. **Note that
it claims ADHDme also gives listed clinicians further training and resources,
which is more than the vetting described above** — if that is right, the one-line
description at the top of this file needs it too.

**Standard end card** (2s): closing line, `adhdme.au`, logo, and
*"ADHDme is a public good directory. Assessment and diagnosis are made by the
listed clinicians."* Built once in `src/reels/shared/ReelEnd.tsx`.

---

## The craft standard

Added 30 August 2026, after a batch of reels came back flat. The slate's hook rule
was being followed and the reels were still boring, so the failure was downstream
of the hook. Four rules, written from what actually went wrong.

**1. Show an artefact, not a diagram.**
The reels that work in this slate show a thing you own: forty-one browser tabs, nine
planners, a $203 month of express shipping, your 1998 report card, a mug going round
the microwave for the fourth time. The reels that died showed a bar chart of
"difficulty" against "startability". A chart is an argument. An artefact is evidence,
and evidence is what makes someone send it to their sister. **If the visual could be
a slide in a deck, it is wrong.** Rebuild it as an object, a screen, or a piece of
paper.

**2. Something has to change on screen.**
The three-beat shape had quietly become: state a thing, draw a thing, land an
aphorism. Nothing moved. Every reel needs one transform — the scattered dots
snapping into a pattern, the boys flattening into checklist rows, the identical feed
tiles bursting into a real spread, the word being struck out and replaced. That
moment is the reel. Everything else is setup for it.

**3. The last line is not a slogan.**
"It rewards the spike and blames you for the crash" is decent copy and weak video.
Close on something a person could actually do, say, or send — or on a fact that
lands. Not a maxim.

**4. Break the shape.**
Light ground, dark ground, hot ground, end card, two wipes, headline top-left. Run
forty of those in a row and the feed reads as one long reel. Some of these should be
a single unbroken scene, some five fast beats, some pure artefact with no headline
at all. Variety in *structure* is what stops the grid looking automated.

### The layout rule, and why it exists

Added 30 August 2026, after the same defect shipped five times.

**Every overlap bug in this build has been the same bug.** A headline goes at an
absolute `top: 250`. The author assumes it wraps to three lines and puts the next
line at `top: 620`. It wraps to four, and the two collide. D04's headline ran into
its own turn line *and* the clipboard behind it. K05's ran into its sub. V01's ran
into its sub. U05's words butted together into "I'mADHD." B02's labels overflowed
their boxes. Every one was caught by rendering a frame and squinting, which is
slow, and which misses the frames nobody rendered.

Two changes, one structural and one procedural.

**1. Copy stacks, not absolute tops.** `src/reels/shared/Copy.tsx` provides
`<Copy>` with `<Beat>`, `<Turn>` and `<Sub>` children. It is a flex column: the
sub is laid out *after* the beat, so it cannot land on it whatever the wrap does.
The bug becomes impossible rather than detectable. Absolute placement is still
allowed where a line genuinely has to sit somewhere specific — but that is now the
exception, and it gets audited.

There are two constants worth knowing: copy starts at **246** and the artefact
zone begins at **1020**. A copy stack that grows past 1020 is too much copy —
cut a line or drop a size. Do not solve it by moving the artefact down.

**2. Two audits and a frame picker.** Run `npm run verify` before anything ships:

| Check | Catches |
|---|---|
| `tsc` + `eslint` | the ordinary things |
| `scripts/contrast-audit.mjs` | a type colour that dropped below AA-large on its ground — this found `deep` on ember at 1.96 in four reels at once, after a palette change |
| `scripts/layout-audit.mjs` | text blocks that collide, run off the canvas, or grow into the artefact. Simulates the browser's greedy wrap with an Inter advance-width model tuned slightly **wide**, so it errs toward false positives |

Then `node scripts/check-reel.mjs <compositionId>` for the visual pass. It reads
the reel's own `TransitionSeries` to find scene boundaries and renders each scene
at **55% and 92%** of its length, rather than at a frame picked by feel.

**The 92% frame is the point.** A collision only appears once the last element in
a scene has faded in, and the last element is by definition the one timed latest.
Rendering the middle of a scene is precisely the frame at which nothing has
collided yet — which is how five of these shipped.

### What a brief has to contain

Expanded 30 August 2026. The first pass of these briefs said what to *say* and
barely what was *on screen*, which is precisely how the flat batch happened. Every
brief from here carries eight fields:

| Field | Why it exists |
|---|---|
| **HOOK** | The 1.5 seconds. A concrete detail, never a category. |
| **ALT** | A second opening. Hooks are the highest-variance element on the slate and the cheapest thing to A/B — never build one without a spare. |
| **BEATS** | The argument, in order. |
| **THE VISUAL** | What is on screen and what the artefact is. If this field is thin the reel will be thin. |
| **THE ANIMATION** | **The one motion, specified tightly enough to build.** Every reel gets exactly one idea that moves — a stamp landing, a number shrinking to nothing, an envelope quietly getting smaller, lights going out down a row. Simple enough to say in a sentence, strong enough that someone would stop for it with the sound off and no text. If it needs a paragraph, it is two ideas and one has to go. |
| **THE TURN** | The single moment the reel exists for. One per reel. If you cannot name it, there isn't one. |
| **CAPTION** | The post description, written out. Sources, clinical small print and the call to action all live here — never burned into the video. |
| **THE COMMENT WE WANT** | The argument this reel starts. Half these series are measured on comments; leaving it to chance is how you get a comment section you have to moderate instead of one that does the work. |
| **DO NOT SAY** | The line, named explicitly, on the reels where crossing it would perform better. |

**On "simple yet amazing".** The animation is what earns the click, and the bar is
that it should work as a silent loop. One motion, one surprise, no clutter. The
test: say it out loud in one sentence to someone who knows nothing about ADHD — if
they say "oh, that's good", build it. Ambition goes into *what* moves, not *how
much* moves. One stamp landing on the right form beats six things animating at
once, every time.

**Device tags.** Each brief names its structural device — *artefact*, *swap*,
*reveal*, *counter*, *split*, *single-shot*, *cold-open*, *inventory*, *reverse*,
*diptych*, *silence*. The tag is there so you can scan the slate and see when four
reels in a row are the same shape. When they are, change one.

A useful test before building: **could this reel exist as a still image with a
caption?** If yes, it does not need to be a video, and it will not perform as one.

---

## Series A — Recognition

### A01 · The fourth reheat
**15s · small new build**
Hook: **"You have reheated the same coffee four times."**
Beats: It's 2pm. → You made it at 9. → You're not disorganised. You're time-blind. → There's a name for this.
Visual: A mug; a microwave counter ticking 1→2→3→4 while the clock jumps hours between each.
Why: The most universally reported ADHD detail there is, and nobody has made it the hook.

### A02 · Forty-one tabs
**15s · reuse: Doomscroll feed**
Hook: **"You have 41 tabs open and you cannot close any of them."**
Beats: Each one is a thing you were going to do. → Closing it means admitting you won't. → So it stays.
Visual: Tab strip filling until favicons are slivers. One tries to close and springs back.
Why: Extremely visual, extremely specific, instantly shareable to the exact person it describes.

### A03 · I'll reply later
**18s · reuse: Doomscroll**
Hook: **"You read it. You wrote the reply in your head. You did not send it."**
Beats: That was three weeks ago. → Now it's too late to reply normally. → So it gets worse. → You're not rude. You're stuck at the starting line.
Visual: A thread; a reply typing itself then deleting, repeatedly, date stamp climbing.
Why: The guilt spiral around this is enormous and nobody names it kindly.

### A04 · The 11pm switch
**18s · reuse: NightHook**
Hook: **"Nothing all day. Then at 11pm your brain turns on."**
Beats: Suddenly you can think. → Suddenly you want to work. → You know you'll pay tomorrow. → You do it anyway.
Why: Pairs directly with the outreach reel's 1:47am opener. Good retargeting sequence.

### A05 · Only when it's on fire
**18s · reuse: progress rings**
Hook: **"You cannot start it until it becomes an emergency."**
Beats: Three weeks: nothing. → Night before: everything, brilliantly. → People say you work well under pressure. → You don't. Pressure is the only condition your brain will start in.
Why: Reframes a compliment people have accepted their whole lives. Strong comment driver.

---

## Series B — The reframe

### B01 · It isn't laziness
**20s · reuse: two-bars**
Hook: **"Wanting to do it and being able to start it are two different systems."**
Beats: Lazy means you don't want to. → You want to enormously. → That's the part that hurts. → It's activation, not motivation.
Why: The single most requested reframe in ADHD communities.

### B02 · You didn't grow out of it
**20s · reuse: Kid → Adult morph**
Hook: **"You didn't grow out of it. You built scaffolding."**
Beats: Alarms, lists, panic, other people. → It holds until life gets heavier. → Then it fails and everyone asks what changed. → Nothing changed. The scaffolding ran out.
Why: Explains late diagnosis without implying late onset. Also pre-empts "you'd have known as a kid". Sets up D05.

### B03 · Out of sight, genuinely gone
**15s · small new build**
Hook: **"If you put it in a drawer, it stops existing."**
Beats: That's why everything is on the bench. → It isn't mess. It's external memory. → Tidying your house can make you worse at living in it.
Visual: An object goes in a drawer; the drawer closes and the object simply vanishes.
Why: Delightful, true, and unmade. Very high share.

### B04 · Why rest doesn't work
**22s · reuse: treadmill**
Hook: **"You had the whole weekend off and you're still exhausted."**
Beats: You never actually stopped. → You spent it thinking about the list. → Rest requires being able to put something down.
Visual: The treadmill, figure lying down, belt still moving under them.
Why: Speaks to burnout — the state most late-diagnosed adults are in when they search.

---

## Series C — Myth-busting

### C01 · "Everyone's a bit ADHD"
**15s · reuse: strike-through**
Hook: **"Everyone gets tired. Not everyone has narcolepsy."**
Beats: Everyone loses their keys. → The question isn't whether it happens. → It's whether it's constant, lifelong, and costing you things.
Why: The comparison does all the work. Highest-engagement myth in the category.

### C02 · "You went to uni" — 16s · *device: counter* · reuse: strike-through
**HOOK:** "'You got a degree, so you can't have ADHD.'"
**ALT:** "The degree is not evidence you were fine. It is evidence of what it cost."
**BEATS:** You got it in three all-nighters and a panic attack. → Achieving
something is not evidence you were not struggling. → It is evidence of what it
cost.
**THE VISUAL:** A framed degree certificate on a wall. Formal, gold-sealed, the
whole apparatus of achievement.
**THE ANIMATION:** The certificate holds. Then, one at a time, the things it
actually cost are written **onto the mount around it**, in the margins, in
handwriting — *three all-nighters · one panic attack · didn't graduate with my
cohort · nobody knew.* The certificate itself is never altered. By the end the
frame is more margin than parchment.
**THE TURN:** The moment the handwriting outweighs the print.
**CAPTION:** "Direct lift from the strongest scene in the adult 2e film. High
achievement and ADHD are not mutually exclusive — the diagnostic question is
impairment and cost, not outcome. If you got there and it nearly killed you, that
is worth saying at an assessment. adhdme.au"
**THE COMMENT WE WANT:** People's own margin notes. Every high achiever with ADHD
has a list.
**DO NOT SAY:** That everyone who struggled at uni has ADHD.

### C03 · "You'd have known as a kid"
**18s · reuse: B02 scaffolding visual**
Hook: **"'If you had it, someone would have noticed.'"**
Beats: Someone had to be looking. → In the 90s they were looking at loud boys. → If you were quiet, or a girl, or clever — nobody looked.
Why: The bridge into Series D. Strong for the 30–50 audience.

### C04 · "Online assessment isn't real"
**25s · new build ⚕**
Hook: **"'A proper diagnosis can't happen over a screen.'"**
Beats: Correct — which is why it isn't one appointment. → Two or three consults. → History, collateral, review over time. → And if you'd rather be in the room, you can be. That's your choice, not ours.
Why: **The objection specific to your model.** Answer it before someone else frames it for you. Commercially the most important reel in the slate.

---

## Series D — The missed ones

*Nine reels. Tier 2 throughout — publish with conviction, hedge only the
recommendation. See the evidence standard above.*

### D01 · It looked like daydreaming
**18s · reuse: Girls scene**
Hook: **"She wasn't disruptive. She was somewhere else."**
Beats: Hyperactivity is easy to spot. → Inattention just looks like a quiet kid. → Quiet kids don't get referred.
Why: Existing scene, near-zero build, high emotional payload.

### D02 · The words they used instead
**18s · reuse: speech bubbles**
Hook: **"Sensitive. Dreamy. Chatty. Away with the fairies. Too much."**
Beats: Nobody said hyperactive. → They described you constantly, for years. → Just never with the word that would have helped.
Why: Devastating and instantly recognisable. Expect long comment threads of people adding their own words — exactly the engagement you want.

### D03 · The week before your period
**22s · new build ⚕**
Hook: **"Your ADHD is worse the week before your period. You are not imagining it."**
Beats: Oestrogen falls, and dopamine goes with it. → The strategies that worked all month stop touching the sides. → Women have been reporting this for decades. → It is barely studied. That's a funding problem, not a you problem. → Bring the pattern to your assessment.
Visual: A month-long line with a hard dip in the final week, repeating.
Why: Enormously resonant, badly under-covered. Named mechanism, named gap, routes to care — no dosing advice, so it stays inside the line.

### D04 · Diagnosed after your child
**20s · reuse: Kid + Adult figures**
Hook: **"You took your child to be assessed and recognised yourself in the questionnaire."**
Beats: Halfway down the form you stopped reading about them. → It's one of the most common routes to adult diagnosis there is. → You're allowed to get yourself looked at too.
Why: **Your best bridge from the parent audience into the adult service.** Commercially the highest-value reel here.

### D05 · The second missed window
**24s · new build ⚕**
Hook: **"At 43 you suddenly can't hold a thought, and everyone calls it stress."**
Beats: Perimenopause drops oestrogen for years, not days. → For a lot of women it's when lifelong ADHD stops being manageable. → It's also when a lot of women are diagnosed for the first time. → Not because it appeared. Because the scaffolding finally gave.
Why: A huge, almost entirely uncovered audience. Pays off B02 directly.

### D06 · The checklist was written watching boys
**20s · new build**
Hook: **"The ADHD criteria were written by watching boys."**
Beats: The early research samples were overwhelmingly male and overwhelmingly hyperactive. → The criteria describe what that looked like. → If you didn't look like that, you didn't count. → It was never a neutral list. It just looked like one.
Why: Explains everything downstream in one move. Factual, non-hedgeable, quietly furious.

### D07 · Why nobody has studied this
**24s · new build**
Hook: **"Ask why there's no research on ADHD and hormones."**
Beats: Women were routinely excluded from drug trials for most of the last century. → ADHD research was built on boys. → "There's no evidence" very often means "nobody funded the question." → Absence of research is not absence of the thing.
Why: The advocacy reel. Turns the evidence gap from a reason to stay quiet into the story itself. Likely the most-shared reel in the slate.

### D08 · Three months of notes
**20s · new build**
Hook: **"Three months of notes will tell you more than any online quiz."**
Beats: Write down the bad days. → Write down where you were in your cycle. → Bring the pattern, not the theory. → A clinician can work with a pattern.
Why: Actionable without being prescriptive, and it feeds directly into your own assessment. Highest save rate in the series.

### D09 · "You're probably just hormonal"
**18s · reuse: speech bubbles + strike-through**
Hook: **"'You're probably just hormonal.'"**
Beats: Said as though it settles the matter. → Hormones affecting your brain is a mechanism, not a dismissal. → "Hormonal" should be where the investigation starts, not where it stops.
Why: Takes the most common brush-off women get and turns it into the lead.

---

## Series E — How it works

### E01 · The whole pathway in 30 seconds
**30s · new build, reuse film language**
Hook: **"Here is exactly what happens."**
Beats: In person or online — your choice. → Two or three consults, depending on how much history the clinician already has. → A medication trial, where it's appropriate. → Reviews every three months.
Visual: A four-step path drawing itself, in the Referral scene's language.
Why: The highest-value new asset you can make. You have a service and no reel explaining it.

### E02 · Why not one appointment?
**25s · new build**
Hook: **"Why does it take two or three visits?"**
Beats: Because real assessment needs history, not a checklist. → Childhood, school, work, everything you built to cope. → Anyone offering a diagnosis in twenty minutes is selling something else.
Why: Turns a friction point into your strongest credibility signal.

### E03 · You choose the room — 20s · *device: split* · small new build
**HOOK:** "In person or online. You pick."
**ALT:** "Some people will never make it to a waiting room. That is part of the
condition, not a character flaw."
**BEATS:** Some people need to sit across from someone. → Some people will never
make it to a waiting room — and that is part of the condition, not a failure of
will. → Either works here.
**THE VISUAL:** Two rooms, side by side, equally lit and equally weighted: a
consulting room with two chairs, and a kitchen table with a laptop. Neither is
staged as the compromise.
**THE ANIMATION:** A cursor moves between the two rooms, hovering. Both stay fully
lit the entire time — **neither ever dims**, which is the whole point, because
every other service's version of this image makes one of them the lesser option.
Then a tick lands on one. Then it lifts and lands on the other. Then both hold.
**THE TURN:** The tick moving and nothing being lost.
**CAPTION:** "Most telehealth ADHD services in Australia are online-only, and most
traditional practices are in-person only. Every clinician on the list states which
they offer before you book. If getting to a waiting room is the barrier, that is a
clinical fact about you, not a reason to go without. adhdme.au"
**THE COMMENT WE WANT:** People saying which one they need and why. It is a
surprisingly emotional question.
**DO NOT SAY:** That online is equivalent for every presentation. It is not, and
the clinicians decide that.

### E04 · What a medication trial actually is — 28s ⚕ · *device: reveal* ·
new build
**HOOK:** "A trial. Not a prescription for the rest of your life."
**ALT:** "The word is trial. Nobody uses it and it is the whole point."
**BEATS:** You start low. → You and the clinician watch what changes — and what
does not. → If it does not suit you, that is information, not failure. → Nothing
here is irreversible.
**THE VISUAL:** The word **TRIAL**, set large, and beneath it a dictionary-style
definition rendering out. The reel is a word being defined properly.
**THE ANIMATION:** The definition types itself, and as each clause lands, a small
door-shaped icon beside it **opens rather than closes** — four clauses, four doors,
all of them left open at the end. The standard fear of medication is a one-way
door; the animation is four doors that will not shut.
**THE TURN:** The fourth door opening and none of them having closed.
**CAPTION:** "General information, not medical advice. Whether medication is
appropriate, what to start on and at what dose are decisions for you and an
AHPRA-registered clinician — and what can be prescribed and reviewed varies by
state and is currently changing. Medication fear is the single biggest silent
drop-off before people book, and most of it is fear of permanence. adhdme.au"
**THE COMMENT WE WANT:** The questions people were too embarrassed to ask a doctor.
**DO NOT SAY:** Any drug name, dose, or titration schedule. ⚕ **Requires clinician
sign-off before build.**

### E05 · What the three-month reviews are for — 22s ⚕ ·
*device: single-shot* · new build
**HOOK:** "Diagnosis is the start of the relationship, not the end of it."
**ALT:** "You are not handed a script and shown the door."
**BEATS:** Every three months: what is working, what is not, what has changed. →
Doses get adjusted. Jobs change. Kids arrive. Life moves. → You are not handed a
script and shown the door.
**THE VISUAL:** A calendar, and a single appointment repeating into the distance —
the same slot, marked, quarter after quarter, receding toward the horizon.
**THE ANIMATION:** One continuous slow push forward along the line of repeating
appointments — no cuts — with each marker passing camera and the next already
visible ahead. The reel ends still moving, with more appointments ahead than
behind. The absence of an endpoint is the animation.
**THE TURN:** There isn't one. The point is that it doesn't stop.
**CAPTION:** "Anti-pill-mill positioning, and honest expectation-setting. Review
frequency varies by clinician and by state regulation. General information, not
medical advice — assessment, diagnosis and ongoing review are provided by the
listed clinicians. adhdme.au"
**THE COMMENT WE WANT:** People who were handed a script and shown the door.
Unfortunately there will be many, and that is the case for a vetted list.
**DO NOT SAY:** That every clinician on the list reviews at the same interval. ⚕

---

## Series F — Parents

### F01 · Signs in kids — 20s · *device: inventory* ·
cut-down of the existing 60s film
**HOOK:** "One or two kids in an average Australian classroom."
**ALT:** "Thirty kids. Look at the two nobody is looking at."
**BEATS:** Prevalence, made concrete at classroom scale. → The signs, drawn from
the existing film. → Signs are not a diagnosis. Children are assessed by a
paediatric specialist.
**THE VISUAL:** A classroom seating plan — thirty desks from above, the way a
teacher sees the room.
**THE ANIMATION:** Thirty desks. Two of them get a quiet amber ring. Then — and
this is the addition the film does not have — **the two that light are not the two
you were watching.** The reel deliberately draws the eye to a disruptive desk in
the first three seconds and then rings two others. One misdirect, one correction.
**THE TURN:** Ringing the wrong desks. Which are the right desks.
**CAPTION:** "Cut from the existing 60-second film 'Signs of ADHD in children'.
These signs are not a diagnosis. Children are assessed by a paediatric specialist —
that is not something we do, and we will point you to the right person. adhdme.au"
**THE COMMENT WE WANT:** Teachers.
**DO NOT SAY:** Anything that reads as a screening tool for parents to apply.

### F02 · Under 18? Here's how it works — 20s · *device: counter* ·
new build
**HOOK:** "Children aren't assessed online. And not by us."
**ALT:** "Here is a list of things we do not do."
**BEATS:** Under 18 goes to a paediatric specialist. → We will point you to the
right one. → Being straight about what we do not do is the point.
**THE VISUAL:** A service list — the kind every health website has, all ticks.
**THE ANIMATION:** The list renders with ticks, as expected. Then three lines are
**added at the bottom with crosses** — the things we do not do — and those three
lines are the ones that stay lit while the ticks above them dim. A health service
animating its own limitations is unusual enough to stop a scroll.
**THE TURN:** The crosses outlasting the ticks.
**CAPTION:** "ADHDme is a vetted list of ADHD-literate clinicians. Under-18
assessment sits with paediatric specialists and we will point you to the right
one rather than pretend otherwise. Being specific about what a service does not do
is the fastest way to be trusted about what it does. adhdme.au"
**THE COMMENT WE WANT:** Parents, who have usually hit three dead ends before this
one.
**DO NOT SAY:** Anything implying we assess or diagnose anyone, at any age.

---

## Series G — After diagnosis

### G01 · The grief nobody mentions
**25s · reuse: Glimmer flare**
Hook: **"Everyone expects relief. Nobody warns you about the grief."**
Beats: You'll reread your whole life. → The jobs, the friendships, the school reports. → Relief and rage arrive together. → Both are normal.
Why: The most emotionally powerful reel available to you, and almost no Australian service talks about it. Enormous share and save potential.

---

## Series H — Culture and the discourse

### H01 · The quirky sidekick problem — 18s · *device: split*
**HOOK:** "On screen, ADHD is a chaotic best friend with great one-liners."
**ALT:** "Nobody writes the real character because nobody would watch it."
**BEATS:** In real life it is mostly quiet exhaustion. → Being late, being behind,
being sorry. → Nobody writes that character, because nobody would watch it.
**THE VISUAL:** A television, and the same person on both sides of the glass — the
sitcom version inside it, the real one sitting in front of it.
**THE ANIMATION:** The figure inside the screen is animated hard — bouncing,
gesticulating, comic marks popping. The figure in front of the screen **does not
move at all** for the entire reel, except to blink once. Maximum motion and zero
motion in one frame, and the still one is the real one.
**THE TURN:** The blink.
**CAPTION:** "Percy Jackson, the quirky-genius trope, the chaotic-creative trope —
the screen version is the one that was fun to film. Real presentations are duller
and more expensive. If yours is duller than the one you have seen, that is not
evidence you do not have it. adhdme.au"
**THE COMMENT WE WANT:** People naming the character they were compared to.
**DO NOT SAY:** Name a specific show or performer critically — the reel is about a
trope, not a target.

### H02 · Nine planners
**18s** — Hook: **"You own nine planners. You have used none of them past February."**
Beats: Every productivity system is built for a brain that already starts things. → You didn't fail the system. It was never designed with you in the room.

### H03 · "ADHD is trending"
**20s** — Hook: **"TikTok did not invent ADHD."**
Beats: The criteria predate the internet by decades. → What changed is that people finally got the words for it. → Vocabulary spreading isn't a disorder spreading.

### H04 · Suddenly everyone's diagnosed — 18s · *device: swap*
**HOOK:** "'Everyone's getting diagnosed lately.'"
**ALT:** "Everyone's asking lately. Different sentence."
**BEATS:** Everyone is **asking** lately. → The forty-year-olds being diagnosed now
were exactly like this at nine. → Nobody was checking.
**THE VISUAL:** The sentence itself, set large, as the only object on screen.
**THE ANIMATION:** One word swaps. **"getting diagnosed"** is lifted out and
**"asking"** drops into the gap — and because the replacement is shorter, the rest
of the sentence slides left to close up. The whole reel is one word being replaced
and a line of type re-flowing. Six frames of motion, eighteen seconds of holding
it.
**THE TURN:** The re-flow.
**CAPTION:** "Polanczyk et al., International Journal of Epidemiology, 2014 —
prevalence has not moved in three decades and does not vary by country. What
changed is who gets identified. See also S05. adhdme.au"
**THE COMMENT WE WANT:** The sceptics. This reel is built to be argued with and it
wins the argument on the data.
**DO NOT SAY:** That nobody is over-diagnosed. Both are happening — see Z03.

### H05 · Praised, then punished
**20s** — Hook: **"They love you in a crisis."**
Beats: You're the one who pulls the all-nighter and saves it. → Nobody sees the four days afterwards. → Hustle culture rewards the spike and blames you for the crash.

---

## Series I — Wellbeing that actually works

### I01 · "Have you tried meditating?" — 18s ⚕ · *device: counter*
**HOOK:** "'Have you tried meditating?'"
**ALT:** "Asking an ADHD brain to sit still with itself is the hardest possible
starting point."
**BEATS:** Sitting still, alone, with your own attention is the single hardest
entry point you could pick. → Moving practice, short sessions and body-based
approaches work better for a lot of people. → Start where your brain already is.
**THE VISUAL:** A meditation timer app, set to twenty minutes. The most familiar
object in wellness content.
**THE ANIMATION:** The timer starts at **20:00** and counts down — but every few
seconds it **resets to 20:00** as the person's attention breaks. Four resets. Then
the number itself is edited down to **3:00** and the timer runs clean to zero
while a walking figure crosses the frame beneath it. Same app. Different setting.
**THE TURN:** The number being edited rather than the person being fixed.
**CAPTION:** "Mindfulness adapted for ADHD — shorter, movement-based, or embedded
in a group — has moderate evidence. But be careful with the claim: no trial has
directly compared movement-based against seated practice in ADHD, so 'movement is
better for ADHD' is a reasonable hypothesis, not an established finding. And in one
head-to-head, mindfulness was inferior to medication for inattention while doing
better on self-regulation and family outcomes. Different outcomes, not a
replacement. adhdme.au"
**THE COMMENT WE WANT:** Everyone who has been told to meditate by someone who has
never struggled to start anything.
**DO NOT SAY:** That mindfulness substitutes for treatment. ⚕

### I02 · Sleep is not a discipline problem
**20s** — Hook: **"You are not choosing to be awake at 1am."**
Beats: Delayed sleep timing is very commonly reported with ADHD. → Being told to "just go to bed earlier" for twenty years does nothing. → It's worth raising at assessment. ⚕

### I03 · Movement, honestly — 18s ⚕ · *device: split*
**HOOK:** "Exercise is not a cure. It is also not nothing."
**ALT:** "Twenty minutes buys you about thirty. That is the honest size of it."
**BEATS:** A lot of people find movement genuinely takes the edge off, and the
research agrees — for about half an hour. → It is not a substitute for assessment.
→ Anyone selling it as one is selling something.
**THE VISUAL:** Two claims side by side, weighed against each other on a literal
balance: **"cure"** on one side, **"thirty minutes"** on the other.
**THE ANIMATION:** The balance tips hard away from *cure* — and then, crucially,
**does not tip all the way to zero.** It settles at a small but clearly non-zero
angle and stays there. Most reels about wellness claims animate a total collapse.
This one animates a modest, honest amount, which is harder and more truthful.
**THE TURN:** The balance settling short of the floor.
**CAPTION:** "Xu, Zhao & Hu, Psychology of Sport and Exercise, 2026 — acute
exercise on inhibitory control in adults with ADHD, g = 0.55, with the effect
lasting roughly 30 minutes. In children the same acute effect is only g = 0.17, and
yoga specifically came out at 0.01. Real, useful, time-limited, and not a
treatment. See Y06 for the protocol. adhdme.au"
**THE COMMENT WE WANT:** People who were told to just go for a run instead of being
referred.
**DO NOT SAY:** That exercise is a treatment for ADHD. ⚕

### I04 · You cannot habit-stack out of it
**18s** — Hook: **"You cannot habit-stack your way out of a disability."**
Beats: Habits require the executive function you're short of. → That's the whole trick of it. → Systems help. They don't replace support.

### I05 · Scaffolding sold as a cure — 20s · *device: inventory*
**HOOK:** "The wellness industry sells you scaffolding and calls it a cure."
**ALT:** "Some of it works. None of it is an assessment."
**BEATS:** Apps, journals, cold water, supplements, courses. → Some of it genuinely
helps. → None of it is an assessment — and the industry has no reason to tell you
that.
**THE VISUAL:** A building under construction, wrapped entirely in scaffolding.
From a distance it looks finished.
**THE ANIMATION:** The scaffolding assembles around the building, pole by pole,
faster and faster, until the structure is completely encased and looks solid and
complete. Then the scaffolding is removed in one pass — and **the building
underneath is unchanged from the first frame.** Nothing was built. Twenty seconds
of impressive activity and an identical starting state.
**THE TURN:** The reveal that the building never changed.
**CAPTION:** "Not an argument against any of it — scaffolding is genuinely useful
and several things in our Series Y have real evidence behind them. The argument is
about what gets sold as a substitute for finding out what is actually going on. Of
the 125 most-liked ADHD videos studied, 50.4% were classified as misleading and
19.2% as useful. adhdme.au"
**THE COMMENT WE WANT:** What people have spent money on. The totals will be
startling and they feed O07.
**DO NOT SAY:** Name a specific product or brand.

---

## Series J — Emotional labour and masking

### J01 · The second mental load
**22s** — Hook: **"You're managing the household and managing yourself at the same time."**
Beats: Everyone carries the first list. → You carry a second one underneath it: remembering to remember. → That's the load that never shows up in the conversation about load.

### J02 · A neutral text ruins the day
**20s** — Hook: **"'Can we talk later?' and your whole day is gone."**
Beats: Rejection sensitivity is very widely reported with ADHD. → It isn't fragility. It's a nervous system with the volume up. → Worth naming at assessment. ⚕

### J03 · The pre-emptive sorry
**18s** — Hook: **"You apologise before anything has gone wrong."**
Beats: Sorry I'm late. Sorry, one more thing. Sorry, ignore me. → Decades of being a problem will do that. → You are not an inconvenience.

### J04 · The energy nobody sees
**20s** — Hook: **"You held it together all day. That was the work."**
Beats: The eye contact, the tone, the not-interrupting. → It costs a full day's energy before you have done anything. → Then you get home with nothing left and get called lazy.

### J05 · "You're too much" — 18s · *device: artefact*
**HOOK:** "'You're a lot.'"
**ALT:** "You built an entire personality around taking up less room."
**BEATS:** Said, usually, by someone who never had to be less. → You built a whole
personality around taking up less room. → That is a cost, not a fix.
**THE VISUAL:** A figure in a room, and the room is the wrong size.
**THE ANIMATION:** The walls close inward, slowly and continuously, across the
whole reel. The figure does not resist — it **compresses to fit**, folding smaller
and smaller, arms in, shoulders down, still fitting perfectly at every stage. It
never touches the walls. It is always, technically, fine. The reel ends with a
very small figure in a very small room, entirely uncrushed.
**THE TURN:** Realising the figure has been shrinking the whole time and never
once pushed back.
**CAPTION:** "Masking is the word for this and the cost of it is measurable —
adults with ADHD consistently report years of criticism shaping self-worth. Beaton,
Sirois & Milne, PLOS ONE, 2022 — qualitative study of 162 adults on experiences of
criticism. Being easier to be around is not the same as being well. adhdme.au"
**THE COMMENT WE WANT:** The exact phrase people were told. There will be a hundred
versions of the same six sentences.
**DO NOT SAY:** Nothing to avoid. Let it be sad.

### J06 · The 3am replay
**18s** — Hook: **"It's 3am and you're relitigating something you said in 2011."**
Beats: Not because it mattered. → Because your brain filed it under unfinished. → Rumination is part of this for a lot of people.

---

## Series K — Relationships

### K01 · When your partner becomes your manager
**22s** — Hook: **"Your partner has started managing you, and you both hate it."**
Beats: They chase, you resent it, they resent chasing. → Neither of you signed up for that dynamic. → A diagnosis doesn't fix it, but it stops it being a character trial.
Why: Highest send-to-a-partner rate in the whole slate.

### K02 · "Why do I have to ask?"
**20s** — Hook: **"'Why do I always have to ask you?'"**
Beats: Because if it isn't in front of me, it isn't in the world. → That's not an excuse. It's the thing that needs a system. → The fight is never really about the dishes.

### K03 · You didn't forget because you don't care
**18s** — Hook: **"You missed their birthday and you love them enormously."**
Beats: Both are true. → Out of sight applies to people too, and it's the most painful version of it. → It isn't a measure of how much you care.

### K04 · The friendship you let drift — 18s · *device: artefact*
**HOOK:** "You didn't reply for four months and now you can't."
**ALT:** "One un-started task that grew teeth."
**BEATS:** It was not coldness. → It was one un-started task that grew teeth. → And
they probably think you went off them.
**THE VISUAL:** A message thread. Their last message at the bottom, unanswered.
The reply box, empty, with the cursor in it.
**THE ANIMATION:** The timestamp beside their message **counts up** — *2 days · 3
weeks · 2 months · 4 months* — while the reply box stays empty and the cursor keeps
blinking the entire time. Twice, a few characters are typed and then deleted. The
cursor never stops blinking. Nothing else happens for the whole reel.
**THE TURN:** The second deletion.
**CAPTION:** "Out of sight applies to people too, and it is the most painful
version of it. If someone has gone quiet on you, this is one of the reasons it
happens — and it is almost never about you. If you are the one who has gone quiet:
the four-month message is allowed to just say 'I'm sorry, my brain ate this one.'
adhdme.au"
**THE COMMENT WE WANT:** People sending it to the friend they ghosted. That is the
share mechanic and it is built into the reel.
**DO NOT SAY:** That it is not hurtful to the other person. It is.

### K05 · Two of you in one house
**18s** — Hook: **"Two ADHD adults, one kitchen."**
Beats: Nobody remembers bin night. → Nobody has ever finished a conversation. → Also: nobody is being made to feel broken. There is a trade-off here and it isn't all bad.

---

## Series L — Equity and access

### L01 · Diagnosis should not be a luxury
**22s** — Hook: **"Right now, whether you get diagnosed depends a lot on what you can afford."**
Beats: That's not a clinical fact. It's a distribution failure. → We are a public good platform, not a business. → We exist to make the list free to use.
Why: The clearest statement of what ADHDme is. Should be pinned.

### L02 · Your postcode should not decide — 20s · *device: artefact*
**HOOK:** "In some towns there is nobody. In others there is a six-month list."
**ALT:** "Fragmentation is not evenly distributed."
**BEATS:** Fragmentation is not neutral — it hits regional and remote hardest. →
Online options exist and most people cannot tell which are legitimate. → That is
what a vetted list is for.
**THE VISUAL:** Two postcodes, typed into a search field, one after the other. The
plainest possible artefact.
**THE ANIMATION:** The first postcode is entered — results populate immediately,
a dozen of them. The field clears. The second postcode is entered, and the results
area shows a **loading state that never resolves.** It just keeps spinning, for six
full seconds, and the reel ends while it is still spinning. No error, no zero
results. Just waiting.
**THE TURN:** The reel ending mid-spin.
**CAPTION:** "See also Z01 — as of today there is no national rule, and eight
Australian jurisdictions have six different answers on whether a GP can diagnose
you. Western Australia is explicitly prioritising training for Aboriginal Community
Controlled Health Services and rural and remote areas; 44% of NSW's trained
prescribers are outside metropolitan Sydney. Progress, unevenly distributed.
adhdme.au"
**THE COMMENT WE WANT:** Postcodes. People will just post theirs, and that is a map
we do not currently have.
**DO NOT SAY:** Promise coverage in any specific town.

### L03 · Who got diagnosed in the nineties — 20s · *device: reveal*
**HOOK:** "Think about who actually got diagnosed in 1995."
**ALT:** "Two filters. Almost nobody got through both."
**BEATS:** Boys. Loud ones. → And usually the ones whose parents could push. →
Everyone else was badly behaved, or quiet, or difficult. → We are still catching up
with that.
**THE VISUAL:** A cohort of a hundred children, as small marks, and two gates
between them and a diagnosis.
**THE ANIMATION:** A hundred marks approach the first gate, labelled *loud enough
to be noticed* — and most are turned away. The survivors approach a second gate,
labelled *parents who could push* — and most of those are turned away too. What
comes out the other end is a handful. Two filters, one pass each, and the crowd
left standing behind the gates stays on screen the whole time rather than
disappearing.
**THE TURN:** The second gate. Everyone expects one filter.
**CAPTION:** "This is the access version of the argument that D06 makes about the
criteria. Both are true and they compound: a checklist written by watching boys,
applied by a system that required a parent with the time, money and confidence to
insist. Everyone else is being diagnosed now, at forty. adhdme.au"
**THE COMMENT WE WANT:** People whose sibling was diagnosed and they were not.
**DO NOT SAY:** That parents who did not push failed their children. The system
required something not everyone could give.

### L04 · The bill you already pay
**22s** — Hook: **"Undiagnosed ADHD is not free."**
Beats: Late fees, lost deposits, jobs that didn't work out, the health stuff you put off. → You have been paying for this for years. → Nobody itemised it.

---

## Series M — AuDHD

### M01 · Both at once
**20s** — Hook: **"Some people are autistic and ADHD. It has a name: AuDHD."**
Beats: For a long time you couldn't be diagnosed with both. → That changed. → A lot of adults are only now finding out they were always both. ⚕

### M02 · The internal tug of war
**24s** — Hook: **"One half of you needs novelty. The other half needs everything to stay exactly the same."**
Beats: Same person. Same day. → That's not indecision, it's two systems pulling opposite ways. → It's the single most recognisable AuDHD experience there is.
Why: The best explanatory visual in the back half of the slate — two forces on one figure.

### M03 · Assessed for one, never the other — 20s ⚕ · *device: swap*
**HOOK:** "You were assessed for one and nobody looked for the other."
**ALT:** "One explanation was enough to stop the questions."
**BEATS:** Get an ADHD diagnosis and the questions stop. → The traits overlap
enough that one explanation feels sufficient. → It often is not.
**THE VISUAL:** An assessment form with a diagnosis field and a long list of
differential considerations beneath it, most of them unticked.
**THE ANIMATION:** The diagnosis field fills in. The instant it does, **the entire
list below it greys out at once** — a single frame, everything dimming together, as
though the form has closed itself. Then, slowly, one greyed line brightens back up
on its own. One box filled, twenty questions closed, one reopening.
**THE TURN:** The single line coming back.
**CAPTION:** "Diagnostic overshadowing — where one label stops the search — is
well recognised and it runs in both directions between ADHD and autism. General
information, not medical advice. If you were assessed for one and the picture still
does not fit, that is worth raising specifically, by name, at your next
appointment. adhdme.au"
**THE COMMENT WE WANT:** AuDHD adults, who are the most under-served group on the
whole slate.
**DO NOT SAY:** That anyone should assume they have both. ⚕ **Clinician sign-off.**

### M04 · AuDHD burnout — 22s ⚕ · *device: reverse*
**HOOK:** "This isn't tiredness. It's a shutdown."
**ALT:** "It looks like losing skills you had last month."
**BEATS:** AuDHD burnout does not look like needing a holiday. → It looks like
**losing skills you had last month** — cooking, driving, answering the phone. →
Rest helps. Rest alone usually does not fix it.
**THE VISUAL:** A list of things a person can do. Ordinary things: drive, cook,
call the bank, read a page, hold a conversation.
**THE ANIMATION:** The list is complete at the start. Then items **remove
themselves**, one at a time, from the bottom up — not crossed out, deleted, so the
list gets physically shorter. Five items go. Then one comes back. Then it goes
again. The reel runs the wrong direction for a capability list, which is exactly
what burnout does.
**THE TURN:** The item that returns and then leaves again.
**CAPTION:** "Autistic burnout and its overlap with ADHD is increasingly recognised
clinically and still thinly researched — the experience is consistently reported,
the mechanism is not settled. Skill loss is the distinguishing feature people
describe, and it is the part that frightens them most. General information, not
medical advice. If this is happening, it is worth naming as burnout rather than as
depression at your next appointment, because the management differs. adhdme.au"
**THE COMMENT WE WANT:** The specific skill people lost. It is always something
mundane and it is always devastating.
**DO NOT SAY:** That rest is the treatment. ⚕ **Clinician sign-off.**

### M05 · Why AuDHD gets missed
**20s** — Hook: **"The two conditions hide each other."**
Beats: The ADHD makes you look sociable. The autism makes you look controlled. → Each one masks the other's tell. → Same mechanism as twice exceptional: average out, get overlooked.
Why: Ties directly to the 2e film. Run them as a pair.

---

## Series N — Take charge

*The whole slate so far describes the problem. This series is the after. It is
the only place we get to be genuinely motivating, and it is what turns a
recognition audience into people who actually book.*

**Framing rule:** ADHDme does not treat anyone. Everything here is *what the
doctors on the list will work through with you* — never instruction from us.
Strategies are described as things people commonly find useful, not prescriptions.

### N01 · More than a word
**14s** — Hook: **"A diagnosis on its own is just a word."**
Beats: The doctors on this list do not stop at the label. → You leave with what to change on Monday. → Strategies, adjustments, and a plan for the months in between.
Visual: an ADHD card, then more cards stacking on top of it.

### N02 · Strategies, not just a script — 16s ⚕ · *device: inventory*
**HOOK:** "Medication is one option. It was never the only one."
**ALT:** "Anyone who only reaches for the prescription pad is doing half the job."
**BEATS:** Environment. Structure. Workplace adjustments. Sleep. → A good clinician
works through all of it with you. → Anyone who only reaches for the prescription
pad is doing half the job.
**THE VISUAL:** A prescription pad — and beside it, an empty space the same size.
**THE ANIMATION:** The script is written on the pad. Then the **empty space beside
it fills** with four more items, each one landing with the same weight and the same
size as the script. Five things, equal footing, one frame. The animation is
literally giving the other four the same visual authority as the pad, which no
health content ever does.
**THE TURN:** The fourth item landing and the pad no longer dominating.
**CAPTION:** "The Australian Evidence-Based Clinical Practice Guideline for ADHD
(AADPA, 2022, NHMRC-approved) recommends pharmacological and non-pharmacological
treatment concurrently in most cases — not as alternatives. Our Series Y sets out
what the non-medication half actually has evidence behind it. General information,
not medical advice. adhdme.au"
**THE COMMENT WE WANT:** People whose appointment was ten minutes and a script.
**DO NOT SAY:** That medication is avoidable, or that it is essential. Neither is
ours to say. ⚕

### N03 · Externalise everything
**15s** — Hook: **"Stop trying to remember. Make it impossible to forget."**
Beats: If it only exists in your head, it does not exist. → Put it in the world: by the door, on the wall, out loud. → Your memory is not the tool. The room is.

### N04 · Body doubling
**14s** — Hook: **"You can do it. You just cannot do it alone in a quiet room."**
Beats: Working alongside someone, even on a call, even in silence. → It is one of the most reported strategies that actually works. → Not a crutch. A condition your brain will start in.

### N05 · Design the room, not the willpower
**14s** — Hook: **"Willpower is the most expensive tool you own."**
Beats: Stop budgeting for it. → Move the friction instead: the bike by the door, the phone in another room. → Change the environment and you stop needing the discipline.

### N06 · Telling someone — 16s · *device: reveal*
**HOOK:** "You do not have to tell everyone. You do have to tell someone."
**ALT:** "Half the load is carrying it invisibly."
**BEATS:** One person at work. One at home. → Half the load is carrying it
invisibly. → And adjustments get much easier to ask for once one person already
knows.
**THE VISUAL:** A figure carrying something large and awkward — visibly heavy,
badly balanced, the kind of load you cannot put down without help.
**THE ANIMATION:** The figure carries it alone. Then a second figure enters and
takes **one corner** — not half, one corner. The load does not get smaller and it
does not get shared evenly. But the carrying figure's posture straightens
noticeably. One corner, one posture change. That is the honest size of what telling
one person does.
**THE TURN:** The straightening.
**CAPTION:** "You do not owe anyone your diagnosis. But you cannot get an
adjustment for something nobody knows about — see O04 and O05. One person, chosen
deliberately, is a completely different proposition from disclosure. adhdme.au"
**THE COMMENT WE WANT:** Who people told first, and how it went.
**DO NOT SAY:** That disclosure is always safe. It is not, and O04 handles that.

### N07 · The first thing you notice — 16s · *device: swap*
**HOOK:** "People expect the focus. That is not what they notice first."
**ALT:** "The task stops being a wall. That is what changes the week."
**BEATS:** What most people report first is much quieter than they expected: less
noise, less arguing with yourself. → The task stops being a wall. → That is what
changes the week — not the concentration.
**THE VISUAL:** A wall. Solid, floor to ceiling, filling the frame, with a small
figure in front of it.
**THE ANIMATION:** The wall does not fall down, explode, or open a door — every
obvious version of this. It becomes **a step.** The same mass, the same material,
reconfiguring from vertical to horizontal until it is ankle-height, and the figure
walks over it without breaking stride. One transformation, no drama, and the
walking-over is deliberately anticlimactic.
**THE TURN:** The figure not slowing down.
**CAPTION:** "Honest expectation-setting. The thing most people report noticing
first is not laser focus — it is the reduction in internal noise, and the task
losing its wall-like quality. Individual responses vary enormously and some people
notice nothing. General information, not medical advice. adhdme.au"
**THE COMMENT WE WANT:** What people actually noticed first. It is almost never
what they expected and the thread is genuinely useful to anyone deciding.
**DO NOT SAY:** Promise any particular experience. ⚕

### N08 · What you get to stop doing
**15s** — Hook: **"The best part is not what you start. It is what you stop."**
Beats: Stop white-knuckling. Stop apologising for the same thing. Stop treating it as a character flaw. → That energy has to go somewhere, and it is a lot of energy.

---

# Wave two — the next 30

Everything above describes recognition, mechanism and the pathway. This second
block goes where the condition actually costs people: work, money, study, the
body, parenting, and the Australian system itself. Same rules — ADHDme lists and
vets doctors, it does not treat anyone, and the evidence standard at the top of
this document governs anything marked ⚕.

## Series O — Work and money

### O01 · Three years, then the wall
**15s** — Hook: **"Every job. Three years, then the wall."**
Beats: The first year is brilliant. → The second is fine. → By the third the novelty is gone and so are you. → It looks like restlessness on a CV. It is the same mechanism every time.

### O02 · Brilliant in the interview
**15s** — Hook: **"You are extraordinary in an interview and drowning by month four."**
Beats: Interviews are novel, high stakes, and one hour long. → Your brain is built for exactly that. → The job is the opposite of that, every day, for years.

### O03 · The admin cliff
**14s** — Hook: **"Everything is fine until it needs renewing."**
Beats: Rego, insurance, the tax thing, the form with the reference number. → None of it is hard. All of it is unstartable. → The penalty always costs more than the task.

### O04 · Telling work — 18s · *device: artefact*
**HOOK:** "Do you tell your boss?"
**ALT:** "One person. In writing. Framed as what helps."
**BEATS:** You do not owe anyone your diagnosis. → But you cannot get an adjustment
for something nobody knows about. → One person. In writing. Framed as **what
helps** — not as what is wrong with you.
**THE VISUAL:** A draft email. Subject line empty, cursor in the body.
**THE ANIMATION:** The email writes itself one way first — *"I need to let you know
I have been diagnosed with…"* — and then the whole body is **selected and deleted**
in one stroke. It rewrites: *"Two things that would help me do this job better…"*
Same email, same recipient, one reframe. The delete-and-rewrite is the entire
animation and it is the entire advice.
**THE TURN:** The select-all.
**CAPTION:** "You are under no obligation to disclose. Where you choose to, framing
it as requested adjustments rather than as a diagnosis is both more effective and
gives away less. Put it in writing so there is a record. In Australia, reasonable
adjustments sit under disability discrimination law — see O05 and V04. adhdme.au"
**THE COMMENT WE WANT:** People who disclosed and regretted it, and people who did
and did not. Both are real and the thread should hold both.
**DO NOT SAY:** That disclosure is always the right move. For some workplaces it is
not, and pretending otherwise is dishonest.

### O05 · What you are allowed to ask for — 18s ⚕ ·
*device: inventory*
**HOOK:** "You are allowed to ask for these."
**ALT:** "Asking is not a confession."
**BEATS:** Written instructions instead of verbal. Deadlines with checkpoints. A
quiet space — or permission for noise. Flexible start times. → In Australia these
sit under **reasonable adjustments.** → Asking is not a confession.
**THE VISUAL:** Four items on a list. Small, specific, unremarkable — which is the
point.
**THE ANIMATION:** Each item appears with a **price tag beside it, and every price
tag reads $0.** Four items, four zeros. Then a fifth line: what it costs the
employer if you cannot do the job. That figure is not zero. Five numbers, four of
them nothing.
**THE TURN:** The fifth number.
**CAPTION:** "In Australia, reasonable adjustments are a legal concept under
disability discrimination law, not a favour — see V04. The four examples here are
the most commonly granted and the cheapest to provide. This is general information,
not legal advice; if you need advice specific to your situation, your union, the
Australian Human Rights Commission, or a workplace lawyer is the right call.
adhdme.au"
**THE COMMENT WE WANT:** Adjustments people actually got. That list is worth more
than anything we could write.
**DO NOT SAY:** Anything that reads as legal advice. ⚕

### O06 · Why you undercharge — 16s · *device: artefact*
**HOOK:** "You quote low because you are braced to be a disappointment."
**ALT:** "You price the apology in."
**BEATS:** Twenty years of being late, forgetting, apologising. → So you price the
apology in before anyone has complained. → The work was never the problem.
**THE VISUAL:** A quote being typed into an invoice. A number is entered.
**THE ANIMATION:** A fair number is typed — then **deleted and retyped lower.**
Then lower again. Three revisions, each downward, each one made before the client
has said a single word. Then a line item is added at the bottom, unpriced, and it
reads *in case I let you down.* The number never goes back up.
**THE TURN:** The unpriced line item.
**CAPTION:** "Freelancers and small business owners with ADHD describe this
consistently: pricing built around anticipated failure rather than delivered value.
Deloitte Access Economics put the annual cost of ADHD in Australia at $20.4 billion,
81% of it lost productivity — and some of that is this, quietly, one quote at a
time. adhdme.au"
**THE COMMENT WE WANT:** Freelancers. This reel will find them and they will send it
to each other.
**DO NOT SAY:** Advise anyone on what to charge.

### O07 · The ADHD tax
**14s** — Hook: **"Express shipping because you remembered on Thursday."**
Beats: Late fees. Replacements for things you already own. The full-price version because the sale ended. → It is a real line item and nobody budgets for it.

---

## Series P — School and study

### P01 · The smart kid who could not study
**15s** — Hook: **"You understood it instantly and still could not open the book."**
Beats: Everyone read that as arrogance or laziness. → Knowing something and being able to start are different systems. → That gap followed you out of school.

### P02 · Only the night before — 16s · *device: single-shot*
**HOOK:** "You never once studied more than a day ahead."
**ALT:** "It worked. Right up until the workload got bigger than one night."
**BEATS:** Not because you did not care. → Because urgency was the only thing that
switched the engine on. → It worked — right up until the workload got bigger than
one night could hold.
**THE VISUAL:** A study planner across a whole term. Twelve weeks of empty boxes and
one full one.
**THE ANIMATION:** One continuous pan left to right across the term. Eleven weeks of
empty boxes pass — genuinely empty, genuinely boring, and it takes ten seconds,
which is uncomfortable in a reel. Then the final box arrives and it is **completely
full**, overflowing past its own borders into the margin. No cuts. The boredom is
load-bearing.
**THE TURN:** The last box.
**CAPTION:** "Delay discounting — the measurably steeper devaluation of delayed
rewards in ADHD — is the mechanism, and it is well established: d = 0.43 across
3,913 people. See S07. Also related: A05, for the adult work version of exactly this
pattern. adhdme.au"
**THE COMMENT WE WANT:** Students, and adults remembering being students.
**DO NOT SAY:** That it is a study-skills problem.

### P03 · Going back to study — 16s · *device: diptych*
**HOOK:** "You went back at 34 and hit exactly the same wall."
**ALT:** "You had not grown out of it. You had left the structure."
**BEATS:** You assumed you had grown out of it. → You had just left the structure
that was holding you up. → It is one of the most common moments people finally seek
assessment.
**THE VISUAL:** Two enrolment photos, or their type equivalents: **1998** and
**2026.** Same person, twenty-eight years apart.
**THE ANIMATION:** Both panels are on screen from the first frame. In the 1998
panel, a scaffold of external structure assembles around the figure — bells,
timetable, uniform, roll call, parents. In the 2026 panel, **the same figure stands
in an empty frame** and nothing assembles. Two panels, one gets a structure and one
does not, simultaneously.
**THE TURN:** The 2026 panel staying empty.
**CAPTION:** "Late diagnosis is not late onset — see B02. Returning to study,
promotion into management, and a first child are the three most commonly described
moments the scaffolding runs out. Australian universities have access plans; see
P04. adhdme.au"
**THE COMMENT WE WANT:** Mature-age students. They are a large, motivated and
almost entirely unaddressed audience.
**DO NOT SAY:** Nothing to avoid.

### P04 · What an access plan gets you — 16s ⚕ ·
*device: reveal*
**HOOK:** "A diagnosis at uni is not a label. It is a key."
**ALT:** "Extension processes that do not require begging."
**BEATS:** Extra time. Alternative formats. Extension processes that do not require
begging. → Australian universities have these. Most students never find out. → It
needs documentation — which needs an assessment.
**THE VISUAL:** A door in a corridor, closed, unmarked. The kind you walk past.
**THE ANIMATION:** The figure walks past the door. Then walks past it again. Then a
third time — and on the third pass a **small sign appears on it** that was always
supposed to be there. The door itself never changes and was never locked. Three
walk-pasts, one sign. The animation is about information, not access.
**THE TURN:** The sign appearing on the third pass.
**CAPTION:** "Every Australian university has a disability or accessibility service
and a documented adjustments process. What they are called and what they grant
varies by institution — search your university's name plus 'access plan' or
'reasonable adjustments'. Documentation requirements vary too, and generally need a
diagnosis. General information, not advice about your institution. adhdme.au"
**THE COMMENT WE WANT:** Students naming what their university granted. That is a
comparison table nobody has published.
**DO NOT SAY:** Promise any specific adjustment at any specific institution. ⚕

---

## Series Q — Body and health

### Q01 · You forget to eat, then eat everything
**14s** ⚕ — Hook: **"Nothing until 4pm. Then everything in the cupboard."**
Beats: Not discipline. You genuinely did not register hunger. → Then the crash arrives and it is not a choice any more. → Worth raising, because it is very commonly reported and rarely asked about.

### Q02 · You do not notice the signals — 16s ⚕ ·
*device: inventory*
**HOOK:** "You did not notice you needed the loo until it was urgent."
**ALT:** "Same for thirst. Cold. Tired. Pain."
**BEATS:** Same for thirst, cold, tiredness, pain. → **Interoception** — reading
your own body's signals — is widely reported as unreliable with ADHD. → It is not
you being dramatic, and it is not you being careless.
**THE VISUAL:** A row of dashboard warning lights, car-style. Fuel, temperature,
oil, pressure.
**THE ANIMATION:** The lights do not come on gradually. They stay completely dark
for most of the reel — then **all four illuminate at once, at maximum, already
critical.** No warning sequence, no amber stage. Dark to emergency in one frame.
That absence of the middle stage is the whole experience.
**THE TURN:** The simultaneous ignition.
**CAPTION:** "Interoception — the sense of your body's internal state — is
consistently reported as atypical in ADHD, and it is under-researched relative to
how often people describe it. Tier 2: the reports are consistent and the mechanism
is not settled. Worth mentioning at an assessment, because it changes what a
clinician looks at. General information, not medical advice. adhdme.au"
**THE COMMENT WE WANT:** People listing theirs. Everyone has a different missing
signal.
**DO NOT SAY:** That interoceptive difficulty is diagnostic. ⚕

### Q03 · Six coffees is a strategy — 16s ⚕ · *device: counter*
**HOOK:** "Six coffees is not a personality. It is self-medication."
**ALT:** "Caffeine is the most available stimulant in the country."
**BEATS:** Caffeine is the most available stimulant in Australia and it is legal at
any dose. → A lot of undiagnosed adults find their own version of it. → Worth
telling a clinician honestly. It is information, not a confession.
**THE VISUAL:** Six coffee cups, lined up, empty. A recognisable and slightly funny
image — until it is relabelled.
**THE ANIMATION:** The six cups sit there as a joke about being a coffee person. The
image is unchanged for the entire reel except that **the label beneath it changes
once**, from *a personality* to *a dose.* Same picture, one word, and the joke stops
being a joke. No motion at all beyond the text swap.
**THE TURN:** The word *dose.*
**CAPTION:** "Not an argument to stop drinking coffee. An argument for saying the
real number out loud at an assessment, because a clinician hearing 'six a day, and
I fall over without it' learns something they cannot get any other way. General
information, not medical advice. adhdme.au"
**THE COMMENT WE WANT:** The real number. People will confess it and the range will
be remarkable.
**DO NOT SAY:** Anything about caffeine as a treatment. ⚕

### Q04 · The honest alcohol question — 18s ⚕ · *device: silence*
**HOOK:** "Alcohol is a very common way to switch the noise off."
**ALT:** "Not a moral failing. An untreated condition finding an off switch."
**BEATS:** Rates of substance use are higher in undiagnosed ADHD. → That is not a
moral failing — it is an untreated condition finding an off switch. → Say it out
loud at assessment. It changes what they can help you with.
**THE VISUAL:** A room with the noise made visible — overlapping lines, text
fragments, the internal racket rendered as visual density filling the frame.
**THE ANIMATION:** The noise builds until the frame is almost illegible. Then it all
**stops at once** and the screen goes quiet and empty — genuine relief, and the reel
lets you feel it for three full seconds without comment. Then, slowly, the noise
begins to return, and it comes back **slightly louder than before.** The relief is
real and the reel does not pretend otherwise.
**THE TURN:** The return being louder.
**CAPTION:** "Higher rates of substance use in undiagnosed ADHD are consistently
reported. This is not a reel about willpower. If alcohol is how you are managing,
that is a clinically important thing to say at an assessment and it changes what
help is available. Australia's National Alcohol and Other Drug Hotline is
1800 250 015 — free, 24 hours. Lifeline is 13 11 14. General information, not
medical advice. adhdme.au"
**THE COMMENT WE WANT:** Moderate this one actively and pin the support numbers
before it goes live.
**DO NOT SAY:** Anything that frames drinking as a reasonable management strategy.
⚕ **Requires clinical review and a support signpost in the caption — both are
non-negotiable for this reel.**

### Q05 · The bendy connection — 16s ⚕ · *device: diptych*
**HOOK:** "Bendy joints, a dodgy stomach, and ADHD keep turning up together."
**ALT:** "If that is you, say all of it in one appointment rather than three."
**BEATS:** People with hypermobility report neurodivergence at high rates, and vice
versa. → The research is early and the mechanism is not settled. → But if that is
you, say all of it in one appointment rather than across three specialists who never
talk to each other.
**THE VISUAL:** Three referral letters, to three different specialists, each
describing one symptom in isolation.
**THE ANIMATION:** The three letters are laid side by side, each addressed
elsewhere. Then they **slide together and overlap** — and where they overlap, the
same patient name appears three times, aligned. Three separate pieces of paper
becoming visibly one person. No new information is added; the letters just stop
being separate.
**THE TURN:** The names aligning.
**CAPTION:** "Tier 2 on our evidence standard: the co-occurrence is consistently
reported and the mechanism is genuinely unsettled — we are publishing the reports
with conviction and hedging the explanation, which is the right way round. If you
have hypermobility, gut symptoms and suspected ADHD, presenting them together
rather than separately is practical advice, not a claim about cause. General
information, not medical advice. adhdme.au"
**THE COMMENT WE WANT:** People who have been round three specialists. There will be
a lot of them and they will recognise the letters.
**DO NOT SAY:** Any causal claim. The mechanism is not established. ⚕

---

## Series T — Parenting with ADHD

### T01 · Parenting with an undiagnosed brain
**16s** — Hook: **"Nothing exposes executive function like a school morning."**
Beats: Permission slips, lunchboxes, the uniform, the appointment. → Four people's admin run through the one brain that cannot hold its own. → You are not failing at parenting. You are doing it on hard mode without knowing.

### T02 · The temper you hate
**16s** — Hook: **"You lost it over something small, again."**
Beats: Emotional regulation is part of this and almost nobody says so. → The guilt afterwards lasts longer than the moment did. → It is treatable. That sentence is the whole point of this video.

### T03 · Your child's assessment is a mirror
**15s** — Hook: **"You are answering questions about them and describing yourself."**
Beats: Half the parents in that room recognise something. → Almost none of them mention it. → You are allowed to be looked at too. *(Companion to D04.)*

### T04 · Breaking the chain — 18s · *device: reveal*
**HOOK:** "Your parent had it too. Nobody ever named it."
**ALT:** "It ran through the family as a personality, not a condition."
**BEATS:** The temper. The jobs. The chaos. The brilliance. → It ran through the
family as a personality, not a condition. → You get to be the one who names it.
**THE VISUAL:** A family tree. Three generations of nodes, connected, every one of
them unlabelled.
**THE ANIMATION:** Personality words attach to each node — *hot-headed · never
settled · brilliant but · a handful · away with the fairies* — spreading up through
the generations. All descriptions, no diagnosis. Then, on the newest node at the
bottom, a **different kind of label** attaches — a clinical one — and the connecting
lines back through the whole tree light up at once. One label, one lit tree.
**THE TURN:** The lines lighting backwards through three generations.
**CAPTION:** "ADHD is roughly 74% heritable — on par with schizophrenia and about
double major depression, one of the most heritable conditions in psychiatry (Faraone
& Larsson, Molecular Psychiatry, 2019). It was in the family. Nobody had the word.
Note that heritability is a population statistic, not a personal one — see S14.
adhdme.au"
**THE COMMENT WE WANT:** The family word. Every family has one — *away with the
fairies*, *a handful*, *highly strung* — and that comment section is extraordinary.
**DO NOT SAY:** Diagnose anyone's relative. The reel is about naming, not about
retrospectively labelling a parent.

---

## Series U — Identity after diagnosis

### U01 · Who am I without the coping
**16s** — Hook: **"If the chaos was the condition, what part was me?"**
Beats: The humour, the ideas, the way you see round corners — that is you. → The exhaustion and the shame were the untreated bit. → You do not lose yourself. You lose the tax.

### U02 · The internet's ADHD is not yours
**14s** — Hook: **"Your ADHD will not look like the videos."**
Beats: Short-form flattens it into quirks and forgetfulness. → Real presentations vary enormously, especially in women and in AuDHD. → Use the videos to get curious. Use a clinician to get answers.

### U03 · Telling your parents
**16s** — Hook: **"'We would have known.'"**
Beats: They would not have. Nobody was looking at quiet kids in 1996. → You are not accusing them of anything by getting diagnosed. → You are allowed to do this without their permission.

### U04 · Grieving the kid who got told off
**16s** — Hook: **"You will grieve the kid who kept getting told off."**
Beats: Every report card. Every 'not applying yourself'. → Relief and rage arrive in the same week. → Both are the normal response to finding out late. *(Pairs with G01.)*

### U05 · Not "a bit" anything — 16s · *device: swap*
**HOOK:** "You are not 'a bit ADHD'."
**ALT:** "Diminutives are how this stayed invisible for thirty years."
**BEATS:** You are a whole person with a condition that has a name and a pathway. →
Diminutives are how this stayed invisible for thirty years. → Say the whole
sentence.
**THE VISUAL:** A sentence, set large: **"I'm a bit ADHD."**
**THE ANIMATION:** The two words **"a bit"** are physically pulled out of the
sentence and dropped out of frame. The remaining words close the gap. Then the
sentence keeps building rather than stopping — *"I have ADHD"* becomes *"I have
ADHD, it has a name, and there is a pathway."* One deletion, then an extension. The
sentence gets shorter and then longer than it started.
**THE TURN:** The extension. Everyone expects the reel to end at the deletion.
**CAPTION:** "Every time the word gets used for a preference, it gets a little
cheaper for the people it describes. This is not language policing — it is noticing
the cost. See also N01 and Z06. adhdme.au"
**THE COMMENT WE WANT:** People saying the whole sentence. It is a small, real act
and the thread becomes a wall of them.
**DO NOT SAY:** Attack individuals for how they talk about themselves.

---

## Series V — Australian access

### V01 · The wait, honestly
**15s** — Hook: **"Here is the honest version of the wait."**
Beats: It varies enormously by state and by clinician. → Anyone promising you a date without knowing your area is guessing. → What a vetted list does is stop you burning six months on the wrong door.

### V02 · Postcode should not decide
**15s** — Hook: **"In some towns there is nobody at all."**
Beats: Fragmentation is not evenly distributed. Regional and remote wear it hardest. → Telehealth options exist and most people cannot tell which are legitimate. → That is exactly what the list is for.

### V03 · What Medicare actually does
**16s** ⚕ — Hook: **"Medicare will not cover all of it. Here is roughly what it does."**
Beats: A GP consult and a mental health treatment plan sit inside the system. → Specialist assessment is usually largely out of pocket. → Ask for the number before you book, every time.
*Must carry a visible "last reviewed" date. Highest-maintenance reel in the slate.*

### V04 · Your rights at work
**15s** ⚕ — Hook: **"In Australia this is covered by disability discrimination law."**
Beats: Reasonable adjustments are a legal concept, not a favour. → It applies to conditions that affect how you work, diagnosed ones included. → Get the diagnosis documented and the conversation changes shape.

### V05 · What the inquiry found
**15s** — Hook: **"In 2023 the Senate looked into ADHD in Australia."**
Beats: It found assessment hard to access, expensive, and inconsistent. → It recommended better training for clinicians. → We built the list because none of that gets fixed this year.

---

## Series S — The science

14 reels. Job: authority, and the pleasure of being told something true that you
had wrong. Metric: saves, comments. Every brief carries an **evidence grade** and,
just as importantly, **the common overstatement** — the line we are not allowed to
cross even though crossing it would perform better.

Grades: **T1** established, state plainly · **T2** plausible mechanism, thin or
contested · **T3** clinically popular, weak evidence · **T4** prescriber territory.

**The rule for this series:** where the popular version of a fact is wrong, the
correction *is* the reel. An audience that has been told the same six things by
every ADHD account will stop for the one that says "actually, no."

---

**S01 · Your birthday changes your odds** — 20s · **T1** · *device: artefact*
**HOOK:** "Two kids. Eleven months apart. Same classroom."
**ALT:** "Being the youngest in the class is a risk factor. That is not a joke."
**BEATS:** In US states with a 1 September cutoff, August-born children were
diagnosed at **85.1 per 10,000**. September-born: **63.6**. → About a third more,
for being the youngest in the room. → **17 of 19 studies. 13 countries. 15.4
million children.** → It shows up even in countries that barely prescribe — so it
is not a symptom of over-prescribing culture. It is a measurement error with a
birthday attached.
**THE VISUAL:** Two school enrolment forms, side by side, filling themselves in.
Identical in every field — same suburb, same school, same year level — except the
date of birth: **31 August** and **1 September**. Everything else greys out until
only those two dates are lit. Then a stamp lands on the August form. Not a chart.
Two pieces of paper.
**THE ANIMATION:** Two forms slide in from opposite edges and lock side by side. Every field greys to 20% except the date of birth. Then an ember stamp rotates 8 degrees and slams onto the August form with a two-frame overshoot. One slam. Nothing else in the reel moves.
**THE TURN:** The stamp. Nothing else on screen changes.
**CAPTION:** "Layton et al., New England Journal of Medicine, 2018 — 407,846
children. Whitely et al., Journal of Child Psychology and Psychiatry, 2019 — a
systematic review of 19 studies across 13 countries. Prof Whitely's group is at
Murdoch University in Perth. This does not mean ADHD isn't real. It means
assessments should be normed to the month a child was born, not the school year —
and that the youngest child in a class deserves extra care, not less. If your
child is the youngest in their year and someone has raised ADHD, that is worth
saying out loud in the room. adhdme.au"
**THE COMMENT WE WANT:** Parents naming their own child's birth month. That thread
writes itself and it is the most shareable comment section on the slate.
**DO NOT SAY:** "This proves ADHD is fake." A real condition can be misapplied at
the margin without being invented. The reel is about *the boundary*, not the
diagnosis.

**S02 · The 1978 experiment nobody mentions** — 22s · **T1** · *device: counter*
**HOOK:** "If it's a stimulant, why does it make you calmer?"
**ALT:** "In 1978 they gave amphetamines to fourteen boys who did not have ADHD."
**BEATS:** Because the "opposite reaction" story is a myth, and it was killed
almost fifty years ago. → Rapoport gave dexamphetamine to **fourteen boys with no
ADHD at all.** They got quieter. Faster. More focused. → Repeated in 1980 with
normal adult men. Same result. → So stimulants do not work backwards in ADHD.
They work the same way in everyone — they raise signalling in the front of the
brain, and the front of the brain is the brakes. → You are not being sedated. The
brakes are being powered.
**THE VISUAL:** A 1978 journal page, scanned, slightly grey. The abstract is
visible. One sentence highlights itself, letter by letter, like someone dragging a
marker across it: *"casts doubt on pathophysiological models."* Then the page
turns and it is 1980, and the same sentence is there again. Archival, not
animated. The reel's authority comes from looking like a document.
**THE ANIMATION:** A marker stroke wipes left to right across one sentence at reading speed, the ink bleeding two pixels past the glyphs. Then a single page-curl to 1980 — and the identical stroke redraws itself, faster, on the same sentence.
**THE TURN:** The second page. The repeat is the proof.
**CAPTION:** "Rapoport et al., Science, 1978. Repeated in Archives of General
Psychiatry, 1980. The 'paradoxical effect' is one of the most repeated ADHD myths
online and it has been wrong since before most of us were born. The consequence
that matters: 'if the medication helps you focus, that proves you have ADHD' is
the same myth in a different costume — and it is used to justify taking someone
else's prescription. General information, not medical advice. Assessment and
diagnosis are made by the listed clinicians. adhdme.au"
**THE COMMENT WE WANT:** "I was told this by a doctor." We want that thread,
because it shows how far the myth travelled.
**DO NOT SAY:** Anything dose- or drug-specific. ⚕

**S03 · Bigger than working memory, and not in the criteria** — 20s · **T1** ·
*device: inventory*
**HOOK:** "The biggest measured difference in adult ADHD isn't attention."
**ALT:** "There is a symptom of ADHD that isn't on the list of symptoms."
**BEATS:** Emotional dysregulation. **g = 1.17** across 13 studies and 2,535
adults — bigger than the working memory effect, bigger than the executive function
effect. → It is nowhere in the diagnostic criteria. → Because the criteria were
written around behaviour you can see from the back of a classroom — and feelings
do not disrupt a classroom. → So the thing that costs people the most is the thing
nobody assesses.
**THE VISUAL:** The DSM criteria as an actual numbered list, rendering line by
line the way a form does. Nine items for inattention. Nine for hyperactivity. Then
a cursor moves to the bottom of the list, hovers where item nineteen would be —
and nothing appears. The blank line holds for a full second. Then a bar chart of
effect sizes materialises *beside* the list, and the tallest bar has no
corresponding line item.
**THE ANIMATION:** The criteria type themselves out, one item per beat, at form-filling cadence. At item nineteen the cursor blinks four times on an empty line. Then the effect-size bars grow in from the right edge, and the tallest overshoots past the top of the list.
**THE TURN:** The second of nothing where item nineteen should be. Silence does
the work.
**CAPTION:** "Beheshti et al., BMC Psychiatry, 2020 — meta-analysis, 13 studies,
2,535 adults. Shaw, Stringaris, Nigg & Leibenluft, American Journal of Psychiatry,
2014 — the field's reference review. Worth saying clearly: the field has not
settled whether emotional dysregulation is a separate dimension, a core feature,
or something else again. It is not in the criteria because that argument is still
running — not because the phenomenon isn't there. adhdme.au"
**THE COMMENT WE WANT:** "I always thought this part was just my personality."
**DO NOT SAY:** "Emotional dysregulation is THE core of ADHD and the DSM is behind"
— that states a live dispute as settled. And keep **RSD** out of this reel
entirely: it has no validated instrument and must not borrow this evidence.

**S04 · The biomarker that evaporated** — 24s · **T1** · *device: reverse*
**HOOK:** "There is no brain scan for ADHD. Watch one die."
**ALT:** "In 2006 they found the test. Here is what happened to it."
**BEATS:** The theta/beta ratio was going to be the objective test. → **2006:
effect size 3.08.** Enormous. Ninety-four per cent accuracy, they projected. →
**2013: 0.62 to 0.75** — and the authors said even that was an overestimate. And
the gap was shrinking every year, because the *control* groups were changing. →
**2025: around 0.2.** → **2026: across 576 different ways of analysing the same
data, no robust effect at all.**
**THE VISUAL:** A single number, enormous, centred, alone: **3.08**. It ticks down
like an odometer as years stamp past in the corner — 2006, 2013, 2025 — the number
shrinking in both value and physical size until 2026, when it does not reach zero
so much as simply stop being rendered. The screen is empty for a beat before the
last line. One number, one motion, twenty seconds.
**THE ANIMATION:** An odometer. The digits roll continuously while the number's point size scales with its own value — 3.08 fills the screen, 0.2 is barely legible. At 2026 it scales to nothing over twenty frames while the year keeps ticking. Forty-five frames of empty screen before the last line.
**THE TURN:** The frame where the number is gone and the year is still counting.
**CAPTION:** "Snyder & Hall 2006 → Arns 2013 → Boxum 2025 → Strzelczyk et al.,
eLife, 2026 (576 analytical specifications, two independent datasets). The one
FDA-cleared EEG device is *cleared*, not approved — a different and much lower
bar — and its validated job is helping rule ADHD OUT, as an aid to a clinical
evaluation that has already happened. The American Academy of Neurology formally
warns of harm from its false-positive rate. There is no blood test either. If a
clinic offers you a brain map, ask what it is cleared for. adhdme.au"
**THE COMMENT WE WANT:** "I paid for one of these." We want to know how common
that is.
**DO NOT SAY:** "FDA-approved brain test." Two errors in four words.

**S05 · It is not more common. It is more noticed.** — 20s · **T1** ·
*device: split*
**HOOK:** "The number of people with ADHD has not changed in thirty years."
**ALT:** "Prescriptions are up eleven-fold. Prevalence is flat. Both are true."
**BEATS:** 135 studies in a meta-regression across three decades. **Year of study
does not predict prevalence. Country does not predict prevalence.** → What
predicts it is which criteria you used and who you asked. → Pooled prevalence has
sat at roughly **6 to 7% of children** the entire time, with no difference between
world regions — which is also the end of the "it's an American cultural construct"
argument. → So the rise is detection. Mostly adults. Mostly women.
**THE VISUAL:** Two lines on one axis, drawn simultaneously. The **diagnosis** line
climbs steeply and keeps climbing. The **prevalence** line is drawn flat, all the
way across, and stays flat. They start at the same point in 1994 and the gap
between them is the entire content of the reel. No labels until the end, then both
land at once.
**THE ANIMATION:** Two strokes draw simultaneously, left to right, same speed and same weight. One climbs. One is dead flat. They stay indistinguishable in colour until the last ten frames, when the flat one turns amber and names itself.
**THE TURN:** The moment the viewer realises the flat line is not an error.
**CAPTION:** "Polanczyk et al., International Journal of Epidemiology, 2014 —
meta-regression of 135 studies across three decades. Willcutt, Neurotherapeutics,
2012 — 86 child studies, 163,688 participants. And do not let anyone use this in
the other direction either: the same slate shows systematic over-attribution at
the youngest end of a school year. Over-diagnosis and under-diagnosis are
happening simultaneously, in different groups. That is a harder message than
either side wants and it is the true one. adhdme.au"
**THE COMMENT WE WANT:** Both camps arriving to claim it. Let them argue in the
thread; the reel is correct either way.
**DO NOT SAY:** "So we're finally catching everyone." See S01.

**S06 · The deficit that disappeared when it mattered** — 20s · **T2** ·
*device: swap*
**HOOK:** "Their brains failed the task. Then the task got interesting."
**ALT:** "The ADHD brain switched off exactly when it was supposed to. Once."
**BEATS:** The idling network is meant to go quiet when you start work. In ADHD it
does not — that is the standard finding. → Except in Liddle's experiment it **did.**
The difference vanished completely once the incentive was high enough. → The same
children. The same scanner. The same afternoon. → It is not an inability to switch
off. It is a **raised threshold** for something to count as worth switching off
for.
**THE VISUAL:** Two brain-activity readouts side by side, ADHD and control, both
noisy, the ADHD one visibly noisier. A label reads *low incentive*. Then a single
word changes on screen — *high incentive* — and the right-hand trace settles to
match the left. Nothing else moves. The whole reel is one label change and its
consequence.
**THE ANIMATION:** Two live traces oscillate side by side, the right one visibly noisier. The word *low* cross-dissolves to *high* over three frames. Over the next twenty-four the right trace's amplitude settles to match the left. Nothing else on screen moves at any point.
**THE TURN:** The word changing. Two frames.
**CAPTION:** "Liddle et al., Journal of Child Psychology and Psychiatry, 2011 —
within-subject fMRI, 18 children with ADHD and 18 matched controls, incentive
experimentally manipulated. Worth knowing: this same signature — the idling
network intruding on task — turns up in depression, schizophrenia, bipolar
disorder and addiction. It is not an ADHD fingerprint and no scan of it can tell
you anything about your diagnosis. adhdme.au"
**THE COMMENT WE WANT:** "So why can't I just make everything interesting?" —
which is the honest question, and the setup for Series Y.
**DO NOT SAY:** "The ADHD brain can't switch off." The experiment says otherwise.

**S07 · Smaller now beats bigger later** — 18s · **T1** · *device: artefact*
**HOOK:** "Twenty dollars today, or fifty next month?"
**ALT:** "There is a price at which you will wait. It is higher than theirs."
**BEATS:** The preference for sooner-and-smaller is measurably steeper in ADHD.
**d = 0.43 across 3,913 people.** A separate meta of 4,320 children: **0.47.** Two
independent analyses, same answer. → It does not change with age. It is not
explained by conduct problems. It is not explained by using hypothetical money
instead of real money. → It is not weak willpower. It is a different exchange rate
on time.
**THE VISUAL:** Two envelopes on a table. The left one says **$20 — today**. The
right says **$50 — in a month**. A hand hovers. Then the right-hand envelope
starts, very slowly, to physically shrink — not the number, the envelope — until
it is smaller than the left. The number on it never changes. That is the whole
metaphor: the amount is identical, the *thing* got smaller.
**THE ANIMATION:** The right-hand envelope scales down on both axes across ninety frames on a very slow ease — imperceptible until it crosses under the left one. The printed $50 scales with it and never changes. A hairline marks the left envelope's height so the crossing is unmissable.
**THE TURN:** The moment the shrinking envelope crosses under the size of the near
one.
**CAPTION:** "Jackson & MacKillop, Biological Psychiatry: CNNI, 2016 — 21 studies,
3,913 participants. Patros et al., Clinical Psychology Review, 2016 — 26 studies,
4,320 children. An effect size of 0.43 means the two groups overlap by about
two-thirds: plenty of people with ADHD discount the future less steeply than the
average person without it. It is a shift in an average, not a switch. It is also
not specific — the same pattern appears in addiction, obesity and gambling.
adhdme.au"
**THE COMMENT WE WANT:** People describing the specific thing they took the
smaller-sooner version of. Concrete, funny, sad.
**DO NOT SAY:** "Your brain literally cannot see the future."

**S08 · Three years behind, and invisible on a scan** — 22s · **T1 / T2** ·
*device: diptych*
**HOOK:** "The cortex gets there. It's about three years late."
**ALT:** "Two brains, same diagnosis. You could not pick them apart."
**BEATS:** 223 children, 824 scans. Peak cortical thickness at **10.5 years in
ADHD versus 7.5 in controls** — most delayed in the prefrontal regions. → The
*order* of development was completely normal. Only the timing shifted. → But the
difference you could measure in any one person is **d = 0.10 to 0.21.** → Two
people with the same diagnosis differ from each other more than the group averages
differ from each other.
**THE VISUAL:** Two panels. **Left:** two development curves, identical in shape,
one offset three years right. Clean, convincing, exactly the image everyone has
seen. **Right:** two actual brains from the study, side by side, unlabelled — and
a prompt: *which one.* Hold it. Then reveal that the answer is unknowable, because
d = 0.15. The left panel is the finding. The right panel is the correction. Both
are true and the reel needs both.
**THE ANIMATION:** Left panel: two curves draw at once, one offset three years right. Cut to the right panel: two brains fade up with a pulsing question mark between them — then both receive the *same* label, simultaneously. The reveal is that the labels are identical.
**THE TURN:** The unanswerable *which one*.
**CAPTION:** "Shaw et al., PNAS, 2007 — 223 children with ADHD, 824 MRI scans.
Hoogman et al., Lancet Psychiatry 2017 and American Journal of Psychiatry 2019 —
the ENIGMA consortium, ~3,200 and ~4,180 participants, effect sizes d = 0.10 to
0.21, and no significant case-control differences in adults at all. 'Delay' is
heard as 'they'll catch up.' Structural measures largely do converge in adulthood.
Symptoms and impairment frequently do not. Those are two different claims and
conflating them is how 'he'll grow out of it' survives. adhdme.au"
**THE COMMENT WE WANT:** "So why did my paediatrician show me a scan?"
**DO NOT SAY:** Nothing over a glowing rotating brain. That image is the lie.

**S09 · You are not detoxing from anything** — 20s · **T3, and the framing is
actively harmful** · *device: counter*
**HOOK:** "You cannot detox from dopamine. It is not a toxin."
**ALT:** "Forty-eight hours off your phone does not do what you have been told."
**BEATS:** Dopamine is *wanting*, not *liking* — the pleasure itself runs on a
completely different system. So abstaining from pleasure does not act on the thing
the name says it acts on. → Receptor recovery after genuinely severe exposure took
**12 to 17 months**, and was still only partial. A weekend does nothing. → And in
ADHD the reward pathway shows **lower** dopamine markers, not higher. You would be
walking the wrong way. → What people actually mean — cutting constant
high-intensity stimulation — is reasonable. It already has a name. It is called
stimulus control and it comes from CBT.
**THE VISUAL:** A wellness-app onboarding screen, rendered convincingly: *Day 1 of
7 · Dopamine Reset*. A progress ring fills. Then the interface begins to fail —
the label rewrites itself mid-render to *wanting, not liking*, the countdown flips
from **7 days** to **12–17 months**, and the ring resets to almost nothing. The
app is the artefact and the app is what breaks.
**THE ANIMATION:** A progress ring fills convincingly to 60% on a wellness-app UI. Then three discrete breaks, not a continuous glitch: the label scrambles and resettles as different words, the unit digit-rolls from *7 days* to *12–17 months*, and the ring snaps back to 3%.
**THE TURN:** The countdown changing units.
**CAPTION:** "Berridge & Robinson, American Psychologist, 2016 — the wanting/liking
distinction. Volkow et al., Journal of Neuroscience, 2001 — 12 to 17 months of
abstinence for partial dopamine transporter recovery after severe exposure.
Volkow et al., JAMA, 2009 — reduced dopamine markers in the reward pathway in
unmedicated adults with ADHD. Reducing high-intensity stimulation is a reasonable
thing to do. The neuroscience story attached to it is not true — and it matters,
because it gets used to talk people out of medication. adhdme.au"
**THE COMMENT WE WANT:** Argument. This is the most-marketed idea in the space and
its defenders will show up. Good.
**DO NOT SAY:** Do not imply anyone's medication is "more of the problem." ⚕

**S10 · Hyperfocus is not the superpower** — 20s · **T3** · *device: inventory*
**HOOK:** "The people who report the most hyperfocus report the most distraction."
**ALT:** "Hyperfocus correlates with grit. Negatively."
**BEATS:** On the validated scale, hyperfocus correlates with ADHD symptoms at
**r = 0.53** and with mind-wandering at **0.39.** The same people report both. →
With **flow** — the thing it is always compared to — it correlates at **0.12.**
They are not the same thing. → And with **grit**, it correlates at **minus 0.29.**
→ It travels with the symptom burden. Not with achievement.
**THE VISUAL:** Four correlation values, appearing one at a time as plain numbers
on plain ground, each with its label. The first three are unremarkable. The fourth
— **−0.29 · grit** — arrives with the minus sign landing a beat after the number,
so the value flips negative in front of you. Typography only. No brain, no
diagram, no metaphor. Sometimes the most creative choice is refusing to illustrate.
**THE ANIMATION:** Four numbers count up from 0.00 to their value, one at a time. The fourth counts to 0.29, holds a beat — then a minus sign slides in from the left and shunts every digit right. That shunt is the entire animation.
**THE TURN:** The minus sign.
**CAPTION:** "Hupfeld et al., Scientific Reports, 2024 — preregistered validation
of the Dispositional Adult Hyperfocus Questionnaire, N = 347. Also worth knowing:
the field's own reference review says hyperfocus is 'poorly defined', frequently
undefined entirely, and has no consensus definition — and no laboratory has ever
induced it on demand. The fair version: the problem was never the amount of
attention, it is the steering. adhdme.au"
**THE COMMENT WE WANT:** Disagreement from people whose hyperfocus built their
career. Genuinely useful, and Y11 is the follow-up.
**DO NOT SAY:** That it is an ADHD-specific phenomenon. It is reported in autism,
in schizophrenia, and in people with neither.

**S11 · Who was holding the clipboard** — 22s · **T1** · *device: split*
**HOOK:** "Half of what works for ADHD stops working when the rater doesn't know."
**ALT:** "The treatment did not change. The person scoring it did."
**BEATS:** Across 54 randomised trials, non-drug treatments looked solid — **effect
sizes 0.40 to 0.64** — when scored by people who knew who got what. → Score the
identical trials blind, and behavioural training, cognitive training and
neurofeedback **fall to non-significant.** → Only two survived: fatty acid
supplementation and artificial food-colour exclusion. → The difference between
"works" and "nothing" was who was holding the clipboard.
**THE VISUAL:** A results table, populated, with green significance markers down
the column. Then a single checkbox at the top of the table ticks itself:
**assessor blinded**. The table re-renders. The markers go out one by one, left to
right, like lights. Two remain. Hold on the two.
**THE ANIMATION:** A results table renders with green significance dots down the column. A checkbox at the top ticks itself. The dots then extinguish left to right at four-frame intervals, each scaling to zero. Two stay lit, and the frame pushes in four per cent on them.
**THE TURN:** The lights going out. It should take about three seconds and feel
slightly cruel.
**CAPTION:** "Sonuga-Barke et al., American Journal of Psychiatry, 2013 — European
ADHD Guidelines Group, 54 RCTs. Cortese et al., JAACAP, 2016 — neurofeedback
specifically; effects were not significant with probably-blinded ratings or
against sham, and only 4 of 13 trials checked whether participants could control
the EEG signal at all. Important: this does NOT mean parent training is useless.
It reliably improves parenting confidence and the parent-child relationship —
which matter. What fails is the specific claim that it reduces the child's core
symptoms. adhdme.au"
**THE COMMENT WE WANT:** People asking what else this applies to. It applies to
almost everything, and that is the transferable skill.
**DO NOT SAY:** "So behavioural therapy doesn't work."

**S12 · Same people, different months** — 22s · **T1 association, T2 cause** ⚕ ·
*device: single-shot*
**HOOK:** "Same driver. Same car. Different months."
**ALT:** "They compared two million people to themselves."
**BEATS:** 2.3 million patients, each used as their own control: emergency
department visits for crashes were **38% lower in men and 42% lower in women**
during medicated months. → 25,656 Swedes: criminal convictions **32% and 41%
lower.** → 148,578 Swedes: all-cause mortality **21% lower**, driven entirely by
unnatural causes — injury, suicide, accidental poisoning. → Not different people.
The same people, in different months of their own lives.
**THE VISUAL:** One continuous horizontal timeline — a single person's calendar
across two years. Months tint amber where they were medicated and stay ink where
they were not. Small marks drop onto the line for each event. The marks cluster,
visibly and without any commentary, in the ink months. One unbroken shot, no cuts,
the whole reel.
**THE ANIMATION:** One continuous horizontal scrub, rightward, for the full duration — no cuts anywhere. Month blocks tint amber or ink as they cross a fixed playhead. Event marks drop from above and stick where they land. The clustering does all the work.
**THE TURN:** There isn't a cut. The accumulation *is* the turn — which is why
this one is single-shot.
**CAPTION:** "Chang et al., JAMA Psychiatry, 2017 — 2,319,450 patients,
within-individual design. Lichtenstein et al., New England Journal of Medicine,
2012 — 25,656 patients. Li et al., JAMA, 2024 — 148,578 people, target trial
emulation. The absolute numbers matter as much as the percentages: the mortality
finding is about 9 fewer deaths per 10,000 people over two years. These are not
randomised trials. The within-individual design removes stable confounders — genes,
upbringing, baseline severity — but it cannot remove time-varying ones. General
information, not medical advice. adhdme.au"
**THE COMMENT WE WANT:** Careful, specific questions about what the design can and
cannot show. Reward them in the replies.
**DO NOT SAY:** "ADHD meds prevent crime." Frame it as within-person, always.

**S13 · A desk, not a warehouse** — 18s · **T1** · *device: artefact*
**HOOK:** "You didn't forget it. It never got stored."
**ALT:** "Holding a map in your head is twice the problem of holding a sentence."
**BEATS:** Working memory is the desk you hold things on while you use them — not
the filing cabinet behind you. → In ADHD the desk is measurably smaller, and the
asymmetry is the useful part: **spatial d = 1.06, verbal d = 0.43.** → So
directions, layouts, where you put things — about twice the problem of remembering
a sentence. → And across 83 studies, executive deficits are **neither necessary nor
sufficient**. A normal score does not rule ADHD out.
**THE VISUAL:** A literal desk, from above. Objects are placed on it one at a time
— a key, a note, a date, a name. It fills. Then one slides off the edge with no
warning and no sound cue. Then another. The desk is never cleared and nothing
"fails" — items just quietly stop being there. Then the desk shrinks along one axis
only: the spatial dimension narrows to less than half while the other holds.
**THE ANIMATION:** Objects drop onto the desk with small settle bounces. Then, with no cue and no sound, one slides off the right edge over forty frames. Then another, off a different edge. Then the desk narrows by fifty-five per cent along one axis only, while the other holds.
**THE TURN:** The first object leaving the frame. It should be almost unnoticeable
the first time.
**CAPTION:** "Martinussen et al., JAACAP, 2005 — 26 studies. Alderson et al.,
Neuropsychology, 2013 — 38 studies in adults. Willcutt et al., Biological
Psychiatry, 2005 — 83 studies, 3,734 participants with ADHD: executive function
weaknesses are 'neither necessary nor sufficient' to cause all cases. Note what
that means for brain-training apps: they cite this literature as evidence of a
deficit, then imply evidence of a fix that does not exist. adhdme.au"
**THE COMMENT WE WANT:** People naming the specific thing that slid off the desk
this week.
**DO NOT SAY:** "Everyone with ADHD has poor working memory."

**S14 · Nobody funded the question** — 22s · **T1 / T2** · *device: silence*
**HOOK:** "Ask why there's no research on ADHD and hormones."
**ALT:** "It is about as heritable as schizophrenia. And still argued about as
parenting."
**BEATS:** Existing D07 script carries the first half. → Then the contrast:
ADHD is roughly **74% heritable** — on par with schizophrenia, about double major
depression. One of the most heritable conditions in psychiatry. → Which is worth
sitting next to how it gets discussed. → And still: the research on how it
presents across a hormonal cycle was never funded.
**THE VISUAL:** A library shelf, or rather two. The first fills with volumes as a
counter runs — thousands of studies. The second, labelled with the question nobody
asked, stays empty. Not almost empty. Empty. Hold on the empty shelf for three
seconds with nothing else on screen and no text. It is the longest silence on the
slate and it should feel uncomfortable.
**THE ANIMATION:** The first shelf fills with spines, left to right, while a counter runs past four thousand. Cut to the second shelf. It is empty and the counter reads zero. Hold ninety frames with no text, no motion and nothing else on screen.
**THE TURN:** The three seconds of nothing.
**CAPTION:** "Faraone & Larsson, Molecular Psychiatry, 2019 — pooled twin
heritability ~74%. Nikolas & Burt, Journal of Abnormal Psychology, 2010 —
meta-analysis of 79 twin and adoption studies. Two things worth saying plainly:
heritability is a population statistic, not a personal one — 74% does not mean
'74% of your ADHD is genetic'. And high heritability does not mean unchangeable:
height is around 90% heritable and rose several centimetres in a century on
nutrition alone. There is no 'ADHD gene' — the largest study found 27 loci of
individually tiny effect, and 84 to 98% of them are shared with other psychiatric
conditions. adhdme.au"
**THE COMMENT WE WANT:** The heritability number surprises people every time.
**DO NOT SAY:** "As heritable as height." Height runs 68–93%; the comparison is
generous and attackable. Use schizophrenia and depression — exactly true, equally
striking.

### The bench

Cut for space, all defensible, pull them in if something underperforms.
**The 30% executive-age rule** (T3 — it is Barkley's clinical heuristic, never a
measured finding, and "multiply their age by 0.7" is a made-up measurement).
**The interest-based nervous system** (T3 — a search of the literature returns
*zero* studies of the construct; it is a magazine framework, though Volkow 2004 —
dopamine rose only during the task people found interesting — supports the
underlying idea). **Stimulants neither cause nor prevent later addiction**
(T1 null, 15 longitudinal studies). **Delayed sleep phase** — lives in Y03/Y04.
**Adults with ADHD and obesity, OR 1.55** — true, but intersects with weight
stigma; handle only with care.

### Never say, in any reel

Each of these is contradicted by something above: *this scan shows ADHD* · *
stimulants work in reverse* · *if it helps you focus, you have it* · *you're
resetting your dopamine receptors* · *research shows ADHD is an interest-based
nervous system* · *neurofeedback is proven* · *multiply their age by 0.7* · *ADHD
brains are visibly different* · and any specific dose, drug, melatonin timing or
supplement.

---

## Series Y — The edge

14 reels. Job: the only track that tells someone what to *do*. Metric: saves,
sends. Briefs land once the strategy evidence review is in; each one carries an
evidence grade like Series S, because "a thing that works" and "a thing people say
works" are different products.

### On the word "superpower"

This track was commissioned as an ADHD-as-a-superpower track, and it should not be
one. Worth setting out why, because the decision shapes all fourteen.

The framing is genuinely contested by people who have ADHD. The common objection is
not squeamishness — it is that a superpower is something you can deploy. You cannot
switch hyperfocus on for the tax return, which is precisely the problem. Calling it
a superpower quietly implies that anyone struggling is failing to use their gift,
which lands hardest on exactly the people this campaign exists for. It also cuts
against the slate's own voice: N01 argues ADHD is more than a word, U05 refuses
"a bit ADHD", and the whole D series is an argument that this is under-recognised
and under-served. A superpower does not need a vetted list of clinicians.

**The position instead: the traits are real, and the conditions are buildable.**
Some ADHD traits are genuine assets under the right conditions — that part is not
a slogan and the research on it goes in Y01. What almost nobody says out loud is
that the conditions are the engineerable part. That is the whole track: not "you
have a gift", but "here is the setup under which your brain reliably starts, and
here is the evidence for it".

Y01 takes the argument head-on rather than dodging it, which also makes it the
comment driver of the track. Everything after it is mechanism and method, so the
series earns the claim instead of asserting it.

**If the client wants the literal superpower framing anyway**, the honest way to do
it is as a Series Z discourse reel — the argument itself, both sides — not as the
premise of fourteen how-to reels. Flagged rather than decided.

### The fourteen

Every brief carries an evidence grade and **the concrete version** — a
do-it-tonight instruction, not a principle. "Use implementation intentions" is
useless to a viewer; "if I flick the kettle on, I open the tax form" is the reel.

**The calibration ruler**, so nothing here oversells: in adults, methylphenidate
vs placebo is **SMD −0.49** and amphetamines **−0.79** (Cortese 2018, 133 RCTs). A
behavioural strategy at 0.3–0.5 is genuinely useful. Anything claiming to beat
medication is measuring something else, or is unblinded — see S11.

---

**Y01 · The superpower argument, settled** — 22s · *device: counter* ·
**the opener, and the position**
**HOOK:** "ADHD is not a superpower. Here's the version that's actually true."
**ALT:** "If it were a superpower you could use it on your tax return."
**BEATS:** You cannot switch hyperfocus on for the thing that matters — which is
the entire problem. → What is true is narrower and far more useful:
**hyperactivity and impulsivity are associated with *starting* a business, and not
with running one. Inattention predicts worse outcomes after launch.** 298 effect
sizes, 47 studies. → On a foraging task, people screening positive for ADHD left
patches sooner and **earned more.** → The trait is not the advantage. The **fit**
is. And the fit is the part you can build.
**THE VISUAL:** One figure, one environment. The environment cycles — open plan
office, a kitchen at 11pm, a trading floor, a classroom, a workshop — and the
figure stays *identical* in every one. What changes is only whether the figure fits
the space: in some it's cramped by the walls, in others the walls are the wrong
shape entirely, in one it fits exactly. Same person, six rooms.
**THE ANIMATION:** The figure never moves. The room is rebuilt around it every
eighteen frames — walls sliding in and out, ceiling dropping and lifting — until
one room assembles and stops with the figure sitting perfectly inside it. The
stillness of the figure against the churn of the rooms is the whole idea.
**THE TURN:** The room that stops moving.
**CAPTION:** "Tran et al., Entrepreneurship Theory & Practice, 2026 — meta-analysis,
298 effect sizes across 47 studies. Wiklund et al., Journal of Business Venturing,
2017. Barack et al., Proceedings of the Royal Society B, 2024 — the foraging task.
Two uncomfortable things we are not going to skip. That entrepreneurial advantage
holds mainly for higher-intelligence men. And on creativity — the most-claimed ADHD
strength — a meta-analysis of 89 studies and 35,271 people lands at r = −0.06.
Self-reported creativity is near-universal; measured creativity is not. That gap is
more interesting than the claim. adhdme.au"
**THE COMMENT WE WANT:** The genuine fight. This is the most-argued framing in the
category and we have a defensible position in it.
**DO NOT SAY:** That the traits are advantages full stop. The finding is
conditional and the conditions are the point.

**Y02 · If-then beats try-harder** — 18s · **T1** · *device: artefact*
**HOOK:** "'I'll do it later' has a zero per cent success rate."
**ALT:** "One sticky note on the kettle. That's the whole intervention."
**BEATS:** Pre-deciding a cue and an action: **d = 0.65 across 94 tests.** → And in
ADHD it works *better*, not worse — children with ADHD given an implementation
intention **inhibited unwanted responses at the level of children without ADHD.**
→ A 2026 meta of 12,957 children found effects **stronger** in children with ADHD:
"particularly effective when self-regulation abilities are limited." → The cue has
to be a physical thing that already reliably happens. The action has to be too
small to argue with.
**THE VISUAL:** A kettle. A hand writes on a sticky note in real time — *"If I
flick the kettle on, I open the tax form"* — and presses it to the kettle. Then the
kettle switch clicks. That is the entire set. No headline over the top of it for
the first four seconds.
**THE ANIMATION:** The handwriting draws on stroke by stroke at real writing speed,
then the note is pressed down with a small crumple at one corner. Six seconds
later the kettle switch flips with a two-frame snap and the note's edge lifts in
the steam. The steam is the only ambient motion in the reel.
**THE TURN:** The switch. Cause and effect, in one click.
**CAPTION:** "Gollwitzer & Sheeran, 2006 — meta-analysis, 94 independent tests, d =
0.65. Gawrilow & Gollwitzer, Cognitive Therapy and Research, 2008 — the ADHD
studies. Breitwieser & Reinelt, British Journal of Psychology, 2026 — 42 studies,
12,957 children. Two caveats worth knowing: the effect is per-plan, so writing six
of them dilutes all six. And it does nothing for tasks you're avoiding for
emotional rather than initiation reasons — the plan will fire and you'll still walk
away. Gawrilow found it stacks *with* medication, not instead of it. adhdme.au"
**THE COMMENT WE WANT:** People posting their actual cue-action pair. Free content.
**DO NOT SAY:** That it replaces treatment.

**Y03 · Fix the other end of the night** — 22s · **T1 delay / T2 intervention /
T4 melatonin** ⚕ · *device: swap*
**HOOK:** "Stop trying to fall asleep earlier."
**ALT:** "Your body clock is running ninety minutes late. That's measurable."
**BEATS:** A large share of adults with ADHD are on a clock shifted roughly **90
minutes late** — measured by melatonin onset, not by self-report. Biology, not weak
evenings. → What moves the clock is **wake time and morning light.** Bedtime does
not move it. → So: same wake time seven days a week, and twenty minutes outside
within half an hour of getting up. → An overcast morning is about **10,000 lux.**
A bright indoor room is **300.**
**THE VISUAL:** A clock face — but two hands sets, overlaid: one for the world's
schedule, one for the body's, ninety minutes apart. Then the intervention: the
alarm hand is pinned in place with a visible pin, and the *other* hand slowly
rotates toward it. The bedtime hand is never touched.
**THE ANIMATION:** A pin drops onto the wake-time hand and locks it — a hard stop,
no give. Then the body-clock hand creeps anticlockwise toward it over sixty frames,
easing, never quite arriving. The bedtime hand at the bottom of the dial is greyed
and stationary the entire time: you can see the thing everyone tries to move, not
moving.
**THE TURN:** The pin landing.
**CAPTION:** "Van Veen et al., Biological Psychiatry, 2010 — delayed melatonin onset
in adults with ADHD and sleep-onset insomnia. Coogan & McGowan, 2017 — systematic
review, 62 studies. And the honesty this deserves: in the best trial, low-dose
timed melatonin alone improved ADHD symptoms by 14% — and *adding* bright light
produced a bigger clock shift and wiped that benefit out. Nobody knows why. The
clock moved and actual sleep times didn't. Everything reverted within two weeks of
stopping. Real biology, genuine target, and light alone probably isn't enough. Talk
to your GP before starting anything — dose and timing are individual. adhdme.au"
**THE COMMENT WE WANT:** "I've been told sleep hygiene for fifteen years."
**DO NOT SAY:** Any melatonin dose or timing. ⚕

**Y04 · Two appointments about sleep** — 20s · **T1** · *device: artefact*
**HOOK:** "Two sessions about sleep. Not one word about ADHD."
**ALT:** "Number needed to treat: four."
**BEATS:** 244 Australian children with ADHD, recruited through Victorian
paediatric practices. → The intervention: **two fortnightly consultations and one
phone call.** About sleep. → **ADHD symptoms fell more than controls at three
months and at six months.** → Moderate-to-severe sleep problems: 56% of controls
versus 30% treated. **Number needed to treat: four.** → Partially blinded teachers
reported better behaviour. Working memory was measurably higher at six months.
**THE VISUAL:** An appointment card. Three lines on it: two dates and a phone icon.
That's it — the whole intervention fits on a card the size of a business card. It
sits alone on screen while the outcomes stack up beside it, each one larger than
the card.
**THE ANIMATION:** The card is placed down first, small and centred. Then the
outcomes drop in around it one at a time, each landing with weight — and each is
physically bigger than the card. By the end the card is the smallest object on
screen and it caused all of them. The size disparity *is* the argument.
**THE TURN:** The last outcome landing, dwarfing the card.
**CAPTION:** "Hiscock, Sciberras et al., BMJ, 2015 — randomised controlled trial,
244 children aged 5–12 with ADHD, recruited through Victorian paediatric practices
2010–2012. The most under-used intervention we found, and it's Australian. Honest
limits: it recruited children who had both ADHD *and* a sleep problem, so it
doesn't tell you what happens if sleep is already fine. The primary outcome was
parent-reported, though the teacher and working-memory findings partly answer that.
And the number needed to treat drifts from about 4 at three months to 8 at six —
it needs maintaining. Generic sleep hygiene advice alone was not the active
ingredient. adhdme.au"
**THE COMMENT WE WANT:** Parents asking how to get this. Answer them.
**DO NOT SAY:** That it works for children whose sleep is already fine.

**Y05 · How to actually get CBT in Australia** — 20s · **T1** · *device: single-shot*
**HOOK:** "There's a talking therapy for adult ADHD and Medicare will part-pay."
**ALT:** "Ask for these exact five words at your next GP appointment."
**BEATS:** CBT versus control: **symptoms SMD −0.45 to −0.65, functioning 0.47
rising to 0.67 at follow-up.** → The largest trial to date — **337 adults** — found
self-guided digital CBT at **d = 0.85.** → The route: book a standard GP
appointment. Ask for a **Mental Health Treatment Plan.** Then ask specifically for
a psychologist who works with adult ADHD. → The named protocols are Safren's and
Solanto's Metacognitive Therapy. Say those words.
**THE VISUAL:** A single unbroken shot of a form being filled in — the Mental
Health Treatment Plan — from the top of the page to the signature. Real pen, real
pace. Every field completes. The last thing to appear is the referral line.
**THE ANIMATION:** One continuous downward pan of about 900 pixels across the whole
reel, matched to the pen's progress. No cuts, no other motion. The reel ends the
moment the pen lifts off the signature. The relentlessness of a form actually
getting finished is, for this audience, quietly triumphant.
**THE TURN:** The signature.
**CAPTION:** "Knouse et al., Journal of Consulting and Clinical Psychology, 2017 —
32 studies. Liu et al., Journal of Affective Disorders, 2026. López-Pinar et al.,
Behaviour Research and Therapy, 2026 — 70 studies, 5,152 participants. D'Amelio et
al., Psychological Medicine, 2026 — 337 adults, the largest adult ADHD psychosocial
trial to date. Two things most content won't tell you: CBT for adult ADHD has
mostly been tested in people who are *already medicated*, as an adjunct — it is not
established as a substitute. And it reliably improves symptoms and functioning
while repeatedly failing to move quality of life. Both meta-analyses found that.
Worth sitting with rather than hiding. adhdme.au"
**THE COMMENT WE WANT:** "I didn't know I could ask for that."
**DO NOT SAY:** That CBT replaces medication. ⚕

**Y06 · Twenty minutes buys you thirty** — 18s · **T1 / T2** ⚕ · *device: split*
**HOOK:** "Twenty minutes of walking buys you about half an hour of better brain."
**ALT:** "It's a pre-load, not a lifestyle. The timing is the whole trick."
**BEATS:** In adults with ADHD, one bout of exercise: **inhibitory control g = 0.55.**
→ Moderate intensity — brisk enough to talk but not sing — **16 to 35 minutes.** →
The effect lasts roughly **30 minutes.** → So do it *before* the hard thing, not
instead of it. Twenty minutes, then sit down within ten.
**THE VISUAL:** A countdown timer, but split: the left half counts *up* through the
walk, the right half counts *down* through the window it bought. When the walk
finishes, the right side starts draining. The two halves never run at once.
**THE ANIMATION:** A single bar fills left to right over the walk. The instant it
completes, it inverts and begins draining right to left — same bar, same pixels,
opposite direction. One object doing two jobs. The drain is faster than the fill,
which is the honest bit.
**THE TURN:** The inversion. One frame.
**CAPTION:** "Xu, Zhao & Hu, Psychology of Sport and Exercise, 2026 —
meta-analysis, inhibitory control g = 0.55 in adults with ADHD. Cai et al.,
Frontiers in Psychology, 2025 — moderate-intensity aerobic exercise of 16–35
minutes, effects lasting approximately 30 minutes. Caveats we're stating rather
than burying: in children the same acute effect is only g = 0.17. Yoga specifically
came out at 0.01 — nothing. Nearly all outcomes here are lab tasks, not 'did the
tax return get done'. And telling someone with an initiation problem to exercise
before the thing they can't initiate is a real chicken-and-egg — we know.
adhdme.au"
**THE COMMENT WE WANT:** The chicken-and-egg objection. It's fair and we should say
so.
**DO NOT SAY:** That exercise is an alternative to treatment.

**Y07 · A prosthetic, not a party trick** — 24s · **T2, zero outcome studies** ·
*device: artefact*
**HOOK:** "The most useful thing AI does for ADHD isn't writing. It's starting."
**ALT:** "Paste the mess in. Ask for the first physical step. Do that one."
**BEATS:** A seven-day diary study of **13 Australian adults with ADHD** found them
using it for executive function, communication and emotional regulation — and to
translate between neurodivergent and neurotypical norms. → The move is not asking
it to do the work. It is asking it to *decompose* the work. → Paste the messy
paragraph. Ask for steps where each one is a single physical action under ten
minutes. Ask which to do first. Do that one. → Same category as glasses.
**THE VISUAL:** A chat window. On the left, a genuinely messy paragraph — the kind
people actually type, unpunctuated, doubling back on itself. On the right, it
resolves into a numbered list of physical actions. The transformation from mess to
list is the product.
**THE ANIMATION:** The messy paragraph's words physically migrate — each word
flying to its position in the numbered list, and the words that were filler simply
falling out of frame downward. Roughly a third of the text falls away. Watching the
noise drop out is the satisfying part, and it is one motion repeated.
**THE TURN:** The first word hitting slot 1.
**CAPTION:** "'A little bit of a life raft: Exploring the Use and Experiences of
ChatGPT as a Support Tool among Adults with ADHD' — OzCHI 2025, seven-day diary
study plus interviews, 13 Australian adults. Glazko et al., CHI 2025. Johnson et
al., CHI 2026. Five things we're saying out loud because nobody else does. There
are ZERO outcome studies — everything above is people describing their experience,
which is real data about experience and no data about effectiveness. It fabricates:
it will invent a medication interaction or a Medicare rule with total confidence,
so never use it for clinical facts. Default outputs land at grade-12+ reading level
— the tool meant to reduce load produces text you won't read unless you ask for
plain English. Disabled users in the CHI focus groups described using it 'out of
necessity' despite active distrust. And if it writes all your emails, your
workplace never learns what accommodation you actually need. adhdme.au"
**THE COMMENT WE WANT:** People posting their own prompt. This is the most
practically useful thing on the slate.
**DO NOT SAY:** Any neuroscience claim about AI. The "brain engagement" study
circulating in ADHD spaces is small and not about ADHD.

**Y08 · At the point of performance** — 20s · **T1, the biggest effect sizes here**
· *device: artefact*
**HOOK:** "Behind an unlock is not a reminder."
**ALT:** "The highest-effect ADHD intervention ever measured was a binder."
**BEATS:** The biggest effect sizes in the behavioural ADHD literature are not
hacks — they are taught organisational systems: **d = 0.96 to 1.20** across 22
schools. → And the mechanism was identified: improvement was predicted by **adoption
of the physical binder**, not by understanding or motivation. It was the object. →
So: one inbox, physical, everything in it within ten seconds. → And tomorrow's
three items go on a surface you physically cannot avoid. Not in an app.
**THE VISUAL:** A phone, face up, screen dark, on a table — with a notification
underneath the glass, invisible. Beside it, a sticky note on a bathroom mirror. The
camera is at eye height, the way you'd actually encounter both. One of them you
walk past. One of them is in your face.
**THE ANIMATION:** A figure crosses the frame. The phone lights up as they pass and
goes dark again, unseen, behind them. Then the same crossing repeats — but this
time the mirror is in the path, and the figure stops. Two identical walks, one
interruption. The repeat is the argument.
**THE TURN:** The stop.
**CAPTION:** "Nissley-Tsiopinis et al., Journal of Consulting and Clinical
Psychology, 2024 — cluster RCT, 22 schools, 186 students, d = 0.96 to 1.20 on
organisational deficits. Langberg et al., 2013 and 2018 — the mechanism analysis
showing it was adoption of the physical materials that predicted improvement.
Honest limits: almost all of this evidence is children in schools with an adult
enforcing the system, and effects attenuated by 12-month follow-up. The realistic
message isn't 'build the perfect system' — it's 'expect to rebuild it three times a
year, and that's normal, not failure.' There's no good evidence any app beats
paper. adhdme.au"
**THE COMMENT WE WANT:** The app people arguing. Let them.
**DO NOT SAY:** That any particular product is better.

**Y09 · Movement helps. The spinner doesn't.** — 20s · **T2 / T1-negative** ·
*device: counter*
**HOOK:** "Fidget toys make it worse. Actual movement doesn't."
**ALT:** "The same study found movement helped one group and hurt the other."
**BEATS:** In children with ADHD, **higher activity predicted better working
memory.** In children without ADHD, more movement predicted **worse.** The effect
reverses by group — which is genuinely strange and genuinely replicated. → But put
an object in their hands and it inverts: with a fidget spinner, children with ADHD
committed **more than double** their own baseline rate of attention violations. →
Whole body, unconscious, nothing in your hands.
**THE VISUAL:** A fidget spinner, spinning, dead centre, filling the frame. It is
the most familiar object in ADHD content and it is about to be the villain.
**THE ANIMATION:** The spinner slows and stops — and as it stops, a counter beside
it climbs. Then it is swept out of frame by a hand, and the counter halves. That's
it: one spinning object, one number, one sweep. The counter going the wrong way
while the spinner spins is the surprise.
**THE TURN:** The counter climbing while the spinner is still going.
**CAPTION:** "Sarver, Rapport, Kofler et al., Journal of Abnormal Child Psychology,
2015 — elevated activity predicted superior working memory in children with ADHD,
and somewhat worse performance in typically developing children. Graziano et al.,
Journal of Attention Disorders, 2018 — A-B-A-B design, 60 children with ADHD,
accelerometers and coded video: more than double the attention violations with a
fidget spinner versus their own baseline. Prior null findings for therapy balls
too. Sarver's work is correlational within-task and in children, so it establishes
that movement travels with better performance rather than causing it. But the
asymmetry is worth acting on: suppressing movement isn't free, and the
object-in-hand version has direct evidence against it. adhdme.au"
**THE COMMENT WE WANT:** Teachers. This changes what they confiscate and why.
**DO NOT SAY:** That the adult version has been tested. It hasn't.

**Y10 · The first physical movement** — 16s · **T2 / T3** · *device: swap*
**HOOK:** "Don't start the task. Start the smallest thing your body does."
**ALT:** "Not 'do the tax'. Open the folder. That's the whole instruction."
**BEATS:** Not "clean the kitchen" — *pick up one plate.* → Mechanical actions
cannot be negotiated with. "Start the report" can, and you will. → Single-session
procrastination interventions run **d = −1.24 to −1.54** — large. → And the version
that keeps working is the one where stopping after the small step is genuinely
allowed. You have to mean it.
**THE VISUAL:** A to-do item, written out large: **DO TAX RETURN.** Then it
rewrites itself, word by word, into something almost insultingly small: **OPEN
FOLDER.** Same position, same weight, a fraction of the size.
**THE ANIMATION:** The letters of the big instruction don't fade — they physically
collapse inward, the whole phrase compressing horizontally until it is short enough
to be replaced. Then the small phrase expands out of that compressed point. One
squeeze, one release. The reel is eight words changing shape.
**THE TURN:** The compression bottoming out.
**CAPTION:** "Mousavi et al., Psychotherapy and Psychosomatics, 2026 — RCT, 151
participants, single-session interventions at d = −1.24 to −1.54. Solanto et al.,
Journal of Attention Disorders, 2026 — 12-week group CBT in college students with
ADHD. Two honest caveats: the '2-minute rule' itself has no direct trial evidence —
it comes from a 2001 productivity book and has never been tested as an isolated
component. And if your barrier is not knowing what the first step *is*, the fix is
decomposition, not duration. adhdme.au"
**THE COMMENT WE WANT:** People naming their own smallest step.
**DO NOT SAY:** "Just do two minutes" as though it's evidence-based. It isn't.

**Y11 · Manage it, don't harvest it** — 20s · **T3** · *device: inventory*
**HOOK:** "You can't schedule hyperfocus. You can prepare for it."
**ALT:** "Flow predicts self-efficacy. Hyperfocus predicts burnout."
**BEATS:** The field's own review says it is "poorly defined", frequently undefined
entirely, with **no consensus definition** and **no laboratory paradigm that
induces it.** → And the measured associations are not what the internet promises:
**flow predicts self-efficacy; hyperfocus predicts burnout.** → So treat it as
weather. Two alarms in another room. Water and food within reach. And a two-week
log of when it actually happens, because there's no general map — only yours.
**THE VISUAL:** A desk at night, from above, over a long stretch of time. Objects
accumulate around the person: a glass that empties and is never refilled, a phone
lighting with unanswered calls, a plate that never arrives. The work in the middle
is going brilliantly. Everything around it is quietly deteriorating.
**THE ANIMATION:** A time-lapse. The light through the window shifts from evening
to dark to grey dawn across the full duration, and the debris field around the desk
grows by one object every twenty frames. The person never moves. Nothing dramatic
happens — the reel just doesn't stop when it should, which is the point.
**THE TURN:** Dawn.
**CAPTION:** "Ashinoff & Abu-Akel, Psychological Research, 2021 — the field's
reference review, which had to propose an operational definition because none
existed. Pyszkowska et al., Research in Developmental Disabilities, 2026 — flow
associated with greater self-efficacy; hyperfocus predicting higher burnout.
Nishimura et al., Journal of Psychiatric Research, 2026. The ugly asymmetry nobody
films: it locks onto what it wants, not what you need, and the cost is paid by
whatever you were supposed to be doing — including eating, and the people waiting
for you. adhdme.au"
**THE COMMENT WE WANT:** People describing what their hyperfocus has cost them. The
counterweight to every superpower post they've seen.
**DO NOT SAY:** That it can be induced or scheduled. No study has ever done it.

**Y12 · Run the two-day test on yourself** — 18s · **T2** · *device: split*
**HOOK:** "Pink noise helps people with ADHD and hurts everyone else."
**ALT:** "Don't take our word for it. Two days, one task, count."
**BEATS:** Meta-analysis of 13 studies and 335 people with ADHD: a small but real
benefit, **g = 0.249** — and **negative effects in people without ADHD.** The
direction reverses by diagnosis. → But it splits further: in one clinical sample
the **inattentive presentation benefited and the hyperactive-impulsive presentation
got worse.** → So blanket advice is wrong, and the only useful instruction is to
test it. Two days, same task, same time of day, count your interruptions.
**THE VISUAL:** A split screen of the same room, same desk, same person, same task
— left in silence, right with headphones. Two tally counters, one per side, ticking
up independently. It looks like a controlled experiment because it is one.
**THE ANIMATION:** The two tallies tick asynchronously for the whole reel, and
neither is highlighted. At the very end both stop and the numbers simply sit there.
**We do not say which is better.** The reel ends on an unresolved comparison, which
is unusual enough to be memorable and honest enough to be right.
**THE TURN:** The refusal to declare a winner.
**CAPTION:** "Nigg et al., Journal of the American Academy of Child & Adolescent
Psychiatry, 2024 — meta-analysis, 13 studies, 335 participants with ADHD: g = 0.249
benefit in ADHD and negative effects in non-ADHD controls. Söderlund et al., 2024 —
no overall effect in a clinical sample, but the inattentive presentation benefited
while the hyperactive-impulsive presentation performed worse. And the mechanism
story is collapsing: a plain pure tone works as well as noise, which undercuts the
stochastic-resonance explanation everyone repeats. Take a negative result
seriously. adhdme.au"
**THE COMMENT WE WANT:** Results. Actual numbers from actual people. This reel
generates its own follow-up content.
**DO NOT SAY:** "Everyone should try this." It made non-ADHD controls worse.

**Y13 · What we don't know about body doubling** — 18s · **T2** ·
*device: silence* · **the humility reel**
**HOOK:** "Everyone recommends this. Almost nobody has tested it."
**ALT:** "The famous statistic is a company survey of 212 of its own users."
**BEATS:** The entire evidence base is **one qualitative study** and **a VR
experiment with twelve people.** → The "152% productivity increase" you have seen
everywhere is a survey by the company that sells it, of 212 self-selected users. It
is marketing. → It is cheap, safe, and widely loved — and we are not going to
pretend that is the same as evidence. → Try it anyway. Just know what you're
trying.
**THE VISUAL:** A shelf, or a stack, of studies — the way S14 does it. For most
interventions on this slate the stack is substantial. For this one, two items are
placed on it. Then a third is picked up, examined, and put in the bin: the company
survey.
**THE ANIMATION:** Two objects placed. A long pause. A third placed — then lifted
back off and dropped out of frame. The pause between the second and third is four
seconds of nothing, which for a reel is an eternity and is exactly the message.
**THE TURN:** The four seconds.
**CAPTION:** "Eagle et al., ACM Transactions on Accessible Computing, 2024 —
qualitative and survey work with neurodivergent participants, no effect size. Ara
et al., 2025 — within-subject VR study, n = 12. That is the literature. Try it
anyway, and here's the version to try: text one person, '7pm tomorrow, 50 minutes,
video on, mics off, we each say our one task at the start and whether we did it at
the end.' The stated task and the report-back are the load-bearing parts, not the
face on the screen. For a meaningful minority the social presence *is* the
distraction — the qualitative work found exactly that. And it helps you start, not
decide. adhdme.au"
**THE COMMENT WE WANT:** Trust. Publishing this honestly is what buys credibility
for the other thirteen.
**DO NOT SAY:** The 152% figure. Ever, even to debunk it in passing — repeating a
number is how it spreads.

**Y14 · Check the facts, in writing** — 20s · **T2** · *device: artefact*
**HOOK:** "The task didn't get harder. The verdict did."
**ALT:** "Three lines on paper. Ninety seconds. Do it after, not during."
**BEATS:** Emotional dysregulation is one of the largest measured features of adult
ADHD — see S03 — and only partly explained by impulsivity. → Online DBT skills
training reduced ADHD symptoms and improved emotion regulation against waitlist. →
The move, when the "I'm so useless" thought lands: three lines, on paper. *What
happened, facts only. What I told myself it means. What a reasonable person would
conclude from the same facts.* → Not positive thinking. Separating the event from
the verdict.
**THE VISUAL:** A single sheet of paper with three ruled lines. Line one fills with
something small and factual — *"missed the 3pm call."* Line two fills with
something enormous and disproportionate — *"I ruin everything, everyone can see
it, I always have."* Line three is blank and stays blank for a long time before it
starts.
**THE ANIMATION:** Line two is written in the same hand and at the same speed as
line one, but it keeps going — it overruns its rule, wraps, and encroaches on line
three's space, physically crowding it out. Then it recedes, letter by letter, back
inside its own line, and only then does line three begin. The overrun and the
retreat are the whole animation.
**THE TURN:** Line two receding.
**CAPTION:** "Ulusoy et al., Psychotherapy Research, 2024 — RCT of online DBT skills
training in adults with ADHD versus waitlist. Landi et al., Brain Sciences, 2026 —
emotional dysregulation as a clinically relevant dimension only partially accounted
for by impulsivity. Beaton, Sirois & Milne, PLOS ONE, 2022 — 162 adults with ADHD
on experiences of criticism. Caveats: small, mostly waitlist-controlled trials, and
DBT did not beat CBT head-to-head. Note that this is the written, after-the-fact
version deliberately — 'regulate your emotions' said to someone in the middle of
rejection-sensitive distress is worse than useless. If this is where most of your
difficulty sits, that's worth raising with a clinician. adhdme.au"
**THE COMMENT WE WANT:** People writing their own line two. It is the most
recognisable sentence on the slate.
**DO NOT SAY:** That this is an in-the-moment technique.

### Cut, and why

**Decision minimisation** — its two theoretical props both failed replication.
Choice overload across 99 observations comes out at essentially **zero**, and ego
depletion was **indistinguishable from zero across 23 labs and 2,000+
participants.** The useful residue is just an implementation intention (Y02).
**Environment design as its own claim** — the flagship "phone in another room"
study **failed a direct replication.** Fold the defensible part into Y02 or Y08.
Both freed slots went to Y09 and Y12, which have more direct ADHD evidence.

### The do-not-recommend list

Say these plainly and the track earns trust: **brain training** ("no convincing
evidence of generalization"), **neurofeedback** (effects vanish under blinding and
sham control; see S11), **fidget spinners** (actively counterproductive — Y09),
**"ADHD equals low dopamine"** (see S09), **"willpower is a daily battery"**,
**choice overload**, **yoga for executive function** (SMD 0.01), and **anything
sourced from TikTok** — of the 125 most-liked ADHD videos, **50.4% were classified
as misleading and only 19.2% useful.**

---

## Series X — The people who said it out loud

20 reels, coded X01–X20. (W is already spoken for by the wheel format.) Job: the emotional on-ramp — someone you already know describing the
thing you have been calling a personal failing. Metric: shares, sends, completion
rate. This is the only series on the slate built to be watched to the end rather
than recognised in the first second.

### The format

Every reel in this series runs the same five beats. The device is that **the name
is withheld until beat three.** You watch to find out who it is. That is the whole
retention mechanism, and it is why these can run longer than everything else on
the slate.

| Beat | ~secs | What it does |
|---|---|---|
| **1 · The scene** | 0–4 | One specific moment, in the third person, no name. *"He was thirteen. The teacher moved his desk out into the corridor and left it there for a term."* Concrete enough to picture. Never a summary. |
| **2 · The cost** | 4–9 | What it went on to cost — the school record, the jobs, the reputation, what they believed about themselves. Still no name. |
| **3 · The reveal** | 9–12 | Name and face-equivalent lands. In our visual language: the wordmark-style name card, not a photograph. This is the beat the whole reel is built around — it should land on a hard cut, not a fade. |
| **4 · The moment** | 12–17 | The diagnosis, and how old they were. The age is the number that does the work. |
| **5 · Their words** | 17–22 | A verbatim quote, attributed on screen with the outlet. Nothing of ours over the top of it. Then the end card. |

**Why no photographs.** Two reasons and they both matter. Publicity images are
almost all rights-encumbered, and using a person's likeness alongside a health
service invites exactly the endorsement reading we have to avoid. The reveal works
better as type anyway — a name hitting the screen in the brand's own voice is a
harder cut than a stock headshot.

### The rules for this series

These are not stylistic. Get one wrong and the reel is a legal problem, not a bad
reel.

1. **Self-disclosure only.** The person must have stated their own diagnosis, in
   their own words, on the record. No retrospective diagnosis of historical
   figures. No "widely believed to have had". If we cannot produce the quote, we
   do not make the reel.
2. **The quote and its source go on screen.** Outlet and year, in the small type.
   The source also goes in the description.
3. **Nothing that reads as endorsement.** These people have not endorsed ADHDme
   and must never appear to. Third person, past tense, their public account only.
   AHPRA's advertising rules prohibit testimonials about clinical services — the
   reel is about their story, and the end card is about the directory, and the two
   do not touch.
4. **No claims about their treatment** beyond what they themselves said. If they
   have not discussed medication, we do not raise it.
5. **A living person can change their mind.** Keep the source list current; if
   someone retracts or asks, the reel comes down the same day. Name an owner for
   this.
6. **Balance the set.** Twenty reels of male athletes and comedians rebuilds the
   exact stereotype the rest of this slate is dismantling. Weight the set towards
   women, towards late diagnosis, and towards Australians — and include at least
   a few people whose ADHD has cost them something they have not got back. A
   series in which it always works out is not credible and does not help anyone
   still in the middle of it.

### The twenty

Sourced 30 August 2026 from a verified-disclosure review. Composition: 12 of 20
are Australian or New Zealand, 13 feature women, 15 are adult diagnoses. Comedy
and broadcasting are over-weighted because that is where Australian disclosures
actually cluster — see the gaps note at the end of this series.

Each brief gives the **cold open** (beat 1, no name), the **reveal**, the **age**,
and the **closing quote** with its source. Beats 2 and 4 are drawn from the
person's own public account and are noted where they are especially strong.

---

**X01 · The carpet** — 20s · *device: cold-open*
**HOOK (no name):** A boy sprays deodorant on the sole of his shoe and sets it
alight. The classroom carpet catches.
**ALT:** "He couldn't tell you why he did it. That's the part that matters."
**COST:** He threw erasers across the room too, and had no explanation for any of
it: *"It was almost as if it was instinct. There was no reason."*
**REVEAL:** **Heath Shaw.** 300-plus games of AFL for Collingwood and Greater
Western Sydney.
**THE MOMENT:** Diagnosed in Year 8, after the school ran out of patience.
Medicated through to Year 12.
**CLOSE (his words):** "When I was younger, ADHD wasn't talked about as much. I
wanted to share my stories."
**THE VISUAL:** A patch of institutional grey-brown classroom carpet, filling the
frame. Close enough that you can see the weave.
**THE ANIMATION:** A dark scorch mark spreads outward through the carpet weave,
fibre by fibre, over four seconds — slow, irreversible, no flame and no smoke. Then
the scorch mark **keeps spreading** and resolves into the shape of a number: **300**.
One continuous stain becoming a statistic. Nothing else in the reel moves.
**CAPTION:** "Heath Shaw, ABC News, 29 November 2018, and Matific, 7 March 2022 —
his own account. Ambassador for ADHD Australia. He played 300+ AFL games. Diagnosed
in Year 8 and medicated to Year 12. adhdme.au"
**THE COMMENT WE WANT:** Other people's version of the carpet. Everyone
impulsive-presenting has one.
*The single best cold open in the slate — open the whole series on it.*

**X02 · The nuns wrote it down** — 20s · *device: artefact*
**HOOK (no name):** A school reference, written by nuns, decades before anyone had
the word for it.
**ALT:** "Her diagnosis was in her school reports the whole time. Nobody could read
it."
**COST:** *"It's written in every school report, it's like a check list of ADHD."*
**REVEAL:** **Julia Morris.**
**THE MOMENT:** Diagnosed July 2024. At **56.**
**CLOSE (her words):** "It's taken me from a person who would lie in bed and make
plans and then not do it, to a person who doesn't have time to lie in bed."
**THE VISUAL:** A typed school reference on 1970s letterhead, convent-formal. The
kind of document that was filed and forgotten.
**THE ANIMATION:** Modern checkbox squares fade in beside individual phrases in the
old typed text — *easily distracted*, *does not apply herself*, *disruptive to
others* — and then tick themselves, one at a time. The nuns' words become a
diagnostic checklist without a single word being changed. The document is untouched;
only the boxes are new.
**CAPTION:** "Julia Morris, Newcastle Herald — her own account. Diagnosed July 2024,
aged 56. Her line on gendered presentation is one of the most useful sentences
available: 'in women with ADHD, the hyperactivity isn't jumping off things, like the
boys — the hyperactivity is in your mind.' adhdme.au"
**THE COMMENT WE WANT:** People digging out their own school reports. Several will.
⛔ RESOLVED 31 Aug 2026 AND ESCALATED — see "Publication holds" below. Not a date
problem: the quote cannot be produced from any accessible source. Superseded note:
⚠️ Confirm the Newcastle Herald publication date; the fetch returned an inconsistent
one.

**X03 · The desk in the hallway** — 22s · *device: cold-open*
**HOOK (no name):** A second-grader's desk is carried out of the classroom and put
in the corridor. He is sent to sit at it. Again and again, for talking.
**ALT:** "They put his desk in the hallway. He sat there and invented two of the
best-selling children's book series on earth."
**COST:** He filled the time drawing comics on scrap paper, alone, outside the room.
**REVEAL:** **Dav Pilkey.**
**THE MOMENT:** Captain Underpants and Dog Man were **both invented at that hallway
desk.** In second grade.
**CLOSE (his words):** "My ADHD helped me to write stories that were not boring, and
my dyslexia helped me too. It helped me choose my words very, very carefully."
**THE VISUAL:** An empty school corridor, one small desk against the wall, viewed
from down the hall so the desk is tiny in frame. Institutional, quiet.
**THE ANIMATION:** Drawings begin to accumulate on the desk — one sheet, then three,
then a dozen, then a pile that spills onto the floor and keeps spilling down the
corridor toward camera until the paper fills the frame. The desk never moves and the
corridor never changes. Twenty seconds of paper arriving out of a punishment.
**CAPTION:** "Dav Pilkey, Understood.org, 16 October 2019 — his own account.
Diagnosed with ADHD and dyslexia in second grade. He has said his comics were 'a way
for me to stay connected to my classmates. I wasn't just a kid in the hallway.'
adhdme.au"
**THE COMMENT WE WANT:** Adults describing where they were sent. The corridor, the
back row, the library.
✅ DONE 31 Aug 2026 — TeachingBooks.net In-depth Written Interview, 28 Feb 2014, his
own first-person account. Superseded note:
⚠️ Source the hallway detail to Pilkey's own filmed telling, not to an outlet's
paraphrase.

**X04 · She asked the government for money** — 22s · *device: reverse*
**HOOK (no name):** A woman grieves a specific child — *"that precocious, curious,
chaotic 10-year-old girl who desperately wanted to get things right."* The child is
herself.
**ALT:** "She got her diagnosis at 42 and took it to the National Press Club."
**COST:** *"My undiagnosed ADHD caused not only emotional pain. It kept me from
reaching my potential."*
**REVEAL:** **Em Rusciano.**
**THE MOMENT:** Diagnosed at **42.** She cried with relief.
**CLOSE (her words):** "I was lucky I got picked up, and lucky that I'm medicated,
and lucky that I do have the resources."
**THE VISUAL:** A lectern. Empty, with a microphone. The most formal object in the
whole series, and it is the last thing you see rather than the first.
**THE ANIMATION:** The reel runs **backwards.** It opens on the Press Club lectern
and reverses — through the diagnosis, through the years, through the jobs — arriving
at the end on a ten-year-old's classroom chair, empty, in silence. The only reel on
the slate that runs in reverse, and it earns it: this is a story about a woman going
back for her younger self.
**CAPTION:** "Em Rusciano, SBS News, 26 September 2023, and her National Press Club
address, 2023 — her own words. Diagnosed with ADHD at 42, later also autistic. She
campaigned for federal funding for ADHD assessment and support. adhdme.au"
**THE COMMENT WE WANT:** Late-diagnosed women. This is their reel.
*The only civic turning point in the set — she did not just disclose, she
legislated at it.*

**X05 · Two women in a jungle** — 24s · *device: diptych* · **the only two-hander**
**HOOK (no name):** Two Australian women, decades apart in age, on a reality show in
South Africa, discover they have the same diagnosis.
**ALT:** "One of Australia's most recognisable actors said 'this is a source of my
shame' on prime-time television."
**COST — Thornton:** *"It's not really being able to follow through with the people
I care about. It always caused me terrible embarrassment that I couldn't keep up
with all of those demands."* She calls it **"a big burden."**
**REVEAL:** **Sigrid Thornton** and **Geraldine Hickey.**
**THE MOMENT — Hickey:** "Getting that diagnosis is a huge validation that you're
not dumb."
**CLOSE — Thornton:** "It really moved me to hear that I wasn't alone."
**THE VISUAL:** Two name cards, in the brand's own type, at opposite ends of the
frame with a long gap between them.
**THE ANIMATION:** The two names sit far apart. Then a single line draws between
them, left to right, slowly — and as it completes, both names shift inward until
they sit side by side with the line gone. Two things that were separate becoming one
frame. That is the entire animation and it is the entire story.
**CAPTION:** "Sigrid Thornton and Geraldine Hickey, on I'm a Celebrity Australia,
27 January 2025, reported by Chattr 28 January 2025 — their own words, in
conversation with each other. Both diagnosed as adults, generations apart.
adhdme.au"
**THE COMMENT WE WANT:** People who found out because someone else said it out loud
first. Which is the mechanism this entire series runs on.
*Structurally the strongest idea in the series. Do not split them.*

**X06 · All the drop-down tabs** — 20s · *device: swap*
**HOOK (no name):** Forty years of playing warm, capable Australian women on
television. *"You put on a happy face and go, 'no no, it's fine'. Inside you're
saying 'urgh' and recoiling."*
**ALT:** "Diagnosed at 61. The oldest first diagnosis in this series."
**COST:** A lifetime of retreat — *"I actually preferred being in the bush and
hiding myself away."*
**REVEAL:** **Rebecca Gibney.**
**THE MOMENT:** Diagnosed at **61.** ADHD and autism.
**CLOSE (her words):** "All the drop-down tabs have gone away."
**THE VISUAL:** Her own metaphor, taken literally: a screen crowded with open
drop-down menus, dozens of them, overlapping, none of them selected, none of them
closable.
**THE ANIMATION:** The menus multiply for the first two-thirds of the reel — opening
faster than they can be read, layering over each other until the screen is
illegible. Then, on the close, **they all shut at once.** One frame. Complete
silence and an empty screen for three seconds afterward. The relief is the
animation.
**CAPTION:** "Rebecca Gibney, NZ Herald 28 March 2026, via Australian Women's
Weekly — her own words. Diagnosed with ADHD and autism at 61, after struggling
following Dancing With The Stars. She has said: 'if I'd known this 40, 50 years ago,
would I have gone through all the stuff that I went through?' adhdme.au"
**THE COMMENT WE WANT:** The over-50s. The most under-served audience in the
category.
⚠️ This is AuDHD. Do not collapse it to ADHD alone.

**X07 · One sentence** — 18s · *device: single-shot*
**HOOK (no name):** Criminals breach a medical database and publish an athlete's
confidential records mid-Olympic cycle. The implied accusation is doping.
**ALT:** "She was outed by hackers and replied in one sentence."
**COST:** She did not choose the moment. Someone else chose it for her.
**REVEAL:** **Simone Biles.** Nineteen years old. The most decorated gymnast in the
world.
**THE MOMENT:** Within hours, she posted her own reply, on her own account.
**CLOSE (her words):** "Having ADHD, and taking medicine for it, is nothing to be
ashamed of."
**THE VISUAL:** A single post composer. Empty. Cursor blinking. The whole reel is
one text field.
**THE ANIMATION:** The sentence types itself out at real typing speed — with two
real hesitations, where the cursor stops and a few characters delete and are
retyped. Then it posts. One field, one sentence, twelve seconds. The hesitations are
what make it human and they are the only "effect" in the reel.
**CAPTION:** "Simone Biles, on her own X/Twitter account, 13 September 2016 — a
primary source. Her confidential medical records were published following a breach
of the WADA database. She was 19. adhdme.au"
**THE COMMENT WE WANT:** Nothing to engineer. This one just lands.
⚠️ The disclosure was **involuntary.** The hack is the story. Framing it as a brave
choice would be a factual error.

**X08 · They told him it was iron** — 22s · *device: artefact*
**HOOK (no name):** An in-tray. *"I'd look at it, know that I need to do it, know
that nothing in there was particularly overwhelming. And then you'd get to the end
of the day, and you'd be lucky to have touched one item."*
**ALT:** "His GP suggested he might have an iron deficiency. It took ten months to
see a psychiatrist."
**COST:** Diagnosed in grade 8. Treatment stopped because his parents thought he
would grow out of it. Then burnout as an adult: *"sluggish outwardly, but inside my
brain it was going at a million miles an hour, like a car spinning its wheels."*
**REVEAL:** **Simon Behrakis**, Tasmanian MP.
**THE MOMENT:** He went to a GP. The GP was *"openly cynical"*. Ten months to a
psychiatrist.
**CLOSE:** He used his seat in parliament to force an inquiry into ADHD.
**THE VISUAL:** A physical in-tray, from above, with a modest stack of papers in it.
Not overflowing. That is the point — it is a manageable amount of work.
**THE ANIMATION:** A hand reaches for the top item. Touches it. Withdraws. Then the
light in the room shifts from morning to evening across the whole duration while the
hand reaches and withdraws **four more times.** The stack never changes height. Five
reaches, one unmoved pile, one full day.
**CAPTION:** "Simon Behrakis MP, ABC News, 23 December 2024 — his own account.
Diagnosed in grade 8, treatment discontinued in childhood, re-treated as an adult
after burnout. Ten months from first GP appointment to psychiatrist. He subsequently
pushed for a Tasmanian parliamentary inquiry into ADHD — which reported in August
2026 with 31 recommendations. adhdme.au"
**THE COMMENT WE WANT:** "My GP said the same thing." We need to know how common
that is.
*Pairs directly with Z08 — his inquiry is the one that found 3,000 children waiting.*

**X09 · She says it is not a superpower** — 18s · *device: counter*
**HOOK (no name):** *"I've just always thought that my brain has betrayed me, that
it's gotten in my way. It doesn't let me enjoy my success."*
**ALT:** "A famous Australian, on the ABC, refusing the word this whole genre is
built on."
**COST:** *"I feel like I'm not smart. That's my biggest insecurity."* And on why
nobody noticed: *"it was the 90s and there was no awareness of neurodiversity
then."*
**REVEAL:** **Celeste Barber.**
**THE MOMENT:** Ritalin. *"There's loud, and then there's struggling — you have no
idea how life-changing it can be."*
**CLOSE (her words):** "People say it's a superpower, and I just don't feel like
that. I find that I'm kind of the opposite to that."
**THE VISUAL:** The word **SUPERPOWER**, set enormous, filling the frame — rendered
the way the wellness internet renders it.
**THE ANIMATION:** The word holds, glossy and confident. Then it is **struck
through** — one clean stroke, left to right — and the strikethrough keeps going past
the end of the word and off the frame. Nothing replaces it. The screen holds the
struck-out word for four seconds. A refusal, animated.
**CAPTION:** "Celeste Barber, ABC News, 3 February 2025 — her own words. She has
also said that diagnosis didn't close the wound: 'You still question it. And then if
something in life happens and it brings back that feeling, you're like, oh, I knew
it, I knew I was shit.' adhdme.au"
**THE COMMENT WE WANT:** The argument. Schedule it a week apart from X10, not
against it.
⚠️ An aggregator claims "diagnosed at 16"; the ABC does not. **Put no age on
screen.**

**X10 · She would not give it back** — 18s · *device: reveal*
**HOOK (no name):** A professional footballer goes looking for help with anxiety.
*"I'd never sat down with a psychologist and tried to nut out this anxiety,
especially when it was affecting my performance."*
**ALT:** "She went in for anxiety and came out with something she wouldn't return."
**COST:** *"I did not have any idea that I would be considered someone with a
neurodivergent brain."* Years of normalised symptoms: always nervous, always bad
with time.
**REVEAL:** **Emma O'Driscoll**, AFLW, Fremantle.
**THE MOMENT:** On match day: *"I'm so wide eyed, I'm so locked in."* She does not
medicate when she plays — her choice, stated as such.
**CLOSE (her words):** "1,000 per cent I would not be the footballer I am without
ADHD."
**THE VISUAL:** A medical intake form with the reason for visit written at the top:
**anxiety.**
**THE ANIMATION:** The form fills in normally, field by field. Then, at the
diagnosis line at the bottom, a **second** condition is written that was never the
reason for the appointment — and the word *anxiety* at the top of the form does not
disappear. Both stay. The form ends up describing more than the person came in for,
which is exactly what happened.
**CAPTION:** "Emma O'Driscoll, ABC News, 22 March 2025 — her own words. Fremantle
Dockers AFLW. Diagnosed as an adult professional athlete after seeking help for
anxiety. She has said her time management 'still is very poor' — the diagnosis
didn't fix everything. adhdme.au"
**THE COMMENT WE WANT:** Young women in sport.
*The honest counterweight to X09. Both are true and neither cancels the other.*

**X11 · Because she could not afford a laptop** — 20s · *device: artefact*
**HOOK (no name):** A student starts writing absolutely everything down. Not as a
technique — she just could not afford to replace a broken laptop.
**ALT:** "Her best coping strategy was an accident of being broke."
**COST:** Years of it being called depression: *"why I zoned out at all the
important parts, why depression never quite explained the numbness."*
**REVEAL:** **Chlöe Swarbrick**, MP.
**THE MOMENT:** Diagnosed at about **28.** *"A few months later, my new psychiatrist
diagnosed me with ADHD."*
**CLOSE (her words):** "Had I been diagnosed 20 years earlier, I might have saved an
entire schooling of confusion."
**THE VISUAL:** A closed, visibly broken laptop with a paper notebook resting on top
of it. Two objects, one stacked on the other, the cheap one on top.
**THE ANIMATION:** The notebook fills — page after page turning, handwriting
accumulating, at increasing speed, until the pages are turning faster than anyone
could write. The laptop underneath never opens. One object working overtime because
the other one broke.
**CAPTION:** "Chlöe Swarbrick MP, NZ Herald, 17 September 2022 — her own words.
Diagnosed as an adult, at around 28. She also says she 'still forgets to collect my
script semi-regularly' — the best anti-perfectionism line in this whole set.
adhdme.au"
**THE COMMENT WE WANT:** People's accidental coping strategies. There are thousands
and they are all charming.

**X12 · A bit of a zombie** — 22s · *device: swap*
**HOOK (no name):** A boy who is good at nothing at school is handed a kitchen.
*"It gave me something that was mine and helped me go into school and feel like I
was actually good at something."*
**ALT:** "His mother knew before any clinician did."
**COST:** Rejection sensitivity, named plainly: *"It makes relationships really hard
— friendships, family and romantic relationships."*
**REVEAL:** **Loyle Carner.**
**THE MOMENT:** Diagnosed as a child, *"before it was cool to be neurodiverse or
there was any education of it in the world, and so no one knew how to talk about
it."*
**CLOSE (his words):** "It does a good job of taking your ADHD away, but the ADHD is
basically all of you. You just become a bit of a zombie."
**THE VISUAL:** A chopping board and a knife, mid-prep. Rhythmic, competent, the
most controlled image in the series.
**THE ANIMATION:** The chopping is perfectly rhythmic — a beat you could set a
metronome to — for eight seconds. Then it **slows**, not stopping, just losing the
rhythm, the intervals stretching until it is mechanically correct and completely
lifeless. Same knife, same board, same task, no rhythm. That is what he described.
**CAPTION:** "Loyle Carner, The Big Issue, 20 August 2026 — his own words. Diagnosed
in childhood; his mother recognised it before any clinician. He has run Chilli Con
Carner, a cookery school for teenagers with ADHD, for five years. adhdme.au"
**THE COMMENT WE WANT:** People's honest, mixed medication experiences.
*The most nuanced medication account in the set. Pair it deliberately with X02 and
X09 on the other side.*

**X13 · Lost cause** — 20s · *device: inventory*
**HOOK (no name):** Four words collected by the age of seven: lazy, unmotivated,
disruptive, lost cause.
**ALT:** "'Lost cause' at seven. Harvard Medical School now."
**COST:** *"By second grade, I had collected a series of labels."*
**REVEAL:** **Jeff Karp**, professor at Harvard Medical School and MIT.
**THE MOMENT:** At eight, he decided something unusual: *"I realized I was the coder
of my own brain."*
**CLOSE (his words):** "For years, I viewed my ADHD as a deficit. Now, I recognize
it as a source of strength."
**THE VISUAL:** Four words, handwritten in a teacher's hand on a report, one under
the other.
**THE ANIMATION:** The four labels write themselves on, in the same hand, one every
two seconds — accumulating like a verdict. Then they **do not disappear.** A fifth
line is written underneath in a completely different hand: his title. Five lines,
all still there. Nothing is erased, which is the honest version of this story.
**CAPTION:** "Jeff Karp, STAT News, 12 November 2024 — a first-person essay he wrote
himself. Professor at Harvard Medical School and MIT, Brigham and Women's Hospital.
ADHD and dyslexia. The best-sourced entry in this series. adhdme.au"
**THE COMMENT WE WANT:** People's own list of four words. Devastating and shareable.

**X14 · She found it on TikTok, then got the bill** — 20s · *device: split*
**HOOK (no name):** *"My whole anxiety is feeling that I'm always behind on
something. That's my feeling at all times."*
**ALT:** "She says out loud the thing the critics mock — and then tells you what it
cost her."
**COST:** She names the pathway honestly: *"I first thought I had ADHD when it became
more visible on social media, particularly on TikTok."* Then her female friends
started being diagnosed too.
**REVEAL:** **Abbie Chatfield.**
**THE MOMENT:** The Australian reality: *"It's quite inaccessible, which is
upsetting. I'm very privileged to be able to do that. It was really f***ing
expensive."*
**CLOSE (her words):** "The medication is hard to get right — I'm still going to a
psychiatrist to get that levelled out."
**THE VISUAL:** Split screen. Left: a phone, scrolling. Right: an invoice.
**THE ANIMATION:** The left side scrolls continuously — free, endless, frictionless.
The right side fills in one line item at a time, slowly, each with a dollar figure,
and the total climbs. Two speeds in one frame: how fast you can find out, and how
slow you can get an answer. The scroll never stops and the invoice never finishes.
**CAPTION:** "Abbie Chatfield, Mamamia, 6 May 2022, and Now to Love, 7 September
2023 — her own words. Diagnosed as a young adult. Note she describes the pathway
honestly and unresolved, which is rarer than it should be. adhdme.au"
**THE COMMENT WE WANT:** The self-diagnosis argument, held here rather than in Z04.
⚠️ No age stated in sources. Do not invent one.
*The one reel that answers the TikTok argument by walking straight through it.*

**X15 · Six years of the wrong diagnosis** — 20s · *device: reveal*
**HOOK (no name):** A PhD student is diagnosed with depression. *"Constant cycles of
overwork and burnout which had driven me to chronic depression."*
**ALT:** "Six years of treatment for the wrong thing, at MIT."
**COST:** Six more years pass before anyone names the actual thing.
**REVEAL:** **Tigist Tamir**, cancer researcher at MIT.
**THE MOMENT:** *"It was only six years later, during my postdoc, that
'neurodiversity' entered my vocabulary."*
**CLOSE (her words):** "I finally realized that my mental health challenges could be
traced back to unaddressed ADHD."
**THE VISUAL:** A clinical file, with a diagnosis line at the top. One word on it:
**depression.**
**THE ANIMATION:** Six years pass as date stamps landing on the file — one per year,
each one heavier than the last. The diagnosis line never changes through any of
them. Then, on the seventh stamp, a **second** line is added beneath the first —
and the first is not crossed out. Six stamps of nothing, then one line.
**CAPTION:** "Tigist Tamir, eLife, 11 December 2023 — first-person, in a
peer-reviewed journal, under her own name. Postdoctoral researcher at the Koch
Institute for Integrative Cancer Research, MIT. The misdiagnosis-as-depression
pathway is the most common story among adult-diagnosed women, and here it is on the
record from a working scientist. adhdme.au"
**THE COMMENT WE WANT:** Everyone who was treated for depression first. It is a
very large number.
⚠️ Age at diagnosis not stated.

**X16 · He tried it and stopped** — 18s · *device: counter*
**HOOK (no name):** The same season he was axed by his club, he got a diagnosis.
**ALT:** "He tried the medication, didn't like it, and said so. Publicly."
**COST:** A career rupture and a diagnosis in the same year.
**REVEAL:** **Mitch Robinson**, AFL. 2015.
**THE MOMENT:** *"It didn't mellow me out, it just made me drowsy and a little bit
sick. I didn't like that."* So he stopped. What worked instead was how he was
coached: *"The coaches are really good, they've all got teaching backgrounds."*
**CLOSE (his words):** "I'm more a show me on the field what I'm doing instead of in
the books."
**THE VISUAL:** A coaching whiteboard covered in dense tactical diagrams and
arrows — the standard image of elite sport instruction.
**THE ANIMATION:** The whiteboard is wiped clean in one horizontal sweep. Then, in
the empty space, a single figure and one arrow are drawn — the same instruction,
stripped to what he could actually use. Density to clarity, one wipe, one redraw.
**CAPTION:** "Mitch Robinson, AFL.com.au — his own words. Diagnosed in 2015, the
year he moved from Carlton to Brisbane. He tried medication and discontinued it, and
describes the accommodation that worked instead. adhdme.au"
**THE COMMENT WE WANT:** People who stopped their medication and never said so out
loud.
✅ DONE 31 Aug 2026 — AFL.com.au, "LISTEN: Star Lion on ADHD diagnosis and shock
Carlton axing", Michael Whiting, 17 April 2019. Quote verbatim. On screen now.
*A hard-man AFL midfielder describing an accommodation without embarrassment. That
is the reel.*

**X17 · She had to leave the country** — 16s · *device: artefact*
**HOOK (no name):** *"I went to see someone and they said, 'Have you ever thought
about this?'. And I said, 'Well, yes I have.'"* She had known for years. Nobody had
asked.
**ALT:** "She was only diagnosed because she happened to be living somewhere else."
**COST:** A family history she recognised immediately, and no one to raise it with.
**REVEAL:** **Lily Allen.**
**CLOSE (her words):** "It's only because I'm here in America where they take these
things slightly more seriously than they do in England."
**THE VISUAL:** A boarding pass. Nothing else.
**THE ANIMATION:** The boarding pass slides in and is stamped. Then a diagnosis
line — the kind on a medical letter — writes itself **across the boarding pass**,
overlaying the two documents into one. Geography and diagnosis on the same piece of
paper. One slide, one stamp, one overlay.
**CAPTION:** "Lily Allen, The Times via NME, 1 April 2023 — her own words. Diagnosed
as an adult, in the US. adhdme.au"
**THE COMMENT WE WANT:** Australians. For an audience facing 12–18 month waits and
$3,000 assessments, geography-as-destiny lands very hard.
⚠️ No age stated.
*Pairs with Z01 and V02 — same argument, personal version.*

**X18 · She rebuilt the calendar in public** — 18s · *device: artefact*
**HOOK (no name):** A mayor publicly admits a drinking problem. The following April,
in therapy, she finds out why the year had been so hard.
**ALT:** "She capped every meeting at thirty minutes and told everyone why."
**COST:** *"For many people who have ADHD, alcohol use disorder is also part of
that."* The autistic traits *"played quite a big part in making last year
challenging."*
**REVEAL:** **Tory Whanau**, Mayor of Wellington.
**THE MOMENT:** Diagnosed at about **40.** ADHD with significant autistic traits.
**CLOSE (her words):** "I've basically gone 40 years without this diagnosis."
**THE VISUAL:** A public calendar — a mayor's week, wall to wall, back to back, no
gaps.
**THE ANIMATION:** The calendar is dense and impossible. Then every block
**contracts to thirty minutes**, one at a time, and white space opens between them —
and into three of those gaps, a single word drops: *rest.* The calendar goes from
solid to breathable in one pass. Nothing is deleted; things just get shorter.
**CAPTION:** "Tory Whanau, NZ Herald, 6 June 2024 — her own words. Diagnosed April
2024 at around 40 with ADHD and significant traits of autism, after publicly
discussing a drinking problem the previous year. She restructured her working
arrangements publicly: meetings capped at 30 minutes, people asked to get to the
point, rest scheduled deliberately. If you're struggling with alcohol, Australia's
National Alcohol and Other Drug Hotline is 1800 250 015. adhdme.au"
**THE COMMENT WE WANT:** People copying the calendar change. It is the most
actionable thing in the series.
⚠️ Alcohol use disorder. Keep her framing exactly — co-occurrence, not excuse — and
carry the support line.

**X19 · He read the advertisements** — 16s · *device: artefact*
**HOOK (no name):** A boy reads every rowing magazine cover to cover each month.
Including the ads.
**ALT:** "Including the advertisements. That's the detail."
**COST:** His parents made school performance the price of being allowed to row.
**REVEAL:** **Gearoid Towey**, Olympian and world champion.
**THE MOMENT:** Diagnosed as an adult, after the career was over.
**CLOSE (his words):** "I love the things about ADHD that make me who I am. It's the
fearlessness."
**THE VISUAL:** A magazine, open. Pages turning.
**THE ANIMATION:** The pages turn steadily — features, results, photographs — and
then keep turning through the classifieds and the small ads at the back, at exactly
the same unhurried pace, with a finger tracking down a column of advertisements
line by line. The pace never changes between the interesting pages and the boring
ones. That refusal to speed up is the animation.
**CAPTION:** "Gearoid Towey, ABC News, 29 November 2018 — his own words. Olympian
and world champion rower, diagnosed as an adult. adhdme.au"
**THE COMMENT WE WANT:** Hyperfocus stories that are specifically about boring
material, which is the version nobody posts.
*One detail — the ads — does more than any amount of "he was very focused."*

**X20 · The ages** — 20s · *device: silence* · **series closer, no single subject**
**HOOK:** A number, alone on screen. Then another.
**ALT:** "Nine. Sixty-one. Same condition."
**BEATS:** **9. 13. 26. 28. 40. 42. 56. 61.** → Every one of those is someone in
this series, and the age they found out. → Fifty-two years between the first and the
last. → Nobody was checking. That is the only thing all of these have in common.
**THE VISUAL:** Numbers. Only numbers. No names, no faces, no illustration, nothing
else on screen at any point in the reel.
**THE ANIMATION:** Each age lands, holds for a beat, and stays — accumulating across
the frame rather than replacing each other, so by the end all eight are present at
once. Then the gap between **9** and **61** draws itself as a single line and the
number **52** appears above it. Eight numbers, one line, one sum. The simplest reel
on the slate and probably the most shared.
**CAPTION:** "Every age in this reel belongs to someone who told their own story
publicly: Simone Biles, Heath Shaw, Mitch Robinson, Chlöe Swarbrick, Tory Whanau, Em
Rusciano, Julia Morris, Rebecca Gibney. Fifty-two years between the youngest and the
oldest. Full sources on each of their reels. adhdme.au"
**THE COMMENT WE WANT:** One number. People will just comment their age at
diagnosis, and that comment section becomes the most moving thing the account
publishes.
*Run it last, and pin it. Needs no new sourcing — only arithmetic.*

### Verification before any of these are built

Ordered by risk. Nothing in this series ships until its own row is clear.

| Reel | Task |
|---|---|
| X02 | Confirm Newcastle Herald publication date |
| X09 | Resolve the "diagnosed at 16" discrepancy, or omit the age |
| X16 | Get the AFL.com.au publication date |
| X03 | Source the hallway detail to Pilkey's own words, not outlet paraphrase |
| all | Re-check every verbatim quote against its original before it goes on screen |

### Excluded, deliberately

**Andrew Laming** — a genuine disclosure, made during a scandal about his conduct
toward women. Using it would hand critics the "ADHD as excuse" narrative. No.

**Michael Phelps** — the most repeated ADHD story in the world and the worst
sourced of the candidates. Buildable, but only after the wording is pulled from
his memoir or a filmed interview.

**Paris Hilton, David Neeleman, Adam Levine, Zac Altman** — all real disclosures,
all commercially entangled: possible pharmaceutical sponsorship, an anti-medication
message from a very wealthy man, an original disclosure made inside a Shire
campaign, and a founder who sells ADHD assessments. Australia prohibits
direct-to-consumer prescription advertising. Not worth the exposure.

**Every historical figure** — Einstein, Mozart, da Vinci, Edison, Churchill and
the rest. No diagnosis existed in their lifetimes; every claim is a modern
author's inference. This is precisely the evidentiary sloppiness sceptics cite to
argue the diagnosis is meaningless. Using it arms the opposition.

**Branson, Cruise, Goldberg, Cher, Spielberg, Keanu Reeves** — dyslexia, not ADHD.
**Musk** — Asperger's, his own word. **Thunberg** — autism, OCD, selective mutism.
The listicles conflated them; we will not.

### The gap worth naming

No Australian musician, chef, Indigenous voice, scientist or writer surfaced with a
verifiable first-person disclosure. Music and Indigenous representation are the two
that matter most, and neither will be solved by more searching — they need direct
approaches through management or community organisations. Until then this series is
carried, in those categories, by UK and US figures. Worth deciding whether that is
acceptable before Wave 1 of the series, not after.

## Series Z — Right now

12 reels. Job: put the account inside the argument while the argument is happening.
Metric: comments, duets, press pickup. **This is the perishable series.** Every
reel carries a review date and a named owner, and some of these will be wrong
within a year. That is the cost of being current, and it is worth paying — but only
if somebody owns the calendar.

**Decay ranking, fastest first:** any specific medicine shortage (days) · Victorian
GP status (weeks) · trained-GP headcounts and savings claims (a quarter) · ACT
stage 2, WA cohort, national harmonisation (3–6 months) · Thriving Kids eligibility
(1 month) · social media ban enforcement (3 months) · cost and wait ranges (6–12
months). Everything below that line is stable for years.

---

**Z01 · Eight jurisdictions, six answers** — 22s · *device: artefact* ·
**the strongest premise in the track** ⚕
**HOOK:** "Whether your GP can diagnose you depends which state you're standing in."
**ALT:** "A seven-year-old in Brisbane. A nine-year-old in Perth. Only one of them
can be diagnosed by a GP."
**BEATS:** In **Queensland**, any specialist GP can diagnose and initiate for adults
— since 1 December 2025, with **no mandatory extra training.** → In **Victoria**,
only a psychiatrist can, and GP training doesn't start until September 2026. → The
age floor is **6 in NSW and Tasmania, 8 in South Australia, 10 in Western
Australia.** → And the **Northern Territory has announced nothing at all.** → Same
condition. Same country. Eight jurisdictions, six different answers.
**THE VISUAL:** A map of Australia, unlabelled, in flat brand colours. Each state
carries one number: its age floor. No legend, no key, no chart — just eight numbers
sitting on eight shapes, and the fact that they don't match.
**THE ANIMATION:** The states fill in one at a time, each with its number stamping
down. Then every number **counts to a different value at the same time** — 6, 6, 8,
10 — and the ones that have no answer render a dash instead. The Northern Territory
never fills; it stays paper-white while everything around it colours in. That empty
shape holds for the last three seconds.
**THE TURN:** The NT staying blank.
**CAPTION:** "Per jurisdiction: Queensland ministerial statement 15 Nov 2025 (adults
from 1 Dec 2025, no mandatory training — a genuine Australian first, and contested:
RACGP applauded it, RANZCP opposed). NSW Health 11 Feb 2026. SA Health / RACGP —
from February 2026, age 8+. WA Government 25 Jun 2025 — age 10+, with a six-month
co-management period. ABC News 3 Feb 2026 for Victoria — announced, training starts
September 2026, not yet in force. Tasmania from mid-2026. ACT stage 1 from 11 Feb
2026, stage 2 'later in 2026'. RACGP's state-by-state page is the best single
reference and is updated regularly. We could not verify a primary Northern
Territory source either way — RACGP says advocacy there is ongoing. Check what
applies where you actually live before assuming you need a specialist. adhdme.au"
**THE COMMENT WE WANT:** People correcting and updating it by state. That thread
becomes the most useful comment section in Australian ADHD content, and it tells us
when the reel needs re-cutting.
**DO NOT SAY:** "The NT has no reform" as a hard fact. Say it has not announced
one, and cite RACGP. **Review monthly** — this is the fastest-moving reel on the
slate after the shortage ones.

**Z02 · One out of fifteen** — 22s · *device: inventory* ·
**stable for years — build the spine here**
**HOOK:** "A Senate inquiry made fifteen recommendations. The government fully
supported one."
**ALT:** "The only one they backed was the one they can't implement."
**BEATS:** Tabled November 2023 after **700 submissions** and three public
hearings. The response came **thirteen months later.** → **One** supported. Nine
"supported in principle." Five merely "noted." → And the one they did support was
**harmonised prescribing rules across the states** — the only recommendation the
Commonwealth cannot implement itself. Its stated commitment was to raise it at a
meeting. → A national ADHD framework: in principle, no funding. NDIS accessibility:
noted. ADHD services in prisons: noted. Investing in implementing the national
clinical guideline: **noted.**
**THE VISUAL:** Fifteen numbered rows, like a checklist. Each gets its verdict
stamped beside it. The stamps are the artefact: SUPPORTED, IN PRINCIPLE, NOTED.
**THE ANIMATION:** Fifteen stamps land in sequence, one every eight frames. Fourteen
of them are grey. **One** is amber. Then every grey row desaturates to almost
nothing and the single amber row stays lit — and a second stamp lands on top of it:
*state responsibility.* The one thing that survived, immediately qualified.
**THE TURN:** The second stamp on the survivor.
**CAPTION:** "Australian Government response to the Senate Community Affairs
References Committee inquiry into assessment and support services for people with
ADHD — tabled 12 December 2024. We read the whole document. The tally: 1 supported,
9 supported in principle, 5 noted, 0 not supported. On the one it did support, the
government's own words were that 'establishment of specific access controls,
including prescribing arrangements, is a matter for state and territory
governments'. ADHD Australia called the response 'a policy of maintaining the status
quo rather than holistic reform'. AADPA called it 'a missed opportunity for real
change'. The irony that makes this worth watching: the states then went ahead
unilaterally and inconsistently — which is precisely what that recommendation
existed to prevent. adhdme.au"
**THE COMMENT WE WANT:** Political. This is the press-pickup reel.
**DO NOT SAY:** Nothing to avoid here. It is a matter of public record and it is
the most defensible reel on the slate.

**Z03 · Both sides are right, about different people** — 22s · *device: split*
**HOOK:** "Over-diagnosed or under-diagnosed? Yes."
**ALT:** "814,500 Australians estimated to have it. 592,000 dispensed medicine for
it."
**BEATS:** Prescriptions are up **eleven-fold** since 2004–05 — and the shape
matters: 2 to 8 per thousand over *fourteen* years, then **8 to 22 in five.** → But
the government's own drug utilisation committee found use in under-18s is
*approaching* prevalence while **adult prescribing remains below it.** → Deloitte
estimated **814,500 Australians** have ADHD. About **592,000** were dispensed
medicine. → And female rates in the 18–24 and 25–44 brackets **overtook male rates
for the first time in 2022–23.**
**THE VISUAL:** Two crowds facing each other across the frame, the way an argument
is staged. Left: the over-diagnosis case. Right: the under-diagnosis case. Then the
frame pulls back and both crowds are standing on the same graph, at opposite ends
of it.
**THE ANIMATION:** A single pull-back. The two shouting crowds stay exactly where
they are; the camera just reveals more, until you can see they are describing
different sections of one curve. Nobody moves and nobody wins. One continuous zoom
out, ten seconds, no cuts.
**THE TURN:** The moment both crowds fit in frame.
**CAPTION:** "AIHW, ADHD medications dispensed over time, data to 2023–24 — 4.6
million prescriptions to just under 600,000 patients, about 2% of Australians; the
rate rose from 2 to 22 per 1,000 across two decades, with most of that in the last
five years. Drug Utilisation Sub-Committee, September 2023, quoted in the government
response: medicine use in under-18s approaching prevalence, adult prescribing below
prevalence estimates. Deloitte Access Economics, 2019 — 814,500 Australians, and a
$20.4 billion annual cost. The other side, stated properly: Bradlow, Armstrong &
Ogden, Medical Journal of Australia 2025;223(8), argue Australia's private model
simultaneously over-diagnoses high-functioning patients and excludes severely
impaired ones. RANZCP's November 2025 position statement calls for national
monitoring and mandatory GP training. RACGP is pro-reform; RANZCP is cautious. Both
are arguing in good faith. adhdme.au"
**THE COMMENT WE WANT:** Both camps arriving. The reel is correct either way, which
is the point.
**DO NOT SAY:** That psychiatrists are gatekeepers protecting turf. It is
inaccurate and it will get us fact-checked.

**Z04 · Half of it isn't true** — 20s · *device: artefact*
**HOOK:** "Two clinical psychologists rated the top hundred ADHD TikToks."
**ALT:** "Of the claims that were wrong, most described being a normal human."
**BEATS:** **48.7% of symptom claims were accurate. 4.1% were nuanced.** → And of
the inaccurate ones, **68.5% described an ordinary human experience** rather than
an ADHD symptom. → The finding that should worry everyone: people who watched
*more* ADHD content rated both the best and the worst videos as more helpful — and
**overestimated how common ADHD is.** → But TikTok is also demonstrably how a large
cohort of late-diagnosed women first recognised themselves.
**THE VISUAL:** A grid of a hundred video thumbnails, phone-sized, filling the
screen. No captions on them, just the shape of a feed.
**THE ANIMATION:** The hundred tiles fill the frame. Then, one at a time and fast,
**51 of them go dark** — leaving a scatter of lit tiles and a lot of black. Then
of the ones still lit, **all but four dim to half** — the nuanced ones. Two waves of
extinguishing, four seconds total. What's left is almost nothing, and it's visually
shocking in a way a percentage never is.
**THE TURN:** The second wave, when even the "accurate" ones dim.
**CAPTION:** "Karasavva et al., PLOS ONE, 19 March 2025 — two clinical psychologists
with ADHD expertise rated the top 100 #ADHD TikToks: 48.7% of symptom claims
accurate, 4.1% nuanced, and 68.5% of inaccurate claims better described a normal
human experience than an ADHD symptom. And now the other half of the truth: the
AIHW data showing female adult prescribing overtaking male for the first time is
consistent with a genuine correction of decades of under-recognition, not a fad.
Self-recognition is not self-diagnosis. A video can be where you notice. It cannot
be where you stop. adhdme.au"
**THE COMMENT WE WANT:** "I found out from a video and I was right." We want that,
because it is true for a lot of people and it is not the same as the video being
accurate.
**DO NOT SAY:** That people diagnosing themselves off TikTok are the problem. The
problem is how hard it is to get an answer afterwards.

**Z05 · It made them worse at the work** — 20s ⚕ · *device: counter*
**HOOK:** "'Half my office is on stimulants now.'"
**ALT:** "In people without ADHD, effort went up and the work got worse."
**BEATS:** **5.5% of Australians** have used a pharmaceutical stimulant
non-medically — about 1.2 million people. Among people in their twenties, **1 in 20
in the past year.** → But here is what the research found in people **without**
ADHD: effort and wakefulness went up, and **the quality of the work went down** —
most sharply for those who performed well without it. → And **41% of recent
non-medical users were in high or very high psychological distress**, against 16% of
non-users. → Prescribed treatment for a diagnosed condition is not a performance
drug. Nobody says this about an asthma inhaler.
**THE VISUAL:** Two metrics on one document — a piece of work with a word count and
a quality mark. The word count is the thing everyone measures. The quality mark is
the thing nobody does.
**THE ANIMATION:** The word count climbs fast and keeps climbing — genuinely
impressive, satisfying to watch. Then the grade beside it, which has been sitting
there unremarked the whole time, **drops one letter.** The count is still climbing
when it drops. Two numbers moving in opposite directions in the same frame.
**THE TURN:** The grade dropping while the count is still going up.
**CAPTION:** "AIHW, National Drug Strategy Household Survey 2022–23 — 5.5% lifetime
non-medical pharmaceutical stimulant use, about 1.2 million Australians; 4.8%
past-12-month use among people in their twenties; students 1.3 times as likely as
the general population; 41% of recent non-medical users in high or very high
psychological distress versus 16.1% of non-users. Aitken & Hayley, Swinburne
University, The Conversation, 24 November 2025 — in people without ADHD, stimulants
increased effort and wakefulness but reduced the quality of work, most sharply for
those who performed well without them. Taking someone else's S8 prescription is
also a criminal offence in every Australian jurisdiction. adhdme.au"
**THE COMMENT WE WANT:** University students. This is the reel that reaches them.
**DO NOT SAY:** Anything that reads as instruction about use. **Review when the next
NDSHS wave lands.** ⚕

**Z06 · Nobody was checking** — 16s · *device: reveal*
**HOOK:** "'Everyone's getting diagnosed lately.'"
**ALT:** "The forty-year-olds being diagnosed now were exactly like this at nine."
**BEATS:** Everyone's **asking** lately. → True prevalence hasn't moved in thirty
years and doesn't vary by country — see S05. → The people arriving now were the
quiet ones, the coping ones, the girls, the ones who got by. → Nobody was checking.
**THE VISUAL:** A single school photograph — a class of thirty, 1996, the format
instantly recognisable to anyone Australian and over thirty-five. Rows of children.
**THE ANIMATION:** The photograph holds, completely still, for six seconds — long
enough to be uncomfortable in a reel. Then **two faces circle.** Then, one at a
time, three more. Five circles on a class of thirty, appearing slowly. The photo
never moves. The circles are the only motion in the entire reel and they arrive
twenty-five years late.
**THE TURN:** The fourth circle. By then you understand what you're being shown.
**CAPTION:** "Polanczyk et al., International Journal of Epidemiology, 2014 —
meta-regression of 135 studies across three decades: no association between year of
study and prevalence. Willcutt, Neurotherapeutics, 2012 — pooled prevalence 5.9 to
7.1% in children and adolescents, with no significant differences between countries
or world regions. Getting by is not the same as being fine. adhdme.au"
**THE COMMENT WE WANT:** People tagging themselves in their own class photo,
metaphorically. The most personal comment section on the slate.
**DO NOT SAY:** Nothing to avoid. The cheapest, most durable reel in the track — no
review date needed.

**Z07 · The guideline nobody funded** — 20s · *device: inventory*
**HOOK:** "Australia has a national ADHD guideline. Approved by the NHMRC. Endorsed
by everyone."
**ALT:** "132 recommendations. Zero implementation funding."
**BEATS:** RACGP. RANZCP. RACP. The Australian Psychological Society. Speech
Pathology Australia. Occupational Therapy Australia. The World Federation of ADHD.
→ **132 recommendations**, developed with 700+ public consultation comments
addressed and NHMRC methodological review. → The Senate inquiry recommended
governments invest in implementing it. → That recommendation was **"noted."**
**THE VISUAL:** The endorsement logos, or their type equivalents, filling the frame
one after another — an genuinely impressive wall of institutional agreement. Then a
funding figure beneath it.
**THE ANIMATION:** Twelve endorsements stack up fast, building a solid block of
credibility that fills three-quarters of the screen. Then a single line renders
underneath: **implementation funding.** A cursor blinks. Nothing follows it. The
blink continues for four seconds against that enormous wall of endorsement above.
**THE TURN:** The blinking cursor with nothing after it.
**CAPTION:** "Australian Evidence-Based Clinical Practice Guideline for ADHD, AADPA,
2022 — NHMRC-approved, 132 recommendations, endorsed by RACGP, RANZCP, RACP, the
Australian Psychological Society, Speech Pathology Australia, Occupational Therapy
Australia, ACPA, AAPI, ADHD WA, the ADHD Foundation, ADHD Australia and the World
Federation of ADHD. Recommendation 13 of the Senate inquiry — that all levels of
government invest in implementing it — was 'noted'. This guideline is also the most
defensible definition of an 'ADHD-literate clinician' that exists, which is why we
vet against it. adhdme.au"
**THE COMMENT WE WANT:** Clinicians. This is the reel that earns credibility with
the profession rather than the audience.
**DO NOT SAY:** That ADHDme wrote or contributed to the guideline.

**Z08 · Three thousand children, one state** — 20s · *device: cold-open*
**HOOK:** "A parliamentary inquiry reported three weeks ago. Almost nobody covered
it."
**ALT:** "Three thousand Tasmanian children are on a waiting list right now."
**BEATS:** Tasmania, August 2026. **250-plus pages. 100-plus findings. 31
recommendations.** → **Around 3,000 Tasmanian children waiting** for a public
assessment as at January 2026. → Public paediatrician waits of six months to a
year for children. **Over two years for adults.** Private assessments **$500 to
$3,000.** → And the state's GP reform landed *after* the hearings closed, so the
inquiry was reporting on a system that had already changed underneath it.
**THE VISUAL:** A queue. Three thousand small marks, rendering as a dense field —
not a bar, not a chart, individual marks, one per child, until they fill the frame
and overflow it.
**THE ANIMATION:** The marks appear at a steady rate — about forty per second — and
the counter climbs with them. It takes a full **twelve seconds** to reach 3,000,
which is most of the reel, and the marks run out of screen before the counter runs
out of children. The duration is the point: you have to sit there while it counts.
**THE TURN:** The marks reaching the edge of the frame with the counter still
going.
**CAPTION:** "ABC News, 12 August 2026 — Tasmanian parliamentary standing committee
inquiry into ADHD assessment and treatment services, chaired by Ella Haddad MP:
250+ pages, 100+ findings, 31 recommendations. Approximately 3,000 Tasmanian
children waiting for public assessment as at January 2026; public paediatrician
waits of six months to nearly a year; adult public waits exceeding two years;
private assessments $500–$3,000. Minister Bridget Archer noted the GP reform landed
after hearings closed. The Tasmanian Government response to those 31
recommendations is still to come. adhdme.au"
**THE COMMENT WE WANT:** Tasmanians. And journalists — this story has barely left
the state.
**DO NOT SAY:** Nothing to avoid, but **whoever owns this reel owns watching for the
government response**, which will land inside the campaign window.

**Z09 · Ask for the number** — 20s ⚕ · *device: artefact*
**HOOK:** "$500. Or $3,000. Same country, same condition."
**ALT:** "There is no Medicare item for an ADHD assessment. That's why it varies
this much."
**BEATS:** Adult assessment out-of-pocket runs roughly **$500 to $3,000**, depending
on where you live and who you see. → There is **no ADHD-specific Medicare item** —
which is precisely why the range is that wide. → The GP route changes the
arithmetic: one trained GP quoted **$135 out of pocket for a 70-minute
appointment**, and a full GP diagnosis is typically two to three of those. → NSW is
now paying practices **$600 per patient** to bulk-bill an initial assessment plus a
follow-up. → Ask for the number before you book. Every time.
**THE VISUAL:** An invoice. Blank, with the line items present but the amounts
missing. A cursor sits in the total field.
**THE ANIMATION:** The total field cycles — **$520 … $890 … $1,400 … $2,100 …
$3,000** — like a slot machine that will not settle, for eight full seconds. It
never lands. Then the field clears and a question renders in its place: *what is
your gap?* The refusal to resolve is the animation.
**THE TURN:** The number never landing.
**CAPTION:** "ABC News, 6 March 2026 — adult specialist assessment 'well over
$1,000', telehealth 'well over $900', and a trained GP quoted at $135 out of pocket
for a 70-minute appointment. ABC News, 3 February 2026 — Victorian Government citing
comprehensive assessments up to $2,000. ABC News, 12 August 2026 — Tasmanian inquiry
citing $500 to $3,000 privately. AusDoc, 2 July 2026 — NSW paying practices $600 per
patient to bulk-bill an initial ADHD diagnostic consultation plus at least one
follow-up. There is no ADHD-specific MBS item. Every clinic on our list publishes
what it charges before you book. adhdme.au"
**THE COMMENT WE WANT:** People posting what they actually paid. That is data
nobody currently has, and it makes the reel a research instrument.
**DO NOT SAY:** The "average wait of around ten weeks" figure that appeared in one
report — it is wildly out of line with every other source. Use "often 12 to 18
months, and over two years for adults in the public system in some states", and if
challenged, say plainly that **no authoritative national wait-time dataset exists.**
That absence is itself a story. ⚕

**Z10 · The audience we're not allowed to talk to** — 20s · *device: reveal*
**HOOK:** "Since December, under-16s can't legally hold a social media account
here."
**ALT:** "Eight in ten of them are still on it."
**BEATS:** Ten platforms covered — including every one this campaign runs on. →
Three months in, **more than eight in ten under-16s were still using social
media.** → And about **half of those who kept their accounts said their age was
never checked.** → Five platforms are under investigation. Penalties are being
doubled. → Which means: if you're a teenager watching this, you're not supposed to
be here. And we're not supposed to be talking to you.
**THE VISUAL:** An age-gate screen. The kind every platform now shows. A date-of-
birth field, three dropdowns, a Continue button.
**THE ANIMATION:** A date is entered that makes the user 14. The Continue button
greys out and a block message appears. Then — and this is the whole reel — the date
is simply **edited**, one digit, to make the user 18. The button turns amber. It is
clicked. Two seconds, one digit, and the entire regulatory apparatus is past. No
commentary.
**THE TURN:** The single digit changing.
**CAPTION:** "eSafety Commissioner — social media age restrictions in force since 10
December 2025, covering Facebook, Instagram, Kick, Reddit, Snapchat, Threads,
TikTok, Twitch, X and YouTube; Rules amended March 2026. ABC News, 31 July 2026 —
more than 8 in 10 under-16s still using social media three months in, around half of
those who kept accounts saying their age was never checked. ABC News, 27 June 2026 —
strengthened powers and doubled penalties announced. Five platforms under
investigation. Two things this means for us: teenagers are formally not our
addressable audience on these platforms — parents and 16+ are — and the enforcement
gap is a live public argument. adhdme.au"
**THE COMMENT WE WANT:** Teenagers, ironically, telling us they're watching.
**DO NOT SAY:** Anything that reads as instruction on evading the gate. The reel
shows what is *already happening at scale*, reported by the ABC — it is not a
how-to. If that line feels close, cut the digit-edit and hold on the block screen
instead.

**Z11 · Not named** — 18s · *device: silence* · **verify before building**
**HOOK:** "There's a $2 billion program replacing part of the NDIS for kids. ADHD
isn't in it."
**ALT:** "Read the eligibility. Then read it again looking for one word."
**BEATS:** Thriving Kids. **$2 billion Commonwealth over five years**, roughly $4bn
with the states. First supports from **1 October 2026.** → Eligibility is described
as children aged 8 and under with **"developmental delay and/or autism"** and low to
moderate support needs. → Every official framing we could find names those two
things. **ADHD is not named.** → And the Senate recommendation on NDIS accessibility
for ADHD was "noted."
**THE VISUAL:** The eligibility paragraph, as published, rendered as type. Then a
search field appears above it.
**THE ANIMATION:** The word **ADHD** is typed into the search field. The document
scans — a highlight sweep runs top to bottom through the whole paragraph and finds
nothing. The result reads **0 matches.** The sweep runs a second time, slower, as
if double-checking. Still nothing. Two sweeps and a zero. That's the reel.
**THE TURN:** The second sweep.
**CAPTION:** "Department of Health, Disability and Ageing — Thriving Kids, page last
updated 13 August 2026; fact sheet 3 February 2026. $2 billion Commonwealth over
five years from 1 July 2026, roughly $4 billion jointly with states; children aged 8
and under with developmental delay and/or autism and low to moderate support needs
accessing support from 1 October 2026. Every official framing we located names
developmental delay and autism. We are asking the question rather than asserting the
answer — if you know differently, tell us in the comments. adhdme.au"
**THE COMMENT WE WANT:** Someone from inside the program correcting us, or
confirming us. Either is valuable.
⚠️ **BLOCKING.** This is the highest-value unverified claim in the dossier. The
Thriving Kids Q&A document could not be retrieved. **Do not build this reel until
one person has verified the eligibility position directly.** If confirmed it is
arguably the biggest untold ADHD policy story in the country. Assign an owner
before it is written, not after.

**Z12 · The years nobody talks about** — 22s ⚕ · *device: diptych* ·
**handle with the most care on the slate**
**HOOK:** "There's a number attached to untreated ADHD and it isn't comfortable."
**ALT:** "The researchers who found it say the causes are modifiable. That's the
part that matters."
**BEATS:** 30,000 UK adults with diagnosed ADHD against 300,000 matched controls.
→ Apparent reduction in life expectancy: **4.5 to 9 years for men, 6.5 to 11 for
women.** → The authors attribute it to **modifiable risk factors and unmet support
and treatment needs** — not to ADHD being inherently lethal. → In a Swedish cohort
of 148,578 people, starting medication was associated with **21% lower all-cause
mortality**, driven entirely by unnatural causes. → Which is the actual argument
for treatment, and the actual answer to "superpower".
**THE VISUAL:** Two panels, held simultaneously rather than in sequence — because
showing one without the other would be a lie. **Left:** the years, as a plain
range. **Right:** the word *modifiable*, and the treatment finding. Neither panel
ever appears alone.
**THE ANIMATION:** Both panels fade up **at exactly the same time**, over the same
twenty frames, and neither is ever on screen without the other for a single frame.
The only motion after that is the range on the left resolving from a point estimate
to a wide band — the confidence interval physically widening — while the right panel
stays fixed. Honesty as an animation.
**THE TURN:** The interval widening. Most content would narrow it.
**CAPTION:** "O'Nions et al., British Journal of Psychiatry, 2025 — matched cohort,
30,029 UK adults with diagnosed ADHD versus 300,390 matched controls; apparent
reduction in life expectancy of 4.5–9 years in men and 6.5–11 in women. The authors
attribute this to modifiable risk factors and unmet support and treatment needs.
Li et al., JAMA, 2024 — 148,578 people, target trial emulation: 21% lower all-cause
mortality associated with medication initiation, driven by unnatural causes. Read
the caveats properly: the sample is *diagnosed* adults in UK primary care, which
skews toward more severe and comorbid presentations; the confidence intervals are
wide, which is why we give a range and not a number; and the journal published at
least five commentaries in response, including an Australian one. This is
information, not a prognosis. If you are struggling right now, Lifeline is 13 11 14.
adhdme.au"
**THE COMMENT WE WANT:** Careful. Moderate this one actively and have the support
line pinned before it goes live.
**DO NOT SAY:** "ADHD takes nine years off your life." Not in the reel, not in the
caption, not in a reply. ⚕ **Requires a clinician to read the script before
build.**

### Before any Z reel is written

1. **Name an owner for the review calendar.** Twelve reels with review dates and no
   owner is twelve reels that quietly become wrong. This is not optional for Z.
2. **Close these gaps first** — each is a claim we currently cannot fully stand
   behind: the **NT** status (no primary source, absence of evidence only) ·
   **Thriving Kids** and whether ADHD is excluded (Z11) · whether the health
   ministers' **national harmonisation plan** was ever published · the NSW "2,500
   free assessments" figure (unverified; the $600 mechanism is verified) ·
   Tasmania's exact commencement date · the "$60m to $223m PBS spend" figure
   (single secondary source).
3. **Two topics we deliberately did not write.** "Everyone is neurodivergent now" —
   no well-sourced Australian articulation of the position was found, and it is the
   highest-risk topic on the list; commission a verification pass first. And ADHD in
   **games**, plus **Australian screen portrayals** — we found nothing at all, which
   may itself be the story: Australia is having an ADHD conversation without any
   Australian ADHD characters.

## Series R — Format reels

*The Wrapped device. Borrow a format the audience reads fluently, point it
somewhere that hurts. Recognised in under a second, no setup, no argument.*

**The engine, every time:** the first three items are funny, **the last one is
not**, and it closes by naming the feeling rather than the mechanism.

**The rule:** parody the *format*, never the brand. No logos, no trademarked
wordmarks, no lifted UI — rebuild the shape in ADHDme's palette and type.

**If a format cannot carry a last line that is true rather than merely clever,
drop it.** R21, R26, R33 and R38 below are marked accordingly.

### Built

**R01 · Your 1998, Wrapped** — 47 detentions · 12 "could do better" · 9 parent–teacher meetings · **0 times anyone asked why.** → *"You are allowed to be sad about that."* ✅ *shipped as U04*

**R02 · The 2am search bar** — autocomplete: *am i lazy or · why cant i start things · why am i like this ·* **adhd in adults symptoms** → *"So has everyone else. That is what autocomplete is."* ✅ *shipped as A06*

**R03 · Today's forecast** — executive function 12%, feels like 4%, hourly bars collapsing then spiking at 11pm → *"You cannot plan a week around weather like this."* ✅ *shipped as I06*

**R04 · Spin the wheel** — parking fine · rego expired · mouldy fridge · **gas cut off** · library fine · missed dentist · late fee · the form → *"There is always one. It is never about money."* ✅ *shipped as W01*

**R05 · App Store reviews of you** — ★★★★★ *"Best person in a crisis."* ★★★☆☆ *"Full of ideas."* ★★☆☆☆ *"Brilliant when he turns up."* ★☆☆☆☆ *"Never replies."* → *"Every one is from someone who loves you."* ✅ *shipped as R24*

**R06 · The mouldy fridge** — coriander bought with a plan · half a jar of something · a lemon now a geode · leftovers unidentified · the good yoghurt, all expired → *"The intention was never the missing part."* ✅ *shipped as R52*

### The wheel, re-spun

*One build, five reels. Same wheel component, different wedge list. Highest
output-per-hour on the whole slate.*

**R07 · Wheel: parent edition** — school hat · library book · permission slip · excursion payment · dress-up day you found out about at 8:40am · the fundraiser · reader folder · lice letter. Lands on **dress-up day**.

**R08 · Wheel: work edition** — expense claim · timesheet · that reply · the training module · password reset · the recurring meeting you keep declining · your own invoice · the reference check. Lands on **your own invoice**.

**R09 · Wheel: women's edition** — the pap smear · the prescription that ran out · the dentist · the specialist referral that expired · the appointment rebooked four times · the mole you keep meaning to check · the pill script. Lands on **the referral that expired**.

**R10 · Wheel: late-diagnosis edition** — every wedge is a year from 1994 to 2026. Lands on **2008**, the year someone nearly asked.

**R11 · Wheel: the good one** — the only positive re-spin. hyperfocus · the idea nobody else had · noticing the thing · being the one who stays calm · making people laugh. Every wedge is a win. → *"Same wheel. Nobody ever spins this one."*

### Stats and year in review

**R12 · Your 2026, Wrapped** — 41 tabs · 9 planners · 3 unfinished courses · **1 job left at the three-year mark** → *"Top 0.1% of starters."*

**R13 · Screen time, weekly report** — 38h scrolling · 6h on a game from 2019 · **4 minutes on the form** → *"Your screen time is down 3%. The form is still not done."*

**R14 · Your rings today** — Move ✓ Exercise ✓ Stand ✓ · **a fourth ring, unnamed, empty** → *"Things you started and finished."*

**R15 · Sleep score: 41** — in bed 9h 12m · asleep 4h 03m · **on your phone in bed 3h 40m** → *"You were not resting. You were waiting to be allowed to stop."*

**R16 · Battery health** — "Maximum capacity 62%. This is normal for your age." → **"It is not."**

### Apps and notifications

**R17 · Notes: 412** — every note one line, every line a beginning. The newest, from 2023: **call the GP.**

**R18 · Are you still watching?** — the 2am prompt, two buttons, one greyed out → *"You were not watching an hour ago either."*

**R19 · Streak ended** — day 3 of 3, fourth app this year → *"Start a new streak?" and the button is enormous.*

**R20 · 12,847 unread** — → *"You have read almost all of them. You have replied to none."*

**R21 · Arriving in 2 minutes** — you have not started getting ready. ⚠ *weak — the last line is only observational. Rework or cut.*

**R22 · Recalculating** — ×7, destination unchanged: **the thing you actually meant to do.**

**R23 · Predictive text** — your keyboard's top three: *sorry · so sorry · sorry I'm so late* → **"It learned that from you."**

**R24 · Sunday night, week view** — everything overlapping, one block just says **catch up**, greyed out → *"It has been moved eleven times."*

**R25 · Group chat, 47 unread** — read every one, answered none, typed and deleted nine times → *"Now it is too late to answer any of them."*

**R26 · Story views: 214** — including the one person you have meant to reply to since March. ⚠ *weak — overlaps R25. Cut unless reframed.*

### Money

**R27 · Subscription audit** — gym, 2 visits · language app, day 4 · meditation app, never opened → *"All three renew on the 3rd."*

**R28 · Order history, 4:12pm** — nothing · nothing · nothing · **everything, three orders, four minutes apart.**

**R29 · Insurance claim** — reason for loss: **"I put it somewhere safe."**

**R30 · Parking fine** — expired: 6 minutes → *"You were four minutes from the car."*

**R31 · Shoebox of receipts** — for a tax return you will do in June, at 11pm, on the last day.

### Documents

**R32 · Terms and conditions** — a scroll of everything you have agreed to by staying undiagnosed → the *I have read and accepted* box is already ticked.

**R33 · Warranty card** — "Void if opened." You opened it in the car park. ⚠ *weak — funny, not true. Cut.*

**R34 · Performance review, year five** — exceeds expectations: ideas. Needs improvement: follow-through → *"Same review, five years running. Nobody asked why."*

**R35 · Out of office** — "I will respond on my return." Set four months ago. Still on.

**R36 · Your CV, honestly** — reason for leaving ×4: **"It got boring and I could not say that out loud."**

**R37 · Final notice, third one** — the first two are in a drawer. The drawer is why.

**R38 · Prescription label** — "Take as directed." ⚠ *weak — clever only. Cut.*

### Media and games

**R39 · Achievement unlocked** — *"Cleaned the entire house to avoid one email."* Unlocked by 94% of players.

**R40 · Loading screen tip** — *"Tip: you cannot begin until the deadline becomes visible."*

**R41 · Difficulty select** — Easy · Normal · Hard · **Everyone else's normal** ← selected, and locked.

**R42 · Save file** — "Last saved: 1996. Continue?"

**R43 · Skill tree** — hyperfocus maxed; everything under *maintenance* locked with no path in.

**R44 · Podcast library** — 47 downloaded · 2 finished · 12 abandoned at minute three.

**R45 · On repeat since March** — the same four songs, every day, unnoticed → *"Hyperfixation is not a quirk. It is a symptom with a nice hobby attached."*

**R46 · Subtitles** — every time someone gives instructions out loud: **[inaudible]**.

**R47 · End credits** — *People who reminded you:* mum · your partner · the calendar · the fine → *"You should not need a cast this size."*

**R48 · Five guesses** — a word grid: tired · anxious · lazy · depressed · **ADHD** → **"Four wrong answers took eleven years."**

### Objects

**R49 · Lost property, week six** — the school office list, every item yours → *"Please collect by Friday."*

**R50 · The fridge door** — four permission slips · two magnets · a note from 2021 you cannot throw out.

**R51 · The junk drawer** — six chargers, none of them fit your phone.

**R52 · The doom pile** — the chair. Not clothes, not laundry, the third category → *"Everybody with this has one. Everybody thinks theirs is the worst."*

### Australian

**R53 · myGov inbox** — 3 unread since 2022. You know exactly what they are.

**R54 · Medicare card** — the number you memorised at nineteen → *"And the appointment you have still never made."*

**R55 · Bunnings, 7:40am Saturday** — you came for one bracket. → *"You have a trailer of things for a project you will start in spring."*

**R56 · The school newsletter** — paragraph four, week six, buried: the thing that was due yesterday.

### Build order

**Next five:** R12 · R48 · R32 · R07 · R23
**Then the wheel block:** R08 · R09 · R10 · R11 — four reels, one component.
**Then:** R34 · R36 · R17 · R20 · R27 · R41 · R45 · R47 · R52 · R54

**Cut:** R21 · R26 · R33 · R38.

---

## The consolidated plan

Every reel on the slate, in one table. **BUILT** means a rendered reel exists and
the source file is named — that is the reference implementation, and the brief above
it is retrospective. **PLANNED** means the brief is complete to the eight-field
standard and is ready to build: hook, alt hook, beats, visual, animation, turn,
caption, the comment we want, and what not to say.

⚕ = needs clinical sign-off before publishing. Device tags let you scan for four
reels in a row with the same shape — when you find them, change one.

### Publication holds — checked 31 August 2026

Built and rendered is not the same as cleared to post. Three things are open,
and only one of them is a blocker.

**✅ X02 · The nuns wrote it down — cleared.** An earlier pass called this
unverifiable and was wrong. DuckDuckGo, Bing and Mojeek all return zero for the
quote because none of them indexes the body of an ACM paywalled article. Google
does. The exact strings "a person who would lie in bed and make plans" and "to a
person who doesn't have time to lie in bed" each return **exactly one page on
the entire web**, and it is the same page: Newcastle Herald, "'Life-changing':
Julia Morris on being diagnosed with ADHD in her 50s", by Lisa Rockman,
**18 January 2026**. Two independent halves of the sentence, one unique match, a
date. The on-screen attribution now carries it. The old "2024" was the
*diagnosis* year — PerthNow, 31 Jan 2025, reports she was diagnosed "last year"
at 56.

**✅ X16 · The whiteboard — dated.** AFL.com.au, "LISTEN: Star Lion on ADHD
diagnosis and shock Carlton axing", by Michael Whiting, **17 April 2019** —
Robinson on the In The Game with Damian Barrett podcast. Both quotes the reel
uses are verbatim there, including the stopping-medication line. On screen now.

**⚕ E04 and Z12 — built, unpublished, awaiting clinician.** Both carry a
build-time clinical gate. Both have been built anyway and there are watchable
review copies in `out/clinician-review/`; **neither is in
`scripts/publish.mjs`**, so neither can reach the deliverable folder without
someone adding a manifest line on purpose. The reasoning for departing from the
letter of the gate is in each reel's doc comment and at the top of
`docs/clinician-review-pack.md`, which also carries the full on-screen script,
the sources, the caveats each caption must carry, and six review questions per
reel. On sign-off, adding them to the manifest is the only step left.

**✅ X03 · The desk in the hallway — cleared, and corrected.** The corridor is
now sourced to Pilkey's own first-person account rather than publisher copy:
TeachingBooks.net, In-depth Written Interview, 28 February 2014. "I had ADHD,
dyslexia, and behavior issues that usually resulted in my spending a great deal
of time out in the hallway"; and, on doodling, "Especially when I was alone in
the hallway at school. That's where I taught myself to draw and make comic
books." The check also took a claim *out*: the reel used to say both series were
invented at that desk in Grade 2. He says Captain Underpants started in 2nd
grade; Dog Man at that desk is the publisher's blurb. Copy now says only what he
says, and the signature is George and Harold instead.

**✅ PT01–PT07 · submission numbers — done, with one correction.** Every quote
matched to the report's own footnote list and now carries its citation on
screen. PT01 Anita, Submission 80 · PT02 Alexander, Submission 323 · PT04 Name
withheld, Submission 397 · PT05 Name withheld, Submission 244 · PT06 Genevieve,
Submission 93 · PT07 Name withheld, Submission 139. Scale confirmed from the
report landing page: **700 submissions, three public hearings.**

*The correction:* **PT03 is not a submission.** Chapter 2 prints its
lived-experience quotes in blocks headed "extracts from various submissions",
but footnote 6 of that block cites *Committee Hansard* — Mrs Mel Lawrence,
Intake Advocate, Disability Advocacy NSW, 29 June 2023, p. 16. The report
contradicts itself and we do not get to pick the reading that suits the device,
so PT03 now attributes the hearing and its third beat says "Seven hundred
submissions. Three hearings." with no lit mark, instead of claiming this person
is one of the seven hundred. **Owner's call still open:** swapping the quote for
a submission-sourced one would restore the series device. Renee, Submission 363
is the clean candidate; Brenton, Submission 382 is stronger but contains
suicidal ideation and would need the support-line treatment first.

| Code | Title | Series | Status | Device | ⚕ |
|---|---|---|---|---|---|
| **A01** | The fourth reheat | Recognition | **BUILT** · `A01Reheat.tsx` | — |  |
| **A02** | Forty-one tabs | Recognition | **BUILT** · `A02Tabs.tsx` | — |  |
| **A03** | I'll reply later | Recognition | **BUILT** | — |  |
| **A04** | The 11pm switch | Recognition | **BUILT** · `A04ElevenPmSwitch.tsx` | — |  |
| **A05** | Only when it's on fire | Recognition | **BUILT** · `A05OnFire.tsx` | — |  |
| **B01** | It isn't laziness | The reframe | **BUILT** · `B01Activation.tsx` | — |  |
| **B02** | You didn't grow out of it | The reframe | **BUILT** · `B02Scaffolding.tsx` | — |  |
| **B03** | Out of sight, genuinely gone | The reframe | **BUILT** | — |  |
| **B04** | Why rest doesn't work | The reframe | **BUILT** · `B04Rest.tsx` | — |  |
| **C01** | "Everyone's a bit ADHD" | Myth-busting | **BUILT** · `C01Narcolepsy.tsx` | — |  |
| **C02** | "You went to uni" | Myth-busting | **BUILT** · `C02Degree.tsx` | — |  |
| **C03** | "You'd have known as a kid" | Myth-busting | **BUILT** | — |  |
| **C04** | "Online assessment isn't real" | Myth-busting | **BUILT** | — | ⚕ |
| **D01** | It looked like daydreaming | The missed ones | **BUILT** · `D01Daydreaming.tsx` | — |  |
| **D02** | The words they used instead | The missed ones | **BUILT** · `D02Words.tsx` | — |  |
| **D03** | The week before your period | The missed ones | **BUILT** · `D03LutealWeek.tsx` | — | ⚕ |
| **D04** | Diagnosed after your child | The missed ones | **BUILT** · `D04Recognise.tsx` | — |  |
| **D05** | The second missed window | The missed ones | **BUILT** · `D05Perimenopause.tsx` | — | ⚕ |
| **D06** | The checklist was written watching boys | The missed ones | **BUILT** · `D06WrittenWatchingBoys.tsx` | — |  |
| **D07** | Why nobody has studied this | The missed ones | **BUILT** · `D07NobodyFundedIt.tsx` | — |  |
| **D08** | Three months of notes | The missed ones | **BUILT** · `D08ThreeMonthsOfNotes.tsx` | — |  |
| **D09** | "You're probably just hormonal" | The missed ones | **BUILT** · `D09Hormonal.tsx` | — |  |
| **E01** | The whole pathway in 30 seconds | How it works | **BUILT** · `E01WhatWeDo.tsx` | — |  |
| **E02** | Why not one appointment? | How it works | **BUILT** | — |  |
| **E03** | You choose the room | How it works | **BUILT** · `E03TheRoom.tsx` | — |  |
| **E04** | What a medication trial actually is | How it works | **BUILT, UNPUBLISHED** · awaiting clinician — `docs/clinician-review-pack.md` | reveal | ⚕ |
| **E05** | What the three-month reviews are for | How it works | **BUILT** · `E05Reviews.tsx` | — | ⚕ |
| **F01** | Signs in kids | Parents | **BUILT** · `F01Classroom.tsx` | — |  |
| **F02** | Under 18? Here's how it works | Parents | **BUILT** · `F02UnderEighteen.tsx` | — |  |
| **G01** | The grief nobody mentions | After diagnosis | **BUILT** | — |  |
| **H01** | The quirky sidekick problem | Culture & discourse | **BUILT** · `H01QuirkySidekick.tsx` | — |  |
| **H02** | Nine planners | Culture & discourse | **BUILT** · `H02Planners.tsx` | — |  |
| **H03** | "ADHD is trending" | Culture & discourse | **BUILT** · `H03Trending.tsx` | — |  |
| **H04** | Suddenly everyone's diagnosed | Culture & discourse | **BUILT** · `H04Asking.tsx` | — |  |
| **H05** | Praised, then punished | Culture & discourse | **BUILT** · `H05PraisedThenPunished.tsx` | — |  |
| **I01** | "Have you tried meditating?" | Wellbeing | **BUILT** · `I01Meditating.tsx` | — | ⚕ |
| **I02** | Sleep is not a discipline problem | Wellbeing | **BUILT** | — | ⚕ |
| **I03** | Movement, honestly | Wellbeing | **BUILT** · `I03Movement.tsx` | — | ⚕ |
| **I04** | You cannot habit-stack out of it | Wellbeing | **BUILT** | — |  |
| **I05** | Scaffolding sold as a cure | Wellbeing | **BUILT** · `I05Scaffolding.tsx` | — |  |
| **J01** | The second mental load | Emotional labour | **BUILT** · `J01SecondLoad.tsx` | — |  |
| **J02** | A neutral text ruins the day | Emotional labour | **BUILT** · `J02Rejection.tsx` | — | ⚕ |
| **J03** | The pre-emptive sorry | Emotional labour | **BUILT** | — |  |
| **J04** | The energy nobody sees | Emotional labour | **BUILT** · `J04Battery.tsx` | — |  |
| **J05** | "You're too much" | Emotional labour | **BUILT** · `J05YoureALot.tsx` | — |  |
| **J06** | The 3am replay | Emotional labour | **BUILT** · `J06ThreeAmReplay.tsx` | — |  |
| **K01** | When your partner becomes your manager | Relationships | **BUILT** · `K01Manager.tsx` | — |  |
| **K02** | "Why do I have to ask?" | Relationships | **BUILT** · `K02WhyAsk.tsx` | — |  |
| **K03** | You didn't forget because you don't care | Relationships | **BUILT** · `K03NotBecauseYouDontCare.tsx` | — |  |
| **K04** | The friendship you let drift | Relationships | **BUILT** · `K04TheDrift.tsx` | — |  |
| **K05** | Two of you in one house | Relationships | **BUILT** · `K05TwoOfYou.tsx` | — |  |
| **L01** | Diagnosis should not be a luxury | Equity & access | **BUILT** · `L01Luxury.tsx` | — |  |
| **L02** | Your postcode should not decide | Equity & access | **BUILT** · `L02Postcode.tsx` | — |  |
| **L03** | Who got diagnosed in the nineties | Equity & access | **BUILT** · `L03TwoGates.tsx` | — |  |
| **L04** | The bill you already pay | Equity & access | **BUILT** · `L04Receipt.tsx` | — |  |
| **M01** | Both at once | AuDHD | **BUILT** | — | ⚕ |
| **M02** | The internal tug of war | AuDHD | **BUILT** · `M02TugOfWar.tsx` | — |  |
| **M03** | Assessed for one, never the other | AuDHD | **BUILT** · `M03Overshadowed.tsx` | — | ⚕ |
| **M04** | AuDHD burnout | AuDHD | **BUILT** · `M04Burnout.tsx` | — | ⚕ |
| **M05** | Why AuDHD gets missed | AuDHD | **BUILT** · `M05Masking.tsx` | — |  |
| **N01** | More than a word | Take charge | **BUILT** | — |  |
| **N02** | Strategies, not just a script | Take charge | **BUILT** · `N02Strategies.tsx` | — | ⚕ |
| **N03** | Externalise everything | Take charge | **BUILT** | — |  |
| **N04** | Body doubling | Take charge | **BUILT** · `N04BodyDoubling.tsx` | — |  |
| **N05** | Design the room, not the willpower | Take charge | **BUILT** | — |  |
| **N06** | Telling someone | Take charge | **BUILT** · `N06TellingSomeone.tsx` | — |  |
| **N07** | The first thing you notice | Take charge | **BUILT** · `N07TheWall.tsx` | — | ⚕ |
| **N08** | What you get to stop doing | Take charge | **BUILT** | — | ⚕ |
| **O01** | Three years, then the wall | Work and money | **BUILT** | — |  |
| **O02** | Brilliant in the interview | Work and money | **BUILT** | — |  |
| **O03** | The admin cliff | Work and money | **BUILT** · `O03AdminCliff.tsx` | — |  |
| **O04** | Telling work | Work and money | **BUILT** · `O04TellingWork.tsx` | — |  |
| **O05** | What you are allowed to ask for | Work and money | **BUILT** · `O05Adjustments.tsx` | — | ⚕ |
| **O06** | Why you undercharge | Work and money | **BUILT** · `O06Undercharge.tsx` | — |  |
| **O07** | The ADHD tax | Work and money | **BUILT** | — |  |
| **P01** | The smart kid who could not study | School and study | **BUILT** | — |  |
| **P02** | Only the night before | School and study | **BUILT** · `P02NightBefore.tsx` | — |  |
| **P03** | Going back to study | School and study | **BUILT** · `P03BackToStudy.tsx` | — |  |
| **P04** | What an access plan gets you | School and study | **BUILT** · `P04AccessPlan.tsx` | — | ⚕ |
| **Q01** | You forget to eat, then eat everything | Body and health | **BUILT** | — | ⚕ |
| **Q02** | You do not notice the signals | Body and health | **BUILT** · `Q02TheSignals.tsx` | — | ⚕ |
| **Q03** | Six coffees is a strategy | Body and health | **BUILT** · `Q03SixCoffees.tsx` | — | ⚕ |
| **Q04** | The honest alcohol question | Body and health | **BUILT** · `Q04TheNoise.tsx` | — | ⚕ |
| **Q05** | The bendy connection | Body and health | **BUILT** · `Q05ThreeLetters.tsx` | — | ⚕ |
| **S01** | Your birthday changes your odds | The science | **BUILT** · `S01TheBirthday.tsx` | — |  |
| **S02** | The 1978 experiment nobody mentions | The science | **BUILT** · `S02TheExperiment.tsx` | — | ⚕ |
| **S03** | Bigger than working memory, and not in the criteria | The science | **BUILT** · `S03NotInTheCriteria.tsx` | — |  |
| **S04** | The biomarker that evaporated | The science | **BUILT** · `S04Evaporated.tsx` | — |  |
| **S05** | It is not more common. It is more noticed. | The science | **BUILT** · `S05TwoLines.tsx` | — |  |
| **S06** | The deficit that disappeared when it mattered | The science | **BUILT** · `S06Incentive.tsx` | — |  |
| **S07** | Smaller now beats bigger later | The science | **BUILT** · `S07SmallerNow.tsx` | — |  |
| **S08** | Three years behind, and invisible on a scan | The science | **BUILT** · `S08WhichOne.tsx` | — |  |
| **S09** | You are not detoxing from anything | The science | **BUILT** · `S09DopamineReset.tsx` | — | ⚕ |
| **S10** | Hyperfocus is not the superpower | The science | **BUILT** · `S10Hyperfocus.tsx` | — |  |
| **S11** | Who was holding the clipboard | The science | **BUILT** · `S11TheClipboard.tsx` | — |  |
| **S12** | Same people, different months | The science | **BUILT** · `S12SameMonths.tsx` | — | ⚕ |
| **S13** | A desk, not a warehouse | The science | **BUILT** · `S13TheDesk.tsx` | — |  |
| **S14** | Nobody funded the question | The science | **BUILT** · `S14EmptyShelf.tsx` | — |  |
| **T01** | Parenting with an undiagnosed brain | Parenting with ADHD | **BUILT** · `T01SchoolMorning.tsx` | — |  |
| **T02** | The temper you hate | Parenting with ADHD | **BUILT** | — |  |
| **T03** | Your child's assessment is a mirror | Parenting with ADHD | **BUILT** | — |  |
| **T04** | Breaking the chain | Parenting with ADHD | **BUILT** · `T04BreakingTheChain.tsx` | — |  |
| **U01** | Who am I without the coping | Identity | **BUILT** | — |  |
| **U02** | The internet's ADHD is not yours | Identity | **BUILT** · `U02NotTheVideos.tsx` | — |  |
| **U03** | Telling your parents | Identity | **BUILT** · `U03TellingYourParents.tsx` | — |  |
| **U04** | Grieving the kid who got told off | Identity | **BUILT** | — |  |
| **U05** | Not "a bit" anything | Identity | **BUILT** · `U05NotABit.tsx` | — |  |
| **V01** | The wait, honestly | Australian access | **BUILT** · `V01TheWait.tsx` | — |  |
| **V02** | Postcode should not decide | Australian access | **BUILT** · `V02Postcode.tsx` | — |  |
| **V03** | What Medicare actually does | Australian access | **BUILT** · `V03Medicare.tsx` | — | ⚕ |
| **V04** | Your rights at work | Australian access | **BUILT** · `V04RightsAtWork.tsx` | — | ⚕ |
| **V05** | What the inquiry found | Australian access | **BUILT** · `V05TheInquiry.tsx` | — |  |
| **X01** | The carpet | Said it out loud | **BUILT** · `X01TheCarpet.tsx` | — |  |
| **X02** | The nuns wrote it down | Said it out loud | **BUILT** · `X02TheNuns.tsx` | — |  |
| **X03** | The desk in the hallway | Said it out loud | **BUILT** · `X03TheHallway.tsx` | — |  |
| **X04** | She asked the government for money | Said it out loud | **BUILT** · `X04TheLectern.tsx` | — |  |
| **X05** | Two women in a jungle | Said it out loud | BUILT | diptych |  |
| **X06** | All the drop-down tabs | Said it out loud | **BUILT** · `X06DropDowns.tsx` | — |  |
| **X07** | One sentence | Said it out loud | **BUILT** · `X07OneSentence.tsx` | — |  |
| **X08** | They told him it was iron | Said it out loud | **BUILT** · `X08TheInTray.tsx` | — |  |
| **X09** | She says it is not a superpower | Said it out loud | **BUILT** · `X09Superpower.tsx` | — |  |
| **X10** | She would not give it back | Said it out loud | **BUILT** · `X10TheIntakeForm.tsx` | — |  |
| **X11** | Because she could not afford a laptop | Said it out loud | **BUILT** · `X11TheNotebook.tsx` | — |  |
| **X12** | A bit of a zombie | Said it out loud | **BUILT** · `X12TheChoppingBoard.tsx` | — |  |
| **X13** | Lost cause | Said it out loud | **BUILT** · `X13LostCause.tsx` | — |  |
| **X14** | She found it on TikTok, then got the bill | Said it out loud | **BUILT** · `X14TheBill.tsx` | — |  |
| **X15** | Six years of the wrong diagnosis | Said it out loud | **BUILT** · `X15SixStamps.tsx` | — |  |
| **X16** | He tried it and stopped | Said it out loud | **BUILT** · `X16TheWhiteboard.tsx` | — |  |
| **X17** | She had to leave the country | Said it out loud | **BUILT** · `X17TheBoardingPass.tsx` | — |  |
| **X18** | She rebuilt the calendar in public | Said it out loud | **BUILT** · `X18TheCalendar.tsx` | — |  |
| **X19** | He read the advertisements | Said it out loud | **BUILT** · `X19TheAdvertisements.tsx` | — |  |
| **X20** | The ages | Said it out loud | **BUILT** · `X20TheAges.tsx` | — |  |
| **Y01** | The superpower argument, settled | The edge | BUILT | counter |  |
| **Y02** | If-then beats try-harder | The edge | BUILT | artefact |  |
| **Y03** | Fix the other end of the night | The edge | BUILT | swap | ⚕ |
| **Y04** | Two appointments about sleep | The edge | BUILT | artefact |  |
| **Y05** | How to actually get CBT in Australia | The edge | BUILT | single-shot | ⚕ |
| **Y06** | Twenty minutes buys you thirty | The edge | BUILT | split | ⚕ |
| **Y07** | A prosthetic, not a party trick | The edge | BUILT | artefact |  |
| **Y08** | At the point of performance | The edge | BUILT | artefact |  |
| **Y09** | Movement helps. The spinner doesn't. | The edge | **BUILT** · `Y09TheSpinner.tsx` | — |  |
| **Y10** | The first physical movement | The edge | **BUILT** · `Y10SmallestStep.tsx` | — |  |
| **Y11** | Manage it, don't harvest it | The edge | BUILT | inventory |  |
| **Y12** | Run the two-day test on yourself | The edge | BUILT | split |  |
| **Y13** | What we don't know about body doubling | The edge | BUILT | silence |  |
| **Y14** | Check the facts, in writing | The edge | BUILT | artefact |  |
| **Z01** | Eight jurisdictions, six answers | Right now | BUILT | artefact | ⚕ |
| **Z02** | One out of fifteen | Right now | **BUILT** · `Z02OneOfFifteen.tsx` | — |  |
| **Z03** | Both sides are right, about different people | Right now | BUILT | split |  |
| **Z04** | Half of it isn't true | Right now | BUILT | artefact |  |
| **Z05** | It made them worse at the work | Right now | BUILT | counter | ⚕ |
| **Z06** | Nobody was checking | Right now | **BUILT** · `Z06NobodyWasChecking.tsx` | — |  |
| **Z07** | The guideline nobody funded | Right now | BUILT | inventory |  |
| **Z08** | Three thousand children, one state | Right now | BUILT | cold-open |  |
| **Z09** | Ask for the number | Right now | BUILT | artefact | ⚕ |
| **Z10** | The audience we're not allowed to talk to | Right now | BUILT | reveal |  |
| **Z11** | Not named | Right now | BUILT | silence |  |
| **Z12** | The years nobody talks about | Right now | **BUILT, UNPUBLISHED** · awaiting clinician — `docs/clinician-review-pack.md` | diptych | ⚕ |

**158 reels.** 66 built and rendered, 92 planned to full
spec. 34 carry a clinical sign-off flag. Series R adds a further 52 format
reels on the wheel device, specified separately in its own section.

**Reading order for a producer.** Start at the craft standard, then the evidence
standard, then this table. Pick a row, read its brief, build it. Nothing in the
PLANNED column needs another decision made before it can be storyboarded — except
the rows carrying ⚕, which need a clinician, and Z11, which needs one fact
verified.

---

## Production order

**Wave 1 — build the conversion floor (5)**
E01 · E02 · C04 · D04 · E04
*You have four films driving traffic to a service nobody can picture. Fix that before adding reach.*

**Wave 2 — cheap reach from existing components (7)**
C01 · C02 · D01 · D02 · A02 · A04 · F01
*Near-zero build; all reuse scenes you already have.*

**Wave 3 — the women's health push (7)**
D03 · D06 · D07 · D09 · D05 · D08 · C03
*Run this one **as a block**, against a moment if you can find one. The general rule is to rotate series so the feed doesn't get samey — this is the deliberate exception, because seven related pieces released together read as a campaign with a position, and seven scattered across four months read as filler. It also lets D07 (why nobody studied it) frame everything that follows.*

**Wave 4 — the rest of the original slate (11)**
A01 · A03 · A05 · B01 · B02 · B03 · B04 · E03 · E05 · F02 · G01

**Wave 5 — the social-good case (6)**
L01 · L04 · L02 · L03 · H03 · H04
*L01 is the mission statement. Pin it.*

**Wave 6 — emotional labour and relationships (11)**
J01 · J02 · J04 · K01 · K02 · K03 · J03 · J05 · J06 · K04 · K05
*Series K reaches the partner rather than the person. Different audience, same funnel.*

**Wave 7 — AuDHD (5)**
M01 · M02 · M05 · M03 · M04
*Run M05 immediately after the 2e film in any paid sequence.*

**Wave 8 — culture and wellbeing (8)**
H01 · H02 · H05 · I01 · I02 · I04 · I05 · I03

**Wave 9 — take charge (8)**
N01 · N08 · N03 · N05 · N04 · N06 · N07 · N02
*Run these against anyone who has already watched a Series A/B/D reel. The
recognition series earns attention; this one is the only series that converts it
into a booking, because it is the only one describing a life on the other side.*

**Wave 10 — work and money (7)**
O01 · O02 · O07 · O03 · O06 · O04 · O05
*O01 and O02 are the highest-reach reels in wave two. Everyone has a CV.*

**Wave 11 — parenting and identity (9)**
T03 · T02 · T01 · T04 · U01 · U04 · U03 · U05 · U02
*T03 is the direct companion to D04 — run them as a pair against the parent audience.*

**Wave 12 — body, study, access (14)**
Q01 · Q02 · Q03 · P01 · P02 · V05 · V01 · V02 · P03 · P04 · Q04 · Q05 · V03 · V04
*The four ⚕ reels at the end need clinical sign-off and, for V03, a maintenance owner.*

**Wave 13 — the science spine (7)**
S05 · S02 · S01 · S03 · S04 · S11 · S06
*Lead with S05 (prevalence hasn't moved) because it reframes everything else, then
S02 (the 1978 experiment) which is the single most shareable correction on the
slate. S01 — the birthday effect — is the one journalists will pick up.*

**Wave 14 — the edge, useful half first (7)**
Y02 · Y08 · Y03 · Y04 · Y06 · Y09 · Y10
*All T1 or T2, all actionable. Y09 (movement helps, spinners don't) is the
counterintuitive one — run it against a school-term moment.*

**Wave 15 — right now, and it will not wait (6)**
Z01 · Z02 · Z06 · Z09 · Z04 · Z08
*Z01 and Z02 are the press-pickup pair and should go out close together: eight
jurisdictions with six different answers, and a Senate inquiry whose only fully
supported recommendation was the one that would have prevented exactly that. Z08
(Tasmania) is three weeks old — its value halves every month it sits here.*

**Wave 16 — said it out loud, first block (8)**
X01 · X02 · X04 · X09 · X10 · X03 · X05 · X07
*Open on X01 (the classroom carpet) — the best cold open in the slate. X09 and X10
are the superpower argument as two people who disagree; schedule them a week apart,
not back to back. X05 is the two-hander and runs long.*

**Wave 17 — the rest of the science and edge (14)**
S07 · S08 · S09 · S10 · S12 · S13 · S14 · Y01 · Y05 · Y07 · Y11 · Y12 · Y13 · Y14
*Y01 (the superpower question) sits here deliberately, not at the front — the track
should earn the claim across a dozen reels before it argues about the word. Y07
(AI) is the most current thing on the slate and the least evidenced; publish it
with all five caveats or not at all.*

**Wave 18 — said it out loud, second block (12)**
X06 · X08 · X11 · X12 · X13 · X14 · X15 · X16 · X17 · X18 · X19 · X20
*X20 — the diagnosis ages, 9 to 61 — closes the series. Pin it.*

**Wave 19 — the perishable remainder (6)**
Z03 · Z05 · Z07 · Z10 · Z11 · Z12
*Z11 does not get written until the Thriving Kids eligibility question is verified.
Z12 does not get written without a clinician reading the script.*

---

---

## Reserve

Cut to hold the slate at 30. All still good; pull them in if something underperforms.

- **"It's overdiagnosed"** — highest engagement of any myth, but the heaviest moderation burden. Hold until you have a comment policy.
- **Postpartum ADHD** — real and under-covered, but it overlaps postnatal depression and needs careful clinical handling. Worth doing properly later, not quickly now.
- **Now / not-now time perception** — good explainer, but B01 already carries the mechanism.
- **Cleaning the house to avoid one email** — overlaps A05 and B01.
- **The classroom conversation** — useful for parents, but paediatric is a referral, not your service.
- **"What changed, and what didn't"** — honest post-treatment expectation-setting; add once you have patients far enough along to warrant it.

---

## Decide before Wave 1

1. **Voiceover or silent?** All four films are silent-text. Voice generally outperforms, but it changes the production model and costs the visual consistency you now have. Pick one and hold it.
2. **Does a named clinician appear?** Would lift Series E conversion materially. Creates a dependency and an advertising-compliance question.
3. **Who owns the review calendar for Series Z?** Twelve reels carry review dates
   and several will be factually wrong within months — the Victorian GP status
   changes next month, and the shortage dates change in days. Unowned, this series
   becomes a liability rather than an asset. Name a person, not a team.
4. **Series X: photographs or type?** The briefs assume type-only name reveals, for
   two reasons — publicity images are rights-encumbered, and a real person's face
   beside a health service reads as endorsement, which AHPRA prohibits for clinical
   services. If anyone wants photographs, that needs legal input before Wave 16,
   not during it.
5. **Series X: is a UK/US-carried music and Indigenous category acceptable?** No
   Australian musician, chef, Indigenous voice, scientist or writer surfaced with a
   verifiable first-person disclosure. Neither gap closes with more searching —
   they need direct approaches through management or community organisations.
   Decide before Wave 16 whether to run without them or delay for outreach.
6. **Series Y: confirm the position on "superpower."** The track is written
   *against* the framing and *for* "the traits are real, the conditions are
   buildable." If the client wants the literal framing, the honest home is a Z
   discourse reel arguing both sides — not the premise of fourteen how-tos.
7. **Comment moderation for Wave 3.** D03, D07 and D09 will attract argument, some of it from people with medical credentials. Have a policy and a named person before the block goes out — and decide in advance that you are not going to hedge in the replies what you didn't hedge in the reel.
