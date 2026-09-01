import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX09 — what it looks like in a woman who was never assessed.
 *
 * THE HIGHEST-DEMAND DECK ON THIS SLATE AND THE ONE WITH THE MOST DOWNSIDE
 * IF IT IS WRONG.
 *
 * ⚕ AND ✎, AND A HARD BUILD GATE: do not post this before a woman with a
 * late diagnosis has read every slide. Not a reviewer in general — somebody
 * who lived it. The failure mode is a deck that sounds right to us and
 * reads as a stranger's guess to the person it is about, and there is no
 * recovering from that with this audience.
 *
 * Drawn from the UQ 2026 study of Australian women with an adult ADHD
 * diagnosis, plus LE21, LE24, LE26, LE31, D06.
 *
 * DO NOT LIST TRAITS. Every slide is a mechanism with a consequence,
 * because a trait list is exactly the genre this is trying to be better
 * than.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What it looks like when nobody ever assessed you.",
    sub: "Not a trait list. Five mechanisms, and what each one cost across about thirty years.",
  },
  {
    kind: "mechanism",
    title: "Why the picture in the room is the problem",
    body: "The diagnostic image everybody carries is a boy who cannot stay in his seat. A girl with the same condition, presenting inattentively and coping well, does not match it — so she is not assessed, and the coping is read as evidence that nothing is wrong.",
    note: "Coping well is the thing that gets you turned away.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "Managing it, and penalised for that",
    body: "Every strategy that worked became the reason nobody looked. Competence is treated as proof of absence.",
    looks: [
      "Held a job, so it cannot be that.",
      "Organised, so it cannot be that.",
      "Told she seems fine, and left it there.",
    ],
    helps: [
      "Describe the cost, not the coping.",
      "Bring dated examples, not adjectives.",
      "Ask what would change their mind.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "Still, and never at rest",
    body: "Hyperactivity that moved inwards. The body is quiet and the inside is not, which is what makes it invisible.",
    looks: [
      "Sitting still. Planning, replaying, worrying.",
      "Rarely feels genuinely switched off.",
      "Described as highly strung, or a worrier.",
    ],
    helps: [
      "Name it restlessness, not anxiety, for now.",
      "Move first, then sit. In that order.",
      "Say the word inattentive, out loud.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "Masking, as an unpaid full-time job",
    body: "Rehearsing conversations, matching volume, checking the face. It works, and working is why nobody offers help.",
    looks: [
      "Fine all day. Cannot speak by six.",
      "Everyone says how well she is doing.",
      "Rehearses before ordinary conversations.",
    ],
    helps: [
      "Pick one place to stop performing.",
      "Budget the recovery. Expect it.",
      "Tell one person what it costs.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "The self-esteem nobody assessed",
    body: "The instrument measures attention. It does not measure thirty years of conclusions drawn from failing at it.",
    looks: [
      "Assumes incompetence before any evidence.",
      "Braced for criticism, permanently.",
      "Assessed for attention. Not for the rest.",
    ],
    helps: [
      "Say it in the appointment. It is relevant.",
      "Ask what support exists afterwards.",
      "Separate the pattern from the verdict.",
    ],
  },
  {
    kind: "pattern",
    n: 5,
    title: "Three appointments to be believed",
    body: "Not one refusal. A sequence of them, each individually reasonable, adding up to years.",
    looks: [
      "First visit: probably stress. Come back.",
      "Second: a referral that went nowhere.",
      "Third: assessed. Years later.",
    ],
    helps: [
      "Keep a one-page history. Reuse it.",
      "Ask for the reason in writing.",
      "Take somebody who has seen it.",
    ],
  },
  {
    kind: "mechanism",
    title: "What the research actually found",
    body: "Australian women interviewed about an adult diagnosis reported scepticism when they first raised it, difficulty reaching a specialist, and a diagnosis that was an enormous relief and not a solution to anything. Every slide above is one of those, described as a week rather than as a theme.",
    note: "UQ, 2026. [needs sourcing] — open the paper before this posts.",
  },
  {
    kind: "close",
    first: "You were not fine.",
    second: "You were competent, which is different.",
    instruction: "Send this to whoever was told she seems fine.",
  },
];

export const CX09NeverAssessed: React.FC = () => (
  <CarouselDeck running="When nobody ever assessed you" slides={slides} />
);

export const CX09_SLIDES = slides.length;
