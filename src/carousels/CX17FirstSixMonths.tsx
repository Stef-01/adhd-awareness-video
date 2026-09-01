import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX17 — what happens in the first six months after diagnosis.
 *
 * The block nobody prepares anybody for.
 *
 * ⚕ AND ✎. Draws G02 through G07, LE23 and the post-diagnostic support
 * literature. The crash on slide six is the part most likely to be read by
 * somebody currently inside it, and the wording has to hold that.
 *
 * DO NOT PROMISE IT GETS BETTER, and do not promise treatment works. The
 * deck reports what people describe. That is enough, and anything more is a
 * promise we cannot keep.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "The first six months nobody prepares you for.",
    sub: "Relief, then something much stranger, then a crash almost nobody is warned about.",
  },
  {
    kind: "mechanism",
    title: "Why this is not in the report",
    body: "An assessment is a service with an end date. What happens afterwards is not a service at all, so nothing in the process is set up to tell you what the next six months contain. This is that, described by the people who went through it.",
    note: "Fifty-nine per cent of 480 Senate submissions asked for exactly this and did not get it.",
  },
  {
    kind: "list",
    title: "Weeks one to three — relief",
    body: "The relief is real. It is also the shortest phase, and being surprised by that is avoidable.",
    items: [
      "An explanation, and it is enormous",
      "Rereading your whole life at once",
      "Telling everybody, or telling nobody",
      "Genuine, and it does not last",
    ],
  },
  {
    kind: "list",
    title: "Weeks three to eight — the grief",
    body: "It has a name and a shape. Knowing that is most of what helps.",
    items: [
      "For the version of you that had support",
      "For the years spent trying harder",
      "Anger, often at nobody in particular",
      "This is documented, not a malfunction",
    ],
  },
  {
    kind: "list",
    title: "Around week eight — the flatness",
    body: "Nobody warns anybody about this and it is the single most common thing people describe.",
    items: [
      "The relief has gone. Nothing has changed",
      "Everybody else thinks it is resolved",
      "The admin has not been done",
      "This is the hardest part",
    ],
  },
  {
    kind: "mechanism",
    title: "The crash, and why it lands late",
    body: "Often weeks after the diagnosis, frequently once the practical steps have stalled and the people around you have stopped asking. It is well described in the literature and it is not a sign that anything has gone wrong.",
    note: "⚕ If it is not lifting, that is worth taking to somebody directly rather than waiting it out.",
  },
  {
    kind: "list",
    title: "What to do in month one, practically",
    body: "Four things, all of them cheap, all of them easier now than in week eight.",
    items: [
      "Book the next appointment before leaving",
      "Write down three things to change",
      "Tell one person who will still be there",
      "Expect the flatness. It is documented",
    ],
  },
  {
    kind: "close",
    first: "Relief was real.",
    second: "It was never the treatment.",
    instruction: "Send this to whoever was diagnosed last month.",
  },
];

export const CX17FirstSixMonths: React.FC = () => (
  <CarouselDeck running="The first six months after diagnosis" slides={slides} />
);

export const CX17_SLIDES = slides.length;
