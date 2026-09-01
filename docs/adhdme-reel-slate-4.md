# ADHDme reel slate 4 — advocacy, community and lived evidence (60)

**Planned 1 September 2026,** from a teardown of `~/Downloads/ADHD reels recon/`
— 21 screenshots of three high-performing posts, with their engagement counts
visible. This slate is built on what those numbers actually say, not on what the
posts look like.

---

## What the recon shows

Three posts, all carousels, all typographic, no faces and no talking head.

| Post | Likes | Comments | Reposts | **Sends** | Sends ÷ likes |
|---|---|---|---|---|---|
| @myadhdtherapist · "Hyperactivity doesn't always look like hyperactivity" (6) | 2,206 | 61 | 144 | 743 | 0.34 |
| @myadhdtherapist · "Hills I will die on as an ADHD therapist" (7) | 338 | 30 | 21 | 43 | 0.13 |
| @calmadhdparenting · "The sleep pattern 87% of people with ADHD don't realise they have" (10) | 1,250 | 117 | 23 | **1,126** | **0.90** |

Read that last row again. **Sends almost equal likes.** Per
`docs/adhdme-performance-spec.md`, sends per reach is the most heavily weighted
distribution signal there is — three to five times a like. On that measure the
third post outperforms the first by a factor of about three despite having half
the likes.

And it is the *least* beautiful of the three. The serif one is better designed.
The one that travels is the one that looks like a document: running heads,
`03 / 10` page numbers, body copy at length, boxed callouts. It reads as
reference material. People send reference material.

That is the finding this slate is built on, and it cuts against our instincts.

### The seven mechanisms

**1 · The claim is about the reader's life, not about the condition.** "The
sleep pattern that 87% of people with ADHD don't realise they have" promises the
reader something about *themselves* within one line. Compare our own hooks,
which are mostly about a fact, a system or a correction. We have 246 reels and
very few of them say *here is a thing you do, and here is what it means*.

**2 · Exculpation is the payload.** Every one of these posts lands on a
two-clause sentence where the second clause removes blame:

> "Your capacity ran out, your love didn't."
> "That's emotional dysregulation, not you being dramatic."
> "You were not bad at sleeping. You had a brain that was never given the right conditions."
> "You don't disappear because you don't care."

It is the same sentence shape every time, and it is the most repeated device in
the entire set. It is also the thing a person forwards to someone who has been
blaming them — which is the send.

**3 · Named, numbered patterns.** "Pattern 1 — Delayed Sleep Phase. The night
owl who cannot switch off." Naming a thing that had no name is the product. The
number implies a set, and a set implies the reader should check the others.

**4 · Recognition and remedy, paired on one slide.** The engine of the
high-send post is two boxes:

> ✗ **WHAT THIS LOOKS LIKE** (red) — "Starts a task at 10pm that was impossible
> at 2pm. Cannot stop. Best work between midnight and 3am. Pays for it for two
> days afterward."
>
> ✓ **WHAT HELPS** (green) — "Hard stop alarm at 10pm — non-negotiable.
> Wind-down task engaging enough to replace the trigger but low enough to allow
> transition."

The red box earns the send. The green box earns the save. Both on the same
slide, so one scroll gets both.

**5 · Specific behaviour beats symptom category.** Not "sleep problems" —
"*has been called a night owl their entire life, and never knew it was ADHD*".
Not "emotional dysregulation" — "*your body reacts before your brain has the
words*". The specificity is what produces recognition.

**6 · Length is not the enemy.** The 10-slide post has more words on slide five
than most of our reels have in total, and it is the one that travelled. Density
signals that somebody did the work.

**7 · An explicit instruction, every time.** "Save this. You're not alone."
"Comment 'ADHD' — I'll send the eBook directly." Those 117 comments are the
instruction working. We added send lines to twenty reels on 1 September; this
confirms the decision.

### What we deliberately do not copy

**The 87%.** It is a precise-looking number carrying persuasive weight with
nothing visible behind it, and it appears in the hook, the body and the caption.
We are a clinician directory. A fabricated statistic is a different category of
risk for us than for a coaching account, and it hands every sceptic the thing
they are looking for. Every mechanism above works without it: *most*, *the
majority*, *almost everyone we hear from*, or a real figure.

**The dosing.** "Low-dose melatonin (0.5–1mg) 2 hours before desired sleep time.
Always discuss with your doctor." That hedge does not do what it looks like it
does. Anything of that shape is a **⚕** wall for us, not a caption.

**The lead magnet.** "Comment ADHD — I'll send the eBook directly" is a funnel,
and SC15 is a reel we published on 1 September criticising exactly that shape.
We use the same *mechanic* — an instruction — pointed at a person rather than at
a mailing list.

---

## The three blocks

| Block | Reels | Codes | Job |
|---|---|---|---|
| **Advocacy** | 20 | AD01–AD20 | Turn agreement into one specific act |
| **Community experiences** | 20 | CM01–CM20 | The collective, and the removal of blame |
| **Lived evidence signals** | 20 | LE01–LE20 | The pattern you live and never counted as evidence |

Three new two-character codes. `scripts/publish.mjs` needs three lines in the
`SERIES` map:

```js
AD: "advocacy",
CM: "in-common",
LE: "lived-evidence",
```

`CM` is filed as **in-common** rather than "community", because "community
experiences" as a folder name reads like a consultation report and these are the
opposite of that.

### Two new devices, and one copy rule

**`device: pattern-card`** — new, and it needs a shared component before the LE
block can be built. Two stacked panels: the ✗ panel in `T.ember` on a tinted
ground, the ✓ panel in a green we do not currently have in `theme.ts` and will
need to derive and run through `contrast-audit.mjs`. Without this component
every LE reel is bespoke and the block will drift.

**`device: ledger`** — new, for AD. A running tally that does not resolve:
recommendations against funding, asks against answers. The point is the gap
staying open on screen.

**The exculpation rule, which is copy not device.** Every CM reel ends on two
clauses where the second removes blame, and the second clause is the last thing
on screen. It is not a sub, it is the payoff. `Copy.tsx` already has `Payoff`;
this is a constraint on what goes in it, and it belongs in the reel's doc
comment so it survives editing.

### Gates

Carried over: **⚕** clinical sign-off · **⛔** blocked pending verification ·
**▲** community sign-off · **[sourced]** / **[needs sourcing]**.

**New: ✎ lived-evidence sourcing.** A reel marked ✎ describes a pattern of
behaviour. It must be built from something real — a published qualitative study,
the Senate submissions, or our own comments with permission — and never from
what sounds right. The failure mode is inventing a relatable symptom, which is
how the category filled up with nonsense in the first place. **✎ is not
satisfied by "this is obviously true".**

---

## Block one · AD — Advocacy (AD01–AD20)

Everything here converts agreement into one act small enough to finish. The
existing library is good at making people angry and bad at telling them where to
put it. SC21 does one version of this in twelve seconds; this block is the rest.

**The rule for the whole block: one ask per reel, and it must be completable on
a phone in under five minutes.** Any reel that ends in "get involved" is cut.

**AD01 · Fifteen recommendations, one funded** — 24s · *device: ledger* · **[needs sourcing]**
The Senate inquiry's recommendations as a standing tally that never closes. The
device is the gap, not the number, so the count must be checked and dated before
build and re-checked every budget.

**AD02 · What "supported in principle" means** — 20s · *device: swap* · **[needs sourcing]**
Two words swap and the sentence keeps its shape. It is the most common response
in the government reply and almost nobody knows it commits to nothing.

**AD03 · The submission you can still read** — 22s · *device: artefact* · **[sourced]**
Hundreds of people wrote to the inquiry and the documents are public. One page,
on screen, scrolling. Ends on how to find your own state's.

**AD04 · Ninety seconds, one email** — 22s · *device: single-shot* · **[sourced by design]**
The email composed in real time, unedited, one take. The point is the length. A
viewer should finish the reel believing this is smaller than they thought.

**AD05 · Where your letter actually lands** — 20s · *device: reveal* · **[needs sourcing]**
The path from an electorate inbox to a departmental brief. Demystifying it is
the reel; the turn is that volume on one topic is the thing that moves.

**AD06 · The number they will ask you for** — 22s · *device: counter* · **[needs sourcing]**
Every advocacy conversation ends with "how many people in my electorate?"
Knowing the prevalence figure and how to scale it to a seat is the ask that
makes the ask work.

**AD07 · A good ask and a bad ask** — 20s · *device: split* · **[sourced by design]**
Same person, same issue, two letters. The left one is a feeling. The right one
names a recommendation, a number and a date. Nothing else differs.

**AD08 · Three years since the inquiry** — 24s · *device: counter* · **[needs sourcing]**
A clock that has been running since the report was tabled. Update the constant,
never the reel. Carries a review-by date in the doc comment.

**AD09 · Awareness is not the bottleneck** — 20s · *device: counter* · **[sourced by design]**
The advocacy version of SC23. Awareness went up; the supply of assessors did
not. Cross-reference SC23 so the two do not repeat each other's copy.

**AD10 · Say it in the room, not the comments** — 22s · *device: single-shot*
One sentence to say at a practice, a school meeting or an HR review, and the
observation that it lands harder there than anywhere online. Deliberately
anti-engagement, which is why it will be sent rather than liked.

**AD11 · The consultation closing this month** — 20s · *device: artefact* · **⛔ perishable**
Only built when one is genuinely open, and unpublished when it closes. Needs a
standing check, not a build. **Do not make this evergreen** — a dead link in an
advocacy reel is worse than no reel.

**AD12 · How a guideline gets funded** — 24s · *device: reveal* · **[needs sourcing]**
The AADPA guideline exists and is endorsed. Endorsement is not implementation
and implementation is not funding. Three steps, drawn once.

**AD13 · What we are asking for, on one page** — 22s · *device: artefact*
ADHDme's own position, stated plainly enough to be argued with. If we cannot fit
it on one page we do not have one.

**AD14 · The petition problem** — 20s · *device: reverse* · **[sourced by design]**
Signing is the least effective thing on the list and it feels like the most.
Runs the ladder backwards, cheapest-feeling to most effective.

**AD15 · Your experience is admissible** — 24s · *device: inventory* · ✎
Inquiries take lived experience as evidence and most people do not know that. A
list of what a useful submission contains. Needs the submission guidance read
properly, not summarised from memory.

**AD16 · What to send a journalist** — 22s · *device: artefact* · **[sourced by design]**
Three numbers, one contact, one document. Pairs with idea 99 in the performance
spec, which was aimed at reporters directly; this is aimed at the reader who
knows one.

**AD17 · The meeting you are allowed to ask for** — 20s · *device: single-shot*
Electorate offices take meetings and almost nobody books one. What to say when
you call, in nine words.

**AD18 · Who else is already asking** — 20s · *device: inventory* · **[needs sourcing]**
The colleges, the advocacy bodies, the professional groups. The turn is that
they mostly agree, which makes the absence of movement the story.

**AD19 · The thing we will not co-sign** — 22s · *device: split*
Where ADHDme declines to join a campaign, and why. Idea 98 in the performance
spec. Refusing publicly is the most credibility we can buy in twenty seconds.

**AD20 · The win nobody reported** — 22s · *device: reveal* · **[needs sourcing]**
Something that did change, stated without spin. A block that only ever describes
failure teaches people it is hopeless, and hopeless does not advocate.

---

## Block two · CM — In common (CM01–CM20)

The "You Are Not a Bad ___" engine, which is the most transferable thing in the
recon. Ten of these are that sentence; the other ten are the collective — what a
lot of people said, which is a different and rarer kind of evidence.

**Every reel in this block ends on two clauses, and the second removes blame.**
See the copy rule above. The line goes in `Payoff` and nothing follows it.

**CM01 · You are not a bad friend** — 20s · *device: diptych* · ✎
Overwhelm creates the distance and shame keeps you there. The strongest single
idea in the recon and the one most people will recognise instantly. **Build this
first** — it is the block's proof.

**CM02 · You are not a bad partner** — 20s · *device: diptych* · ✎
All day spent managing needs, and by bedtime one more person needing something
is impossible. Cross-reference K01, which covers the same house from the other
side.

**CM03 · You are not a bad parent** — 20s · *device: diptych* · ✎ ⚕
Capacity ran out; love did not. ⚕ because parental guilt is the place this
category does the most damage when it gets the tone wrong.

**CM04 · You are not a bad employee** — 20s · *device: diptych*
The performance review version. Pairs with O02 and R34, which have the facts;
this one has the absolution.

**CM05 · You are not bad at resting** — 20s · *device: diptych* · ✎
Sitting still while the inside is at full speed is not rest and it is not
laziness. Cross-reference B04 and TR04.

**CM06 · You are not "too sensitive"** — 20s · *device: diptych* · ⚕ ✎
Emotions at full volume before the words arrive. ⚕ because the boundary with
other conditions matters here and the reel must not draw it wrongly.

**CM07 · You are not ungrateful** — 20s · *device: diptych* · ✎
The gap between knowing you are lucky and being unable to feel it. Rarely said
out loud, which is exactly why it gets sent.

**CM08 · You are not flaky** — 20s · *device: diptych* · ✎
Cancelling is a capacity event, not a character one. Cross-reference the adult
film's Cancelling scene so the copy does not collide.

**CM09 · You are not a bad sibling** — 20s · *device: diptych* · ✎
Two people, same family, one of them holding the calendar. Very little exists on
this anywhere.

**CM10 · You are not a difficult patient** — 20s · *device: diptych* · ✎
Asking twice, forgetting the form, missing the call-back. The reel that a person
sends to themselves before an appointment.

**CM11 · The group chat you went quiet in** — 22s · *device: artefact* · ✎
One thread, months of gaps, nobody angry. The turn is that the other people
mostly did not notice, and the shame was doing all the work.

**CM12 · What five hundred of you said about mornings** — 24s · *device: inventory* · ✎
Our own comments, aggregated with permission, as evidence. This is the format
the recon does not have and we can: a real n, from real people, counted.
**Needs a consent process built before the reel** — see the note below.

**CM13 · The thing nobody says at the school gate** — 22s · *device: single-shot* · ✎
Parents of diagnosed kids, saying the quiet part. Cross-reference F04.

**CM14 · The one word you all used** — 20s · *device: reveal* · ✎
A single word that recurs across hundreds of messages. Only build it if a word
genuinely does recur; if it does not, cut the reel rather than pick one.

**CM15 · The apology you pre-write** — 20s · *device: artefact* · ✎
The message drafted before the mistake happens. Almost universal, almost never
described.

**CM16 · The friend who waited** — 22s · *device: single-shot*
The other side of CM01, told by the person who did not get the reply and stayed
anyway. The most generous reel on the slate and the one most likely to be sent
*to* someone rather than about them.

**CM17 · Two people, same house, same week** — 22s · *device: split* · ✎
Both have ADHD, both are managing, neither can see the other doing it.
Cross-reference K05.

**CM18 · What we got wrong, and who told us** — 22s · *device: reverse*
Corrections we made because viewers pushed back, credited. Idea 87 in the
performance spec, in its community form. Costs nothing and buys everything.

**CM19 · The comment we could not stop thinking about** — 20s · *device: silence* · ✎ ⚕
One comment, on screen, held. No commentary. ⚕ and a permission requirement —
and if the person changes their mind at any point the reel comes down, which
must be written into the doc comment as an instruction, not a promise.

**CM20 · The reel you all sent to one person** — 20s · *device: reveal*
Whichever reel has the highest send ratio, named, with what people said when
they sent it. Only buildable once we have the data. Depends on the measurement
in the performance spec actually being run.

### The consent problem, which is a build blocker

CM12, CM14, CM19 and CM20 use what real people wrote to us. **None of them can
be built on the assumption that a public comment is a licence.** Before any of
the four is built we need: an opt-in that is asked for in the open, a record of
who said yes, a default of paraphrase over quotation, and a standing takedown
path that does not require anyone to explain themselves.

That is a piece of process, not a piece of design, and it does not exist yet. If
it is not built, these four are cut — the block still has sixteen.

---

## Block three · LE — Lived evidence signals (LE01–LE20)

The direct analogue of the highest-performing post in the recon, and the largest
hole in our library. Each reel names one pattern, describes it as behaviour
rather than as a symptom, shows what it looks like and what helps, and ends on
the exculpation line.

**All twenty use `device: pattern-card`, which does not exist yet.** Build the
component first. Building these bespoke will produce twenty slightly different
reels and destroy the thing that makes a numbered set work.

**The ✎ gate applies to the whole block without exception.** These are claims
about how people behave. Inventing a relatable-sounding pattern is the single
easiest way to do real damage here, and it is what most of the category does.

**LE01 · The brain that starts at 10pm** — 22s · *device: pattern-card* · ✎
The second wind that arrives exactly when it is least useful. Directly from the
recon; the strongest of the twenty. **Build this one first.**

**LE02 · Awake at 3am, fully alert** — 22s · *device: pattern-card* · ✎ ⚕
Not insomnia as tiredness — waking with the mind already running. ⚕ because the
"what helps" panel is the one most likely to drift into clinical advice.

**LE03 · Called a night owl your whole life** — 20s · *device: pattern-card* · ✎
Delayed phase described as a personality trait for thirty years. The
reinterpretation is the reel.

**LE04 · The shower you stood in for forty minutes** — 20s · *device: pattern-card* · ✎
Task-switching stall, in the most ordinary possible setting. Nobody counts this
as anything.

**LE05 · The message you answered in your head** — 20s · *device: pattern-card* · ✎
Fully composed, never sent, and then treated by you as though it was sent.
Pairs with A03 and CM01.

**LE06 · The podcast you cannot follow without a task** — 20s · *device: pattern-card* · ✎
Needing a second input to hold the first. Widely experienced, almost never
named, and it maps onto something real.

**LE07 · Four times down the same page** — 20s · *device: pattern-card* · ✎
Reading with the eyes and not the mind. Cross-reference P02.

**LE08 · The two hours before a deadline** — 22s · *device: pattern-card* · ✎
The only window in which the work is possible, and what it costs. Cross-reference
A05 — that reel has the reframe, this one has the pattern.

**LE09 · The name that goes mid-sentence** — 20s · *device: pattern-card* · ✎
Working-memory drop-out in conversation, and the strategies people already run
without realising.

**LE10 · Still, and not at rest** — 20s · *device: pattern-card* · ✎
Internal hyperactivity, straight from the recon's best-liked post. Body still,
brain doing laps. Cross-reference M02.

**LE11 · You did not hear the volume change** — 20s · *device: pattern-card* · ✎
Sensory load arriving as irritability, noticed only afterwards.

**LE12 · The compliment that will not land** — 20s · *device: pattern-card* · ✎ ⚕
Praise that slides off while criticism sticks for a decade. ⚕ — this is adjacent
to RSD, which J02 handles carefully and this must not undo.

**LE13 · The plan you made three times** — 20s · *device: pattern-card* · ✎
Re-planning as the substitute for starting. One of the most useful, because the
"what helps" panel is genuinely actionable.

**LE14 · You have not eaten and it is 3pm** — 20s · *device: pattern-card* · ✎ ⚕
Interoception, plainly. ⚕ because of the proximity to disordered eating, which
the reel must acknowledge and not stray into.

**LE15 · The queue that costs you the errand** — 20s · *device: pattern-card* · ✎
Abandoning the task at the last step. Specific, ordinary, never described.

**LE16 · The tab you cannot close** — 20s · *device: pattern-card* · ✎
Cross-reference A02 and X06, which already own the tab image. This one is about
why closing it feels like a loss, which neither covers.

**LE17 · The conversation you replay at 2am** — 22s · *device: pattern-card* · ✎ ⚕
Cross-reference J06, which has the reframe. This is the pattern version with a
"what helps" panel J06 does not have.

**LE18 · The receipt you kept for no reason** — 20s · *device: pattern-card* · ✎
Decision-deferral made physical. Light, and it will be sent by people who will
not send anything heavier.

**LE19 · The room you cleaned instead** — 20s · *device: pattern-card* · ✎
Productive avoidance, named without contempt. Cross-reference I04.

**LE20 · Does yours look like this?** — 24s · *device: inventory* · ✎
The set closer, taken directly from slide 6/6 of the recon's first post. Every
pattern in the block, listed, with the instruction to send it to the person who
has been calling it something else. **This is the block's send engine** and it
should be built last, once the other nineteen exist to point at.

---

## What this slate is actually betting on

The library is 246 reels and it is very good at one thing: being right about
facts, systems and corrections. The recon says the posts that travel furthest do
something we almost never do, which is tell a person something true about their
own Tuesday and then take the blame off them for it.

Those are not opposed. The 10-slide post that got 1,126 sends is *denser and
more technical* than most of our reels — it just points the technical content at
the reader's own behaviour and ends by exonerating them.

**Build order, if only part of this gets made:**

1. The `pattern-card` component and the green in `theme.ts`, through
   `contrast-audit.mjs`. Nothing in LE works without it.
2. **LE01**, **CM01**, **AD04**. One from each block, cheapest to prove.
3. The consent process, or cut CM12/CM14/CM19/CM20.
4. The rest of LE as a numbered set, then CM, then AD.

**What would make me wrong.** All three recon posts are from accounts with a
personal face and a first person. Ours has neither by design. If the exculpation
line only works in a voice with a person behind it, CM does not transfer and the
block will underperform quietly. LE01 and CM01 built early are the cheapest way
to find that out.
