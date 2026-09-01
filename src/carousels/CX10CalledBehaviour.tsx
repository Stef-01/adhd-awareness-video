import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX10 — five patterns in a kid that get called behaviour.
 *
 * For parents and teachers.
 *
 * ⚕ AND THE REASON IS ON EVERY SLIDE: each one must describe the child
 * without blaming them. That is harder than it sounds, and a single
 * sentence that reads as a complaint about a kid turns this deck into the
 * thing it argues against. If a line could be read aloud in front of the
 * child and land badly, cut it.
 *
 * ✎ Drawn from F01, D01, D06, T01, LE28.
 *
 * DO NOT GIVE BEHAVIOUR-MANAGEMENT ADVICE. The ✓ panels are environmental
 * changes an adult makes, not techniques applied to a child.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Five things that get called behaviour.",
    sub: "Every one of them is a mechanism. None of them is a decision the child made.",
  },
  {
    kind: "mechanism",
    title: "The difference between will not and cannot yet",
    body: "A child who could do it yesterday and cannot today looks like a child choosing. In practice the conditions changed — the room, the sequence, the amount already spent that morning — and the capacity moved with them.",
    note: "Every ✓ below is something an adult changes, not something a child is asked to.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "Not starting, which looks like refusing",
    body: "The instruction was heard and agreed with. The step that converts agreeing into moving did not fire.",
    looks: [
      "Says yes. Does not move.",
      "Starts at once if you start with them.",
      "Called defiant by somebody watching.",
    ],
    helps: [
      "Do the first ten seconds alongside them.",
      "One instruction, not three.",
      "Name the first physical action.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "Losing the instruction on the way",
    body: "A sequence held in working memory, interrupted once, and gone. It is not that they were not listening.",
    looks: [
      "Sent for one thing. Returns with nothing.",
      "Can repeat it back, then loses it.",
      "Happens most when the house is loud.",
    ],
    helps: [
      "Send one thing at a time, or write it.",
      "Have them carry the object, not the plan.",
      "Check the noise before the child.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "The end of the day, all at once",
    body: "Capacity spent at school arrives home as a collapse. The safest place gets the worst version.",
    looks: [
      "Fine at school. Falls apart at 3:45.",
      "Teacher reports no problems at all.",
      "Worst on the days that went well.",
    ],
    helps: [
      "Expect it. Schedule nothing into it.",
      "Food and quiet before any conversation.",
      "Tell the school. It is information.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "Sensory load, arriving as temper",
    body: "The input climbed for an hour. What anybody noticed was the mood at the end of it.",
    looks: [
      "Snaps, and cannot say what about.",
      "The same room is fine another day.",
      "Uniform, noise, lights, smell, tags.",
    ],
    helps: [
      "Audit the room before the response.",
      "Let them leave for two minutes.",
      "Change the input, not the child.",
    ],
  },
  {
    kind: "pattern",
    n: 5,
    title: "Being the last to be believed",
    body: "Coping at school and struggling at home reads to everybody as a home problem, and the child is in the middle of that.",
    looks: [
      "School says fine. Home says not.",
      "Both are telling the truth.",
      "The child hears that somebody is lying.",
    ],
    helps: [
      "Say out loud that both are true.",
      "Bring the home account in writing.",
      "Ask what help exists without a label.",
    ],
  },
  {
    kind: "list",
    title: "What this is not",
    items: [
      "Not a diagnosis, and not a screener.",
      "Not a claim about any particular child.",
      "Not behaviour-management advice.",
      "A reason to ask for an assessment.",
    ],
  },
  {
    kind: "close",
    first: "None of this was a choice they made.",
    second: "All of it is a condition they are in.",
    instruction: "Send this to whoever teaches them.",
  },
];

export const CX10CalledBehaviour: React.FC = () => (
  <CarouselDeck running="Five patterns that get called behaviour" slides={slides} />
);

export const CX10_SLIDES = slides.length;
