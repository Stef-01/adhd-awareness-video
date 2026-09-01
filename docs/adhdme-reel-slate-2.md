# ADHDme reel slate 2 — the next forty

**Planned 31 August 2026.** Three new series, forty reels: research, popular
culture, and the argument happening on the feed right now.

Slate 1 is finished — 183 reels and 5 films built, rendered and published, with
two clinician-gated reels held back. This is what comes next and why.

---

## What this slate is for, and how it differs from the first

Slate 1 built the foundations: what ADHD is, who gets missed, how the pathway
works, what the science says, and who has said it out loud. It is largely
*durable* content. It will still be true in three years.

Slate 2 is **perishable on purpose**. Every reel here is pegged to something
that is happening now — a study published this year, a show airing this year, a
phrase that started trending this year. That has two consequences and both are
features:

1. **It earns reach the durable stuff cannot.** Nobody searches "what is
   executive function". Two hundred thousand people just watched a documentary
   called *The Great ADHD Myth?* and went looking for an answer.
2. **It expires.** Each reel below carries a review-by date. A slate that does
   not expire is a slate that is not actually about now.

**The voice does not change.** The first slate's whole advantage is that it does
not sound like ADHD content. It measures things, it states the uncomfortable
half, and it refuses the number it cannot source. That is worth more against
trending topics than against evergreen ones, because trending topics are where
everyone else is at their loosest.

### Series codes

A–Z are gone and `PT` is taken, so these are two-character like `PT`:

| Code | Series | Reels | Job |
|---|---|---|---|
| **RS** | The evidence desk | 14 | What the research actually found this year |
| **PC** | On screen | 12 | ADHD in culture — who is depicting it, and how |
| **TR** | The feed | 14 | The argument happening right now, answered properly |

`publish.mjs` needs three lines added to its `SERIES` map:
`RS: "the-evidence-desk"`, `PC: "on-screen"`, `TR: "the-feed"`.

### Evidence grading, carried over from Series S and Y

**T1** replicated and strong · **T2** promising, thin · **T3** contested ·
**T4** popular and unsupported · **⚕** clinical sign-off before publishing ·
**⛔** blocked pending verification.

### How grounded each reel is

Everything marked **[sourced]** below has a citation I verified on 31 August
2026, with a date. Everything marked **[needs sourcing]** is a good idea whose
evidence has not been checked yet — those get the full eight-field brief
treatment only after someone does the reading. **Do not build from this document
directly.** It is a plan; slate 1's brief standard is the build input.

---

## Series RS — The evidence desk (14)

The job: be the account that read the paper. Series S did the foundational
science; RS does *this year's*, including the parts that cut against us.

**RS01 · Nature cleared an issue** — 20s · T1 · *device: artefact* · **[sourced]**
**HOOK:** "A journal that publishes maybe four things a week about anything gave
ADHD a whole issue."
Nature Outlook: ADHD, 21 January 2026 — including "Six highlights from ADHD
research", "ADHD is on the rise, but why?", and "Why do women like me get
diagnosed with ADHD late?". The reel is not about any one finding. It is about
what it means when a journal of that weight decides the field is worth an issue.
**VISUAL:** A contents page, rendering line by line.
**DO NOT SAY:** that this settles anything. It is an index of open questions.

**RS02 · They moved the age** — 22s · T1 · *device: reveal* · **[sourced, primary]**
**HOOK:** "Part of the reason more people are diagnosed is that the rulebook
changed one number."
Read in full, 31 Aug 2026: Cortese S, "Incidence of ADHD Diagnoses on the
Rise—Good or Bad News?", *JAMA Network Open*, published 8 April 2026,
doi:10.1001/jamanetworkopen.2026.5784. **Open access, CC-BY** — quotable in full.
It is an invited commentary, not the primary study; cite it as such.

The primary study it discusses: **Cui et al., *JAMA Netw Open* 2026;9(4):e265775**
— linked administrative data, **more than 2.7 million** people aged 3–29 in
**British Columbia**, incidence of ADHD diagnoses rising 2003–2023, accelerating
after 2013 (DSM-5) and after COVID, **steepest post-pandemic rises among female
adolescents and young adults**.

The number: extending age-of-onset from 7 (DSM-IV) to 12 (DSM-5) was associated
with estimated prevalence going from **7.38% to 10.84%** (Vande Voort et al.,
*JAACAP* 2014). And the finding that makes this a reel rather than a statistic —
**youth with later onset did not differ from earlier-onset youth in symptom
severity or psychiatric comorbidity.** The extra people the criterion found were
just as unwell as the ones it already had.
**TURN:** The 7 becoming a 12, and then the two severity bars matching.
**DO NOT SAY** that the rise is explained by the criterion change. Cortese is
explicit that it was "among the factors".

**RS03 · Scripts are not people** — 20s · T1 · *device: counter* · **[sourced]**
**HOOK:** "Four point one million prescriptions. Five hundred and thirty
thousand patients."
AFR, 11 April 2026: 4.1m PBS scripts to 530,537 patients in 2023, against 3.2m
to 413,753 in 2022. ABC, 19 April 2026: adults filling ADHD prescriptions up
more than six-fold since 2017. A person on a monthly script generates twelve
data points a year. Every "explosion" headline picks the bigger number.
**VISUAL:** The two numbers, and the division between them.
**DO NOT SAY:** that the rise is *only* an artefact. It is not.

**RS04 · Ninety-seven and a half per cent** — 22s ⚕ · T2 · *device: inventory* · **[sourced]**
**HOOK:** "Almost every woman surveyed said menopause made it worse."
Osianlis et al., Monash University, 2026 — survey across hormonal life stages:
70.4% perceived worsening postpartum, **97.5% at menopause**. Australian
research, and the thing D03 only touched at one end of life.
**⚕ and a hard caveat on screen:** this is self-report and perception, not
measured symptom change, and a survey of people already engaged enough to answer
one. That is why the reel says "said" and not "were".
**REVIEW BY:** when a measured-outcome study lands.

**RS05 · Not a gene. Thousands, and a few big ones.** — 22s · T1 · *device: split* · **[sourced]**
Nature, Jan 2026: rare genetic variants conferring high risk and pointing at
neuronal biology, alongside the established highly-polygenic picture. Two
architectures at once — thousands of tiny effects, plus a small number of rare
large ones.
**DO NOT SAY:** "the ADHD gene". There isn't one and the reel exists to kill the
phrase.

**RS06 · Two networks, out of step** — 20s · T2 · *device: reveal* · **[sourced]**
Functional connectivity work in the Nature highlights: an imbalanced interplay
between higher-order and lower-order brain networks.
**DO NOT SAY** that this is a test, a scan you can get, or a diagnosis. Group
differences are not individual diagnostics — this is the S04 lesson again and
the reel should say so out loud.

**RS07 · Three types? Not yet.** — 22s · T3 · *device: counter* · **[needs sourcing]**
A 2026 study claiming three ADHD biotypes from brain scans circulated widely in
March. The reel is the pattern: subtype-from-scan claims arrive every few years,
get a press cycle, and do not replicate. Pairs with S04.
**NEEDS:** the actual paper, its n, and whether anyone has attempted replication.
Do not build on the press release.

**RS08 · Somebody finally built the map** — 24s · T1 · *device: artefact* · **[needs sourcing]**
February 2026 saw the largest ADHD evidence review to date, published with a
public-facing decision tool. The reel is the tool: what it says is solid, what it
says is uncertain, and the fact that the uncertainty is on the same screen.
**NEEDS:** the primary publication, the tool's actual URL, and who funded it.
Reported via ScienceDaily 10 February 2026, which is a press release, not a
source.

**RS09 · The overlap nobody wants** — 22s ⚕ · T2 · *device: split* · **[sourced]**
Nature, Jan 2026: genetic and clinical overlap between ADHD and cannabis use
disorder. This is the one the community will not enjoy, which is precisely why
the account that publishes it is the account worth trusting on the rest.
**⚕ mandatory.** Support signposting in the caption. Framed as shared liability,
never as a warning to individuals about their own behaviour.

**RS10 · What the watch saw** — 20s · T2 · *device: artefact* · **[sourced]**
Nature, Jan 2026: remote monitoring frameworks tracking real-world behavioural
change in adults after starting medication. Almost every trial outcome in this
field is a symptom rating scale filled in by a person. This is the first
generation of measurement that does not depend on someone's memory of last week.

**RS11 · The outcome nobody measures** — 22s · T1 · *device: counter* · **[sourced]**
CBT for adult ADHD reliably improves symptoms and functioning while repeatedly
failing to move quality of life — both meta-analyses in Y05's caption found it.
The reel generalises: this field measures symptoms because symptoms are easy to
measure, and "did your life get better" is the question nobody has powered a
study for.
**THE COMMENT WE WANT:** clinicians agreeing, loudly.

**RS12 · Cognitive, and motor** — 20s · T2 · *device: inventory* · **[sourced]**
Lund University, 7 May 2026: adults with ADHD show a greater number of cognitive
*and motor* symptoms than the criteria describe, and medication effects vary by
profile. The motor half is the surprise and the reel leads with it.

**RS13 · Two different things called one thing** — 22s · T2 · *device: split* · **[sourced]**
Yue et al., 2026: emotion *impulsivity* and impaired emotion *regulation ability*
are separable in adults with ADHD. They feel identical from the inside and they
respond to different things. Pairs with S03 and Y14.

**RS14 · Which number is the headline using?** — 22s · T1 · *device: swap* · **[sourced, primary]**
Prevalence, diagnosis rate and prescription volume are three different
quantities and every "ADHD is exploding" story silently swaps between them. All
three, on screen, from Cortese 2026:

- **Epidemiological prevalence** — measured in representative samples with
  criterion-standard tools — approximately **5% in children, 3% in adults**
  (Faraone et al., World Federation of ADHD International Consensus Statement,
  2021: 208 evidence-based conclusions).
- **Administrative prevalence** — what shows up in health records — is
  "typically lower than epidemiological prevalence" across countries.
- **Prescription volume** — the biggest number and the one in the headline
  (RS03).

**This is the media-literacy keystone of the series.** It makes every other
number reel cheaper to make afterwards.
**THE COMMENT WE WANT:** people posting it under someone else's bad headline.

---

## Series PC — On screen (12)

The job: ADHD as culture, not as diagnosis. Series H covered the *discourse*
about ADHD being trendy. PC covers the actual artefacts — who is making them,
who is in them, and whether they are any good.

**Rights note for every reel in this series:** no clips, no stills, no publicity
images, no likenesses. Same rule as Series X. We describe, we quote briefly with
attribution, and we set it in our own type. This is a legal constraint and it
also happens to look better.

**PC01 · A doctor who is also a person** — 24s · *device: reveal* · **[sourced]**
**HOOK:** "A network medical drama put a neurodivergent doctor in the middle of
it and did not make that the plot."
*The Pitt* — Dr Mel King, played by Taylor Dearden, who has ADHD and went public
about it (USA Today, 22 August 2026; NBC Insider, 16 April 2026). Competence and
neurodivergence in the same character with neither explaining the other.
**TURN:** the absence of the episode where it becomes a Very Special Episode.

**PC02 · The casting reckoning** — 22s · *device: counter* · **[sourced]**
Hollywood Reporter, 19 August 2026 — *The Pitt* and *Love on the Spectrum*
pushing back on one-note portrayals and broadening who gets cast.
**DO NOT SAY** that casting solves representation, or that only neurodivergent
actors may play neurodivergent roles. State the argument, both sides, Z03-style.

**PC03 · She recognised her own character** — 20s · *device: single-shot* · **[sourced]**
Gwyneth Keyworth, *Death Valley* (BBC, 5 July 2026), on identifying with her
neurodivergent character after her own diagnosis. A Series X-shaped story living
in PC because the artefact is the show.
**NEEDS:** her verbatim quote from the BBC piece before build.

**PC04 · Five years of the quirky sidekick** — 22s · *device: swap* · **[needs sourcing]**
H01 revisited. What actually changed in mainstream depiction between 2021 and
2026, and what did not. Needs an actual audit — a list of titles and what each
did — not a vibe.

**PC05 · The show that put a question mark on it** — 24s ⚕ · *device: artefact* · **[sourced]**
Channel 4, *The Great ADHD Myth?*, broadcast Tuesday 18 August 2026, presented by
Dr Max Pemberton. Guardian review (Lucy Mangan, 18 Aug): it will "incense and
offend some of its viewers". Independent, 20 Aug: "most controversial show of the
year". The Global ADHD Advocacy Network condemned the title as "misleading and
harmful" on 4 August, before broadcast. r/ADHDUK, 50,000 members, called it
"deeply invalidating"; Channel 4 responded to formal complaints on 21 August.
**The reel is about the question mark in the title** — a rhetorical device that
lets a programme make a claim it does not have to defend.
**DO NOT** call Pemberton a liar, a grifter, or a bigot. That is the response the
programme was built to provoke and it loses the argument in public.

**PC06 · What the sceptics get right** — 24s ⚕ · *device: counter* · **[sourced]**
The companion to PC05 and the harder one. Steelman the sceptical case: private
diagnosis has commercial incentives; assessment quality is genuinely variable;
some people are diagnosed after a fifteen-minute call; and self-report
instruments are easy to pass. All true. Then the turn: none of that is evidence
that the condition is not real, and the people harmed most by bad assessment are
the people who have it.
**The evidence for the turn**, from Cortese 2026 — which is useful precisely
because it concedes so much first. He grants there are no objective biomarkers
with adequate sensitivity and specificity, that diagnosis is therefore clinical
and open to variability, and that ADHD symptoms are non-specific and easy to
misread. Then: **DSM-5 field trials found the reliability of ADHD diagnoses,
properly made, "ranked among the highest of the childhood-onset disorders"**
(Freedman et al., *Am J Psychiatry* 2013). The problem is not the construct. It
is training, and it is variability between assessors.
**THE COMMENT WE WANT:** sceptics conceding the second half because we conceded
the first. This reel is the single biggest credibility purchase on the slate.

**PC07 · Four Corners took an hour** — 20s · *device: reveal* · **[needs sourcing]**
ABC *Four Corners*, Dr Norman Swan, 22 May 2026. Australian public broadcasting
gave ADHD a full investigation.
**NEEDS:** what the episode actually concluded. Do not brief it from a Facebook
promo.

**PC08 · The exemption forms** — 22s ⚕ · *device: artefact* · **[needs sourcing]**
Therapeutic use exemptions in elite sport, and the "so it is a performance drug"
accusation that follows every disclosure by an athlete. Pairs directly with Z05.
**NEEDS:** the actual ASADA/WADA TUE framework for stimulants and at least one
Australian athlete's own public account.

**PC09 · We are not going to say Einstein** — 20s · *device: counter* · **[sourced by absence]**
Retrospective diagnosis of historical figures is everywhere in ADHD content and
it is unfalsifiable. The reel refuses it on camera and explains the refusal.
Modelling the standard is the content.
**THE COMMENT WE WANT:** "wait, so was Mozart—" no.

**PC10 · The comedians got there first** — 22s · *device: split* · **[needs sourcing]**
Stand-up has been the most effective mass ADHD education in Australia, years
ahead of the health system, and it is also where the superpower framing hardened.
Both at once.
**NEEDS:** named specials with dates, and quotes.

**PC11 · The memoir shelf** — 20s · *device: inventory* · **[needs sourcing]**
What the ADHD publishing boom is actually selling, and how to tell a book with a
bibliography from one without.

**PC12 · The account you are watching** — 22s · *device: single-shot* · **[sourced by design]**
The series closes by turning the lens. What ADHDme is, who pays for it, what it
will not do, and how to check any of it. Every criticism PC05 and PC06 apply to
other people applied to us first.

---

## Series TR — The feed (14)

The job: take the vocabulary the internet actually uses seriously enough to
examine it. Not debunking-as-sport. Most of these terms describe something real
badly, and "here is the real thing underneath" is more useful than "that's not a
real term".

**TR01 · Popcorn brain is not ADHD** — 20s · T2 · *device: split* · **[sourced]**
"Popcorn brain" — attention jumping under heavy digital load, a term traced to
researcher David Levy. NBC News, 22 July 2026, states plainly that it is
different from ADHD. The reel: one is what screens do to anyone, the other
started before you had a phone.
**RESOLVED 31 Aug 2026, from the primary source:** the University of Washington
Information School's own news page, 9 August 2011 — "UW iSchool researcher David
Levy says too much time in front of digital devices could lead to 'popcorn
brain'". It is **Washington, not Wisconsin**; a widely-shared post has it wrong.
On screen: David M. Levy, University of Washington, 2011.

**TR02 · "ADHD paralysis"** — 22s · T2 · *device: reveal* · **[sourced]**
Not a clinical term. Refresh Psychiatry, 25 March 2026, on why it is the perfect
illustration of social media's double edge: it names something real that the
diagnostic criteria describe badly, and it also spreads as a self-diagnosis
shortcut. The reel gives it its proper name — initiation failure, an executive
function problem — and keeps the useful part.

**TR03 · The dopamine menu, honestly** — 20s · T2/T4 · *device: artefact* · **[sourced]**
A pre-made list of rewarding things to reach for instead of the scroll. Zero
ADHD-specific evidence. It is also, structurally, pleasant-activity scheduling
from behavioural activation, which does have an evidence base for mood.
So: probably harmless, possibly useful, oversold, and here is the version worth
trying.
**DO NOT SAY** that it treats ADHD.

**TR04 · Bed rotting** — 20s · T3 · *device: split* · **[sourced]**
A viral term for staying in bed disengaging. The reel separates rest from
shutdown, and gives the one question that tells them apart: did you choose it,
and did it help.
**⚕ borderline** — if the copy drifts toward depression, it needs sign-off and a
support line.

**TR05 · The detox that isn't** — 18s · T4 · *device: counter* · **[sourced]**
"Dopamine detox" is already on slate 1's do-not-recommend list (see S09). This is
the standalone version. You cannot detox from a neurotransmitter your body makes.
What people actually mean — reducing high-salience stimulation — is a reasonable
idea wearing a wrong name.

**TR06 · Who is paying for the reel you just watched** — 24s · *device: reveal* · **[needs sourcing]**
The ADHD attention economy: telehealth clinic advertising, affiliate supplements,
paid diagnosis funnels, and creators on commission. Pairs with X19.
**NEEDS:** current Australian examples, and a legal read before it goes out. Do
not name a company without one.

**TR07 · Self-diagnosis, argued properly** — 24s · T3 · *device: split* · **[needs sourcing]**
Both cases at full strength. For: assessment is expensive, gatekept, and was
built watching boys; recognising yourself is how most people start. Against:
self-report instruments have poor specificity, and the conditions that mimic
ADHD are the ones you most want ruled out. The reel does not resolve it. Z04
already established that self-recognition is not self-diagnosis; this goes
further.

**TR08 · Neurospicy** — 20s · T3 · *device: swap* · **[sourced, primary]**
The word, who uses it, who hates it, and why "who gets to choose the word" is a
real question rather than a silly one — now with an actual citable position on
the other side. Cortese, *JAMA Netw Open*, 8 April 2026, on neurodiversity and
neurodivergence: "these terms... are not clinical diagnoses. Their usage varies
substantially across studies, with some applying them exclusively to autism,
others to both autism and ADHD, and still others extending them to a broader
range of conditions." He concludes that "future research should endeavor not to
use neurodiversity or neurodivergence as clinical concepts."

The reel holds both: the words do real work as identity and as advocacy, and
they are genuinely unusable as research categories. Those are not in conflict.
**DO NOT SAY** that anyone should stop describing themselves however they like.
Cortese's argument is about research and clinical practice, not about people.

**TR09 · "Everyone's got it these days"** — 20s · T1 · *device: counter* · **[sourced, primary]**
The single most common comment on every ADHD post, answered in a line you can
copy and paste. Prevalence has not moved; diagnosis has; those are different
sentences.

And then the number that ends the argument, via Cortese 2026 citing Massuti et
al., *Neurosci Biobehav Rev* 2021: **for every one person receiving ADHD
medication without a formal diagnosis, about three diagnosed people who might
benefit are not receiving it.** The ratio runs three to one, in the opposite
direction to the complaint. Cortese's summary: "these data indicate
underdiagnosis and undertreatment of ADHD at the global level."
Built to be quoted in replies — the utility *is* the distribution.

**TR10 · The screenshot without the interval** — 20s · T1 · *device: artefact* · **[sourced]**
A finding with wide confidence intervals gets screenshotted as a single number
and travels without them. Z12 is built around exactly this problem. The reel
shows one statistic losing its error bars in three shares.

**TR11 · The map changed** — 22s · *device: swap* · **[sourced]**
Z01 said eight jurisdictions, six answers. Since then: South Australia from 28
February 2026, trained GPs can assess, diagnose and treat from age 8. NSW
announced the reform timeline on 13 July 2026. Western Australia has trained
60-plus GPs. The reel is the map redrawing itself.
**Checked 31 Aug 2026 and this is the finding: five secondary sources give five
different maps.** Between them: Queensland trained GPs diagnosing and treating
adult ADHD since December 2025; South Australia from 28 February 2026 for ages 8
and above; Western Australia with a first cohort of roughly 65 trained GPs; the
ACT authorising trained GPs to diagnose and initiate from 14 July 2026; NSW
continuation-only with diagnosis announced for mid-2026 and a timeline published
13 July 2026; Victoria reported as live by September 2026. Tasmania and the NT
unclear.

**BUILD RULE:** do not assemble that list from news coverage. The Australasian
ADHD Professionals Association maintains the prescribing-regulations table for
all states, territories and NZ, versioned by month. **Build from the AADPA table
on the day you build, and put that date on screen.** The reel's honesty *is* the
dateline.
**REVIEW BY:** one month after posting, and every month after that. This is the
fastest-perishing reel on the slate.
**DO NOT SAY** that any of this is fully rolled out, or that it applies to
adults where it does not — several of these are children-only or continuation-only.

**TR12 · Six-fold, weaponised twice** — 22s · T1 · *device: split* · **[sourced]**
The same number — adult prescriptions up more than six-fold since 2017 (ABC, 19
April 2026) — is used to prove over-diagnosis and to prove unmet need. The reel
puts both usages on screen and asks what would distinguish them. Companion to
RS03; RS03 does the arithmetic, TR12 does the rhetoric.

**TR13 · The algorithm's version of you** — 20s · *device: reveal* · **[needs sourcing]**
U02 follow-up. The feed learns what keeps you watching and returns a version of
ADHD optimised for that, not for you. Needs a concrete mechanism, not a vibe.

**TR14 · Three checks before you share it** — 20s · *device: inventory* · **[sourced by design]**
The practical close: who ran it, how many people, and does the headline number
appear in the paper. Made to be saved and sent. This is the reel that makes the
whole series defensible — we are teaching the test we want applied to us.

---

## Build status — 31 August 2026

**36 of 40 built and published.** All of RS, all of TR, and 9 of 12 PC.

**Four are deferred, and all four for the same reason: we could not produce the
source.** The series rule is that if we cannot produce the quote or the figure,
we do not make the reel.

| Reel | What is missing |
|---|---|
| **PC03** · Death Valley | Gwyneth Keyworth's verbatim quote. The BBC piece of 5 July 2026 exists; the only thing indexing her words is an SEO farm. Needs someone to read the BBC article. |
| **PC07** · Four Corners | What the 22 May 2026 episode actually concluded. Briefing it from a promo clip is not acceptable. |
| **PC10** · The comedians | Named specials, with dates and verbatim quotes. |
| **RS08** · The evidence map | The primary publication and the tool's URL. ScienceDaily, 10 February 2026, is a press release, not a source. |

**Two carry a reputational sign-off flag** — PC05 and PC06, the pair that
engages *The Great ADHD Myth?*. **Four carry ⚕** — RS04, RS09, PC08, and TR04.
All six are in the deliverable folder and none should be posted without a second
reader.

**Three reels changed shape rather than being deferred**, because the honest
version was available even though the briefed version was not:

- **RS07** describes the *pattern* subtype-from-scan claims follow, and
  explicitly does not describe the March 2026 study, which we have not read.
- **PC04** gives three things that happened in one year and then says plainly
  that three is not a trend and nobody has audited it.
- **TR11** is about the map being unmaintainable rather than about the map. Its
  hard facts are AADPA's own — eight jurisdictions, some not honouring
  interstate scripts, Queensland from 1 December 2025, and the peak body's table
  reading "Updated: February 2026" six months on.

## Build order

Perishability first. Some of these are worth less every week.

**Wave 1 — while it is still live (8).** TR11 · PC05 · PC06 · TR09 · RS03 ·
TR12 · RS02 · TR01
*The documentary and the prescribing reforms are both weeks old. TR09 and TR14
are the two most shareable things on the slate and should exist before the
traffic arrives.*

**Wave 2 — this year's science (7).** RS01 · RS04 · RS05 · RS14 · RS13 · RS12 · RS10

**Wave 3 — culture (6).** PC01 · PC02 · PC03 · PC09 · PC12 · PC07

**Wave 4 — the vocabulary (7).** TR02 · TR03 · TR05 · TR04 · TR10 · TR14 · TR08

**Wave 5 — the harder ones (6).** RS09 · RS11 · TR07 · TR06 · PC08 · RS08

**Wave 6 — needs real research first (6).** RS07 · PC04 · PC10 · PC11 · TR13 ·
and one reserve slot.

## Before any of these gets written

1. **10 of the forty are marked [needs sourcing]** — PC04, PC07, PC08, PC10, PC11, RS07, RS08, TR06, TR07, TR13. They are ideas, not
   briefs. The slate 1 rule holds: if we cannot produce the quote or the figure,
   we do not make the reel.
2. **Five carry ⚕** — RS04, RS09, PC05, PC06, PC08 — plus TR04 if the copy
   drifts. PC05 and PC06 are not clinically risky but they are reputationally
   load-bearing, and they should not go out without someone else reading them.
3. **The rights rule for PC is absolute.** No clips, stills, or likenesses.
4. **Every reel gets a review-by date in its doc comment.** TR11 is the extreme
   case — it can be wrong within a month.
5. **Do not double up on mortality.** Z12 covers it, once, under a clinical gate
   and with a support line. Nothing in RS goes near it, deliberately.
