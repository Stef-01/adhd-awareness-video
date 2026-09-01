import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX11 — the evening, and why it is the hardest part of the day.
 *
 * One arc rather than a list. Capacity, the collapse, the second wind, the
 * 10pm start, the cost the next morning.
 *
 * ✎ Drawn from LE01, LE08, CM02, CM03, B04.
 *
 * DO NOT PRESENT THE SECOND WIND AS A GIFT. It is a stress response that
 * happens to produce output, and the cost lands two days later on somebody
 * who has already spent it.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "The evening is the hardest part of the day.",
    sub: "Not because anything happens in it. Because everything was already spent before it started.",
  },
  {
    kind: "mechanism",
    title: "Capacity is a quantity and it runs down",
    body: "Every decision, every task-switch and every hour of masking comes out of the same account, and the account is emptiest at exactly the hour when other people need things. That is the whole arc.",
    note: "Nothing in the evening is harder than the morning. There is just less left to do it with.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "Four o'clock, and the tank",
    body: "Not tiredness. The specific inability to start, decide or switch, arriving as a wall rather than a slope.",
    looks: [
      "Productive at two. Nothing at four.",
      "Cannot choose what to have for dinner.",
      "Reads the same email four times.",
    ],
    helps: [
      "Put the hardest thing before two.",
      "Decide dinner in the morning.",
      "A twenty-minute stop is cheaper than pushing.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "The hour everyone needs something",
    body: "Homework, dinner, the partner, the dog. All of it arriving into the emptiest part of the day.",
    looks: [
      "Snaps, then feels sick about it.",
      "Needs everyone to stop needing things.",
      "Loves them. Cannot produce it right now.",
    ],
    helps: [
      "Name the state out loud, before it lands.",
      "Ten minutes alone before you walk in.",
      "Move one recurring task out of the hour.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "The second wind at ten",
    body: "The house goes quiet, the competing input drops, and focus arrives for the first time all day.",
    looks: [
      "Starts at 10pm what failed at 2pm.",
      "Cannot stop once it has started.",
      "Best work of the week, midnight to 3am.",
    ],
    helps: [
      "A hard stop, set before it opens.",
      "A wind-down task good enough to swap in.",
      "The same wake time, weekends included.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "The bill, two days later",
    body: "The late window produces real work and the cost is paid on a day nobody connects back to it.",
    looks: [
      "Flat for two days afterwards.",
      "Blames the flat day on something else.",
      "Repeats the whole cycle by Thursday.",
    ],
    helps: [
      "Plan the recovery day. It is coming.",
      "Count the cost when you count the output.",
      "One late night, not three.",
    ],
  },
  {
    kind: "mechanism",
    title: "Why an earlier alarm does not fix it",
    body: "The evening is downstream of the day. Waking earlier adds hours to the front of a system that is already running out before four, which is why every attempt at this that starts with the alarm fails within a fortnight.",
    note: "Move one decision out of the evening. That is the whole intervention.",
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
    first: "You were not lazy at six o'clock.",
    second: "You had already spent it by four.",
    instruction: "Send this to whoever sees you in the evening.",
  },
];

export const CX11TheEvening: React.FC = () => (
  <CarouselDeck running="Why the evening is the hardest part" slides={slides} />
);

export const CX11_SLIDES = slides.length;
