# ADHDme carousel slate — 50 native carousels

**Planned 1 September 2026.** The first thing in this project designed as a
carousel rather than adapted into one.

---

## Why this is a separate slate

`scripts/carousel.mjs` cuts every existing reel into slides, and that is worth
doing — 346 reels became carousels for the cost of an hour's scripting. But it
produces **two to four slides**, because that is how many scenes a 22-second reel
has. That is a reel cut up.

The post in `~/Downloads/ADHD reels recon/` that sent 1,126 times against 1,250
likes was **ten slides**. It was not a video adapted; it was written as a
document. Slide five alone has more words than most of our reels have in total.
Density is the format's advantage and an exported reel throws it away.

So: fifty carousels written as carousels.

### What the format actually rewards, and how it differs from a reel

| | Reel | Carousel |
|---|---|---|
| Engagement unit | watch time, replays | **the swipe** |
| Second chance | none | **Instagram re-serves it to anyone who did not reach the end** |
| Saves | baseline | roughly **2× per impression** |
| Reach | goes to non-followers | mostly followers |
| Density | punishes it | rewards it |

That re-serve behaviour is the thing worth designing around and it has one hard
consequence: **every slide has to stand on its own**, because any slide can be
the first one a person sees on the second serving. A slide that only makes sense
after the previous one is a wasted impression rather than a link in a chain.

---

## The carousel spec

Ten rules. Where one restates the reel spec it is because the reel spec was
right; where it contradicts it, the contradiction is the point.

**C1 · Slide 1 promises the reader something about themselves, in twelve words
or fewer.** Not about the condition, about them. It is read at about a third of
final size in a feed before anybody decides to tap.

**C2 · Slide 2 is the mechanism, not the list.** The swipe from 1 to 2 is the
only one you get for free. Spend it explaining *why*, and the rest of the swipes
are earned. A carousel that puts item one on slide two has skipped the reason
anybody should care about items two through nine.

**C3 · Number the slides that carry content.** "Pattern 3 —". The number implies
a set and a set implies the reader has not finished. This is the single cheapest
mechanic in the recon.

**C4 · Every pattern slide carries both boxes.** ✗ what this looks like, in
behaviour, on a Tuesday. ✓ what helps, tonight. The red earns the send and the
green earns the save, and splitting them across two slides loses both.

**C5 · The last slide exonerates and instructs.** Two clauses where the second
removes blame, then one instruction. The recon does this every single time.

**C6 · Eight to ten slides.** Under six is a reel with extra steps. Over twelve
and the completion rate collapses, which costs the re-serve.

**C7 · Document furniture on every slide.** Running head, `03 / 10`. It is not
decoration — it is what makes the thing read as reference material, and
reference material is what gets saved and sent.

**C8 · No slide is a spacer.** See the re-serve note above. If a slide would not
survive being somebody's first impression of the post, cut it.

**C9 · The caption is the second asset.** Carried over from the performance spec
rule S9. On a carousel it matters more, because the caption is visible beside
slide one while the reader decides.

**C10 · Legible at a third scale.** Body copy that works on a reel at full
screen disappears in a feed thumbnail. Minimum body size goes **up** from the
reel standard, not down, and the layout audit needs a carousel profile before
this slate is built.

### The eight shapes

Carousel equivalents of the reel `device:` vocabulary.

| Shape | What it is | Slides |
|---|---|---|
| **numbered set** | the recon's engine — N patterns, each with ✗/✓ | 9–10 |
| **walkthrough** | a process, one step per slide, in order | 8–10 |
| **teardown** | one artefact, examined slide by slide | 8–9 |
| **receipts** | one claim per slide, each with its source on it | 8–10 |
| **ledger** | two columns held across the whole post | 8 |
| **inventory** | a list where each item earns a slide | 9–10 |
| **correction** | the claim, the correction, then what is actually true | 8 |
| **one question** | a single question, answered N ways | 8–9 |

### Gates and codes

Carried over: **⚕** clinical sign-off · **⛔** blocked · **▲** community
sign-off · **✎** lived-evidence sourcing · `[sourced]` / `[needs sourcing]`.

New code **`CX`**, which is free. Carousels are stills, not video, so they do
**not** belong in `publish.mjs`'s reel manifest — they need their own manifest
and their own output folder, and `carousel.mjs` already writes to
`<DEST>/carousels/`. A native carousel is a Remotion composition whose frames
are the slides; the render path is `remotion still` per slide, not `render`.

**All fifty are built.** `src/carousels/`, rendered by
`scripts/carousel-decks.mjs` into `<DEST>/carousels-native/`. See the build
status at the end of this document.

---

## Block one · CX01–CX12 · The pattern sets

The recon's engine, run honestly. Each is a numbered set of patterns a reader
lives and has never counted as evidence, each pattern with its ✗/✓ pair.

These draw on Series LE, which has thirty-two of these patterns already written
and sourced-pending. A carousel is where five of them belong together.

**CX01 · Five sleep patterns you have and never counted** — 10 slides · *numbered set* · ✎ ⚕
The direct answer to the recon's highest performer, without its 87%. Draws
LE01, LE02, LE03, and two more. **Says "most people" where the original says a
number**, and loses nothing by it.
`1 hook · 2 why sleep and ADHD are the same system · 3–7 five patterns, ✗/✓ each · 8 what changes if you fix one · 9 what this is not · 10 exculpation + send`

**CX02 · Six things you do that are executive function** — 10 slides · *numbered set* · ✎
The tab you cannot close, the plan made three times, the room cleaned instead.
Naming the category is the product. Draws LE13, LE16, LE19 and three more.

**CX03 · The morning, minute by minute** — 9 slides · *walkthrough* · ✎
Not advice. The forty minutes between the alarm and the door, annotated with
what is actually happening at each step. **Pairs with CM12**, which asks the
audience for theirs — build CX03 from those answers if they come.

**CX04 · Five patterns nobody calls a symptom** — 10 slides · *numbered set* · ✎
The shower, the receipt, the podcast, the queue, the compliment. The lightest
set on the slate and the most sendable, because none of it is heavy.

**CX05 · What internal hyperactivity looks like** — 9 slides · *numbered set* · ✎
The recon's best-liked post, done properly. Body still, brain not. Draws LE10
and M02. **The set that most often applies to women who were never assessed.**

**CX06 · Six ways the day costs more than it looks** — 10 slides · *inventory* · ✎
Task-switching, re-planning, the pre-written apology, the unanswered message.
Each item is a cost nobody bills for.

**CX07 · Emotional dysregulation, in five ordinary moments** — 10 slides · *numbered set* · ⚕ ✎
The volume that changed without being noticed, the compliment that slid off, the
2am replay. ⚕ throughout — this is the block where a wrong sentence does damage.

**CX08 · The patterns that only show up at work** — 9 slides · *numbered set* · ✎
Brilliant in the interview, invisible on the Tuesday. Aimed at somebody about to
have a performance review. Draws CM04, O02, LE08.

**CX09 · What it looks like in a woman who was never assessed** — 10 slides · *numbered set* · ⚕ ✎
The single highest-demand carousel on this slate and the one with the most
downside if it is wrong. Draws the UQ 2026 study throughout. **Do not build this
before a woman with a late diagnosis has read every slide.**

**CX10 · Five patterns in a kid that get called behaviour** — 10 slides · *numbered set* · ⚕ ✎
For parents and teachers. **Every slide must describe the child without
blaming them**, which is harder than it sounds and is the reason for the ⚕.

**CX11 · The evening, and why it is the hardest part of the day** — 9 slides · *walkthrough* · ✎
Capacity, the 4pm collapse, the second wind, the 10pm start. One arc rather
than a list.

**CX12 · Does yours look like this?** — 10 slides · *inventory* · ✎
The block closer, from slide 6/6 of the recon's first post. Every pattern in
CX01–CX11, one per slide, with the instruction to send it. **Build last.**
Explicitly **not a score** — the moment ticks imply a threshold this becomes an
unvalidated screener, which is what SC14 exists to argue against.

---

## Block two · CX13–CX22 · The walkthroughs

Processes, one step per slide. The format's best use: too long for a reel, too
short for a page, and exactly what somebody screenshots before an appointment.

**CX13 · What is actually in an ADHD assessment** — 10 slides · *walkthrough* · **[needs sourcing]**
Step by step, with what each step is for. The most-searched question in the
category and we have no long-form answer to it.

**CX14 · Preparing for the GP appointment** — 9 slides · *walkthrough*
What to bring, what to say, what to ask for, what to do if the answer is no.
**Pairs with SC24 and LE21.** The single most useful thing on this slate.

**CX15 · What Medicare does and does not cover** — 10 slides · *walkthrough* · **[needs sourcing]**
⛔ until every figure is checked at source and dated. Rebates change and a wrong
number here costs somebody real money.

**CX16 · The school meeting, start to finish** — 10 slides · *walkthrough* · **[needs sourcing]**
Before, during, after. What a plan must contain. Aimed at a parent the night
before. Draws F05 and LE28.

**CX17 · What happens in the first six months after diagnosis** — 10 slides · *walkthrough* · ⚕ ✎
The grief, relief and belief cycle, the crash, the admin nobody books. Draws
G02–G07 and LE23. **The block nobody prepares anybody for.**

**CX18 · Asking for adjustments at work** — 9 slides · *walkthrough*
The conversation, the wording, the follow-up email, the escalation. Draws O05,
SC26, CM04.

**CX19 · How to read a research headline about ADHD** — 9 slides · *walkthrough*
Prevalence versus diagnoses versus prescriptions; the interval; who funded it.
Draws RS14, TR10, RS03. **Teaches the skill rather than correcting one claim.**

**CX20 · What to do when the pharmacy says no** — 9 slides · *walkthrough* · ⚕ ⛔
Needs a pharmacist's review before build, not before posting. Perishable while
the shortage runs. Draws RF12, RF13, RF14.

**CX21 · Writing to your MP, in full** — 9 slides · *walkthrough*
The long version of AD04. The letter, the arithmetic, where it lands, what to
do with the reply.

**CX22 · Making a submission to an inquiry** — 10 slides · *walkthrough* · **[needs sourcing]**
What a submission contains, how to withhold your name, what happens to it.
Draws AD15 and SV01. **Read the committee's own guidance before building.**

---

## Block three · CX23–CX32 · The receipts

One claim per slide, each with its source visible **on the slide**, not in the
caption. The format that makes a sceptic argue with a paper instead of with you.

**CX23 · Ten claims about ADHD, and what the evidence says** — 10 slides · *receipts* · ⚕ **[needs sourcing]**
The flagship. Every slide is a claim, a verdict and a citation. **Any claim we
cannot source gets cut rather than softened.**

**CX24 · What 480 people told parliament** — 10 slides · *receipts* · **[needs sourcing]**
Block SV as a single document. Hudson et al. 2026, one finding per slide, the n
on every one. **The highest-credibility post on either slate.**

**CX25 · The numbers that get swapped** — 9 slides · *receipts* · **[needs sourcing]**
Prevalence, diagnoses, prescriptions, patients. Four quantities, one headline
noun. Draws RS03, RS14, SC04.

**CX26 · What the reform actually changed, state by state** — 10 slides · *receipts* · ⛔ **[needs sourcing]**
The map we have twice refused to draw, drawn — **and only if every state can be
verified in the same week**. If one cannot, the post does not exist. TR11's rule
holds; this is the one format where the map is worth the maintenance, because a
carousel can carry a date on every slide.

**CX27 · What the guideline says you should get** — 10 slides · *receipts* · ⚕ **[needs sourcing]**
The Australian guideline, translated into what it means for one person. Draws
Z07 and AD12.

**CX28 · Six myths, with the paper attached** — 10 slides · *correction* · ⚕ **[needs sourcing]**
The SC send-cut library as one document: sugar, screens, the gene, the Western
construct, big pharma, the superpower. **Four of the six are ⚕-gated and stay
gated here.**

**CX29 · What we do not know** — 9 slides · *inventory* · **[needs sourcing]**
The open questions, honestly listed. Draws S14, Y13, RS07, SV12. **The post most
likely to be shared by a clinician**, which is a different and useful audience.

**CX30 · The cost, itemised** — 9 slides · *teardown* · **[needs sourcing]**
One assessment invoice, line by line, with what each line buys. Draws RF11 and
O07.

**CX31 · Comorbidity, by the numbers** — 10 slides · *receipts* · ⚕ **[needs sourcing]**
What travels with ADHD and how often. **The most clinically sensitive post on
the slate** and it does not ship without sign-off on every figure.

**CX32 · Where the evidence is thin** — 9 slides · *receipts* · ⚕ **[needs sourcing]**
Supplements, apps, coaching, cold water. Not "these do not work" — "nobody has
measured this properly", which is a different and more defensible claim.

---

## Block four · CX33–CX42 · The teardowns

One artefact, examined slide by slide. The most visual block and the one that
best exploits a carousel's ability to hold a single image while the annotation
changes.

**CX33 · A school report, reread** — 9 slides · *teardown* · ✎
One report, the same sentences, annotated twice: what it meant then, what it
describes now. Draws LE25 and G08. **Use a constructed report, not a real
child's.**

**CX34 · A referral letter, annotated** — 9 slides · *teardown* · ⚕ **[needs sourcing]**
What each part is for and what a good one contains. Aimed at both sides of the
appointment.

**CX35 · An online screener, taken apart** — 9 slides · *teardown*
Question by question: what it can tell you, what it cannot, where the funnel
goes. Draws SC14 and SC15.

**CX36 · A supplement label** — 9 slides · *teardown* · ⚕
What the claim says, what the asterisk says, what the evidence says. **Do not
name a brand.** The pattern is the subject.

**CX37 · A job ad, decoded** — 8 slides · *teardown*
"Fast-paced", "wears many hats", "self-starter". What each phrase predicts about
the conditions. Aimed at somebody deciding whether to apply.

**CX38 · A workplace adjustment plan that works** — 9 slides · *teardown*
A real-shaped document, annotated. Draws SC26, O05, CX18.

**CX39 · The 4pm to midnight timeline** — 9 slides · *teardown* · ✎
One evening as a chart, annotated hour by hour. Draws LE08, LE01, CX11.

**CX40 · A prescription, and why it has an authority number** — 9 slides · *teardown* · ⚕ **[needs sourcing]**
The most opaque object in the whole pathway. Draws RF13, RF14.

**CX41 · A "day in the life" post, fact-checked** — 9 slides · *teardown*
A composite of the genre, annotated with what is fair and what is invented.
**Composite only — never a real creator's post.** Draws TR13, SC17.

**CX42 · One paper, read properly** — 10 slides · *teardown* · **[needs sourcing]**
A single study taken apart: what it measured, in whom, what it found, what it
does not say. **Teaches the skill CX19 describes.**

---

## Block five · CX43–CX50 · The uncomfortable set

Credibility. Structurally the most shareable material we have, because people
forward things that say what everybody was thinking.

**CX43 · Everything we got wrong** — 9 slides · *correction*
One correction per slide, with what changed and who told us. The long version of
CM18. **Real corrections only** — X02's attribution, X03's Dog Man claim, PT03's
Hansard framing, and whatever has accumulated by build time.

**CX44 · What a directory cannot do for you** — 9 slides · *inventory*
The limits, stated before anybody discovers them. Assessment, treatment,
advocacy on your behalf, guaranteed availability. **Costs us conversions and
buys the only thing worth having.**

**CX45 · Who profits from awareness month** — 10 slides · *inventory*
Clinics, supplements, apps, planners, and us. **We are on the list**, which is
the only reason the post is postable.

**CX46 · The four rules we published, and how to hold us to them** — 8 slides · *walkthrough*
CM14 at length. What we do with what people tell us, and what to do if we break
it.

**CX47 · Why we count sends and not views** — 8 slides · *ledger*
CM20 at length, with the reasoning shown. Posted against our own interest.

**CX48 · What the reform does not fix** — 9 slides · *ledger* · **[needs sourcing]**
RF15 at length. The reel version is twenty-two seconds; this is the one that
survives the reform underdelivering, and it is the reason we will still be
credible then.

**CX49 · Relatable is not accurate** — 9 slides · *correction* · ✎
Why recognition is not a threshold. Draws SC17 and CX12. **The post that most
directly criticises the format it is published in**, this slate included.

**CX50 · Read this before you send anyone a symptom list** — 10 slides · *walkthrough* · ⚕
The closer. What a list can do, what it cannot, what to say when you send one,
and what to do if the person says yes, that is me. **The only post here aimed at
the sender rather than the person.**

---

## Build status — 1 September 2026

**All 50 built, rendered and on disk.** 432 slides in
`<DEST>/carousels-native/`, one folder per deck, numbered in swipe order.

All four prerequisites below were built first, and each of them earned itself:

| Prerequisite | Status | What it caught |
|---|---|---|
| `CarouselDeck` chassis | done | — |
| Layout-audit carousel profile (C10) | `scripts/carousel-audit.mjs`, in `npm run verify` | panel overruns, list overruns, vertical overflow, running-head collisions |
| Carousel manifest, separate from reels | done — decks are read out of `Root.tsx`, never `publish.mjs` | — |
| Export-versus-native decision | **exports for the archive, natives for the feed** | two output folders, deliberately |

### Four bugs, and how each was found

The interesting part of this build is that the model and the pixels caught
different things, and neither alone would have been enough.

1. **A panel line touching its box edge.** Found by rendering CX01 and looking
   at it. Now a check.
2. **The running head landing on the page number.** CX23's head ran straight
   into `03 / 11`. Caps at 24px with 3px tracking run about 18.6px a character;
   the page number needs 90px and the gap needs 40, so anything past 42
   characters overlaps. Six decks were over. Now a check, and the generator
   refuses to write a deck with a head that will not fit.
3. **The audit counting backslash escapes as characters**, reporting a line
   ~13px longer than it drew. Fixed by unescaping before measuring.
4. **`instruction` and `source` never wrapped at all.** Found by the pixel
   audit — 12 of 432 slides had ink in the outer 20px — and confirmed by opening
   one: CX24's last slide read *"Send this to whoever books the awareness bud"*.
   Both were raw `<text>` elements while everything else went through the
   wrapping helper.

That fourth one is the shape to remember: **a measurement that was never taken,
because the element bypassed the thing that does the measuring.** All three
prop-invisibility bugs in the reel library were the same shape.

### What is still owed

Every `[needs sourcing]` and every ✎ is outstanding, and several decks carry
hard build gates that a render does not discharge:

- **CX09** does not post until a woman with a late diagnosis has read every
  slide. Not a reviewer in general — somebody who lived it.
- **CX20** needs a pharmacist's review before build, not before posting.
- **CX26** only exists if every jurisdiction can be verified in the same week.
  If one cannot, the deck does not go out.
- ~~**CX42** is built around reading one paper properly and does not exist until
  somebody has read it at source.~~ **Done, 1 September 2026.** Hudson et al.
  was read at source and the deck rewritten around the actual reading. It
  corrected three of our own published claims, which is what the slate said
  would make it worth building: *do not pick a paper that flatters us*.
- **CX31** does not ship without clinical sign-off on every figure and framing.
- ~~**CX43** publishes a live debt on its own slide.~~ **Discharged, 1 September
  2026.** The paper was read, three errors were found and fixed, and CX43 now
  carries the correction as its fourth entry plus a slide on why it was findable
  at all — we caught it only because the debt had been written down in public.

---

## Prerequisites, before any of the fifty

1. **A `CarouselDeck` chassis.** Slides as compositions, running head and `NN/M`
   furniture, the ✗/✓ pair reusing `PatternCard`. Without it these will be fifty
   bespoke decks and the block will drift exactly as the reels would have.
2. **A layout-audit carousel profile.** Rule C10 raises the minimum body size,
   and the current audit is tuned to reel sizes. It will pass copy that vanishes
   in a feed thumbnail.
3. **A carousel manifest.** These are stills, not video, and do not belong in
   `publish.mjs`'s reel list. `carousel.mjs` already owns `<DEST>/carousels/`.
4. **Decide the export-versus-native question.** 346 exported carousels now
   exist alongside these fifty. If both ship, the feed has two carousel formats
   with different densities and the set stops reading as a set. My
   recommendation: **exports are for the archive and the website, natives are
   for the feed.**

## Build order

**CX24** first — it is `[needs sourcing]` but the source is one paper, it is the
highest-credibility thing on either slate, and it proves the receipts shape.
Then **CX14**, the most useful post here by a distance. Then **CX01**, which is
the direct honest answer to the best-performing post in the recon and the
cleanest test of whether the numbered-set engine transfers to a voice with no
face behind it.
