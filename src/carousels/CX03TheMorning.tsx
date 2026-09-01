import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX03 — the morning, minute by minute.
 *
 * Not advice. The forty minutes between the alarm and the door, annotated
 * with what is actually happening at each step.
 *
 * PAIRS WITH CM12, which asks the audience for theirs under published
 * terms. If those answers come back, rebuild this deck from them and say so
 * on slide two. Until then it is written from the literature and marked ✎
 * accordingly.
 *
 * DO NOT PRESCRIBE A ROUTINE. SC18 is the reel about this: the advice
 * assumes the capacity it is meant to produce. This deck describes, and
 * offers one small lever per step.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "The forty minutes between the alarm and the door.",
    sub: "Not the routine you meant to have. The one that actually happens, annotated.",
  },
  {
    kind: "mechanism",
    title: "Why mornings are the worst version of this",
    body: "A morning is six task-switches in forty minutes, performed by the part of the brain least available on waking, with a hard deadline attached. Almost nothing else in the day has that shape.",
    note: "Which is why somebody competent all day can lose an hour before nine.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "The alarm that is not the waking",
    body: "The alarm goes off and is dealt with, competently, without anything else happening for a while.",
    looks: [
      "Alarm off. Then twenty minutes gone.",
      "No decision was made to stay in bed.",
      "The phone was involved. It usually is.",
    ],
    helps: [
      "Put the alarm across the room.",
      "One thing to do standing, first of all.",
      "Charge the phone in another room.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "The first decision, which is too early",
    body: "Deciding anything before the system is online costs more than it does at 11am, and clothes are the first decision of the day.",
    looks: [
      "Stands at the wardrobe for ten minutes.",
      "Changes twice. Runs late because of it.",
      "Fine on days the choice was already made.",
    ],
    helps: [
      "Decide it the night before. Physically.",
      "Fewer options, not better ones.",
      "A uniform is free time, not boredom.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "The thing you went into the room for",
    body: "A sequence held in working memory, interrupted once, and gone. The single most common forty seconds of a morning.",
    looks: [
      "Walks into a room and stops.",
      "Retraces steps to reload the intent.",
      "Happens three or four times before leaving.",
    ],
    helps: [
      "Say the intent out loud on the way.",
      "Carry the object, not the plan.",
      "One trip, one item. Batching costs more.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "The last five minutes, which are eleven",
    body: "Everything left to the end is the part needing the most sequencing, done under the most time pressure.",
    looks: [
      "Keys, wallet, bag, phone, lunch, door.",
      "One of them is always missing.",
      "Leaves late having started early.",
    ],
    helps: [
      "A bowl by the door. Everything lives in it.",
      "Pack the night before, badly, but pack.",
      "Set the leave time ten minutes early.",
    ],
  },
  {
    kind: "mechanism",
    title: "What none of this is",
    body: "It is not a discipline problem, and the fix is not an earlier alarm — an earlier alarm gives the same forty minutes more room to expand into. Every lever above moves a decision out of the morning rather than adding another step to it.",
    note: "The routine is the outcome. It is not the method.",
  },
  {
    kind: "list",
    title: "What this is not",
    items: [
      "Not a diagnosis, and not a screener.",
      "Not a score. Ticks add up to nothing.",
      "A reason to raise it with a clinician.",
    ],
  },
  {
    kind: "close",
    first: "You are not slow in the mornings.",
    second: "You are doing six things at the worst hour.",
    instruction: "Send this to whoever has the same forty minutes.",
  },
];

export const CX03TheMorning: React.FC = () => (
  <CarouselDeck running="The morning, minute by minute" slides={slides} />
);

export const CX03_SLIDES = slides.length;
