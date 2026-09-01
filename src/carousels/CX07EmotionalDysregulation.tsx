import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX07 — emotional dysregulation, in five ordinary moments.
 *
 * ⚕ THROUGHOUT. This is the block where a wrong sentence does damage.
 * Emotional dysregulation overlaps with several other things and this deck
 * must not draw a line it is not qualified to draw. It describes sequences
 * — reaction, then recognition — and tells nobody what they have.
 *
 * CROSS-REFERENCE J02, which handles rejection sensitivity carefully. Do
 * not undo that care.
 *
 * ✎ Drawn from CM06, LE11, LE12, LE17, CM15.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Your body reacted before your brain had the words.",
    sub: "Five ordinary moments where the feeling arrived at full volume and the explanation turned up four minutes later.",
  },
  {
    kind: "mechanism",
    title: "The order is the whole thing",
    body: "In most descriptions of emotion something happens, you interpret it, and then you feel it. Here the feeling arrives first, at full size, and the interpretation catches up afterwards. Everything on the next five slides is that order, in an ordinary setting.",
    note: "It is not an intensity problem. It is a sequencing one.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "Full volume, before you knew why",
    body: "The reaction is complete before any thought about it has formed, and it is proportionate to nothing you can point at.",
    looks: [
      "Reacts fully, instantly, no warning.",
      "The words arrive four minutes later.",
      "Called dramatic by somebody who saw it.",
    ],
    helps: [
      "Name the state, not the cause. Out loud.",
      "Two minutes out of the room. It resets.",
      "Explain afterwards, not during.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "You did not hear it getting loud",
    body: "Sensory load climbs for an hour without registering. What registers is the mood, and by then it is late.",
    looks: [
      "Snaps, and cannot say what about.",
      "Realises later the fan had been on.",
      "Fine in that room on a different day.",
    ],
    helps: [
      "Audit the room before the mood.",
      "Loops or ear defenders, in advance.",
      "Leave for two minutes. It resets fast.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "The compliment that slid off",
    body: "Praise does not attach. A criticism from years ago is intact and available on demand, which is not modesty.",
    looks: [
      "No memory of anything said in praise.",
      "Can quote a criticism from 2011.",
      "Assumes the kind version was politeness.",
    ],
    helps: [
      "Write praise down. Believing it is optional.",
      "Ask what exactly was good.",
      "Notice the asymmetry. Do not argue it.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "The 2am replay",
    body: "A four-second exchange from Tuesday, rerun in full, with commentary, at the hour with nothing to compete.",
    looks: [
      "Replays one sentence forty times.",
      "Certain how it landed. No evidence.",
      "Fine about it by lunchtime, reliably.",
    ],
    helps: [
      "Write the sentence down. Break the loop.",
      "Move rooms. The loop is partly the room.",
      "Give it a time tomorrow. Then leave it.",
    ],
  },
  {
    kind: "pattern",
    n: 5,
    title: "The apology you wrote first",
    body: "Bracing, learned across thirty years of being in trouble, and deployed before anything has gone wrong.",
    looks: [
      "Drafted before the mistake happened.",
      "Sometimes before agreeing to the task.",
      "Apologises for things nobody noticed.",
    ],
    helps: [
      "Notice it. Do not send the pre-apology.",
      "Ask whether anything went wrong at all.",
      "Somebody taught you this. It can go.",
    ],
  },
  {
    kind: "list",
    title: "What this is not",
    items: [
      "Not a diagnosis, and not a screener.",
      "Not a score. Ticks add up to nothing.",
      "A reason to raise it with a clinician.",
      "Not a claim about which condition it is.",
    ],
  },
  {
    kind: "close",
    first: "That is dysregulation.",
    second: "It is not you being dramatic.",
    instruction: "Send this to whoever called you dramatic.",
  },
];

export const CX07EmotionalDysregulation: React.FC = () => (
  <CarouselDeck running="Dysregulation, in five ordinary moments" slides={slides} />
);

export const CX07_SLIDES = slides.length;
