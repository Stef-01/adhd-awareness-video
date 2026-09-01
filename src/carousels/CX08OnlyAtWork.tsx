import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX08 — the patterns that only show up at work.
 *
 * Aimed at somebody a fortnight out from a performance review. Brilliant in
 * the interview, invisible on the Tuesday, and the gap between those two is
 * what the review will be about.
 *
 * ✎ Drawn from CM04, O02, LE08, R34.
 *
 * DO NOT SAY performance problems are never real. Sometimes the role is
 * genuinely wrong. The claim is about what a review measures, not about
 * whether it was fair.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Brilliant in the interview. Invisible on the Tuesday.",
    sub: "Same person, same ability, two completely different sets of conditions.",
  },
  {
    kind: "mechanism",
    title: "Performance here is conditional, not variable",
    body: "The output is not random. It tracks four conditions almost perfectly: novelty, urgency, whether anybody is watching, and whether the task has a visible end. A review measures output and never measures conditions, so it records the person as inconsistent.",
    note: "Which is why the feedback never matches the effort.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "The interview you were excellent in",
    body: "Novel, high stakes, one hour, somebody watching. Every condition met at once, and the performance is genuine.",
    looks: [
      "Interviews far better than the CV reads.",
      "Every condition met, for sixty minutes.",
      "Then hired into none of those conditions.",
    ],
    helps: [
      "Name the conditions out loud in week one.",
      "Ask for the parts that match them.",
      "The interview is not your baseline.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "The crisis you were best in",
    body: "Urgent, clear, consequential, watched. The same four conditions, arriving by accident.",
    looks: [
      "Outstanding when everything is on fire.",
      "Praised for it, repeatedly.",
      "Cannot reproduce it on a normal week.",
    ],
    helps: [
      "Notice it before it becomes a strategy.",
      "Ask for deadlines, not for more time.",
      "A crisis you engineered still costs you.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "The recurring task you cannot start",
    body: "No novelty, no urgency, nobody watching, no visible end. All four conditions absent at once.",
    looks: [
      "The weekly report, three weeks late.",
      "Takes twenty minutes. Takes three weeks.",
      "Started at once when somebody asked.",
    ],
    helps: [
      "Borrow a person. Do it beside someone.",
      "A fake deadline told to a real human.",
      "Batch it against something with an end.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "The email you have read nine times",
    body: "Reading is not the task. Replying is, and reading has become the thing that happens instead of it.",
    looks: [
      "Opens it. Reads it. Closes it. Repeats.",
      "Knows it exactly. Has not replied.",
      "Answers instantly on the phone, later.",
    ],
    helps: [
      "Reply badly within the first read.",
      "Two lines is a complete answer.",
      "Move it out of the inbox once answered.",
    ],
  },
  {
    kind: "list",
    title: "What to take into the review",
    body: "The conversation goes better when the pattern has a name.",
    items: [
      "Ask what specifically was inconsistent.",
      "Bring the conditions, not the excuses.",
      "Ask for one adjustment, in writing.",
      "Three of them cost the employer nothing.",
    ],
  },
  {
    kind: "close",
    first: "You are not inconsistent.",
    second: "You are consistently conditional.",
    instruction: "Send this to whoever writes your review.",
  },
];

export const CX08OnlyAtWork: React.FC = () => (
  <CarouselDeck running="The patterns that only show up at work" slides={slides} />
);

export const CX08_SLIDES = slides.length;
