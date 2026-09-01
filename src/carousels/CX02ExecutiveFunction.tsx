import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX02 — six things you do that are executive function.
 *
 * Naming the category is the product. Every item here is something a reader
 * does weekly and has filed under character.
 *
 * ✎ Drawn from LE13, LE16, LE19, LE04, LE05 and LE15, all of which carry
 * the same gate. Before this posts, somebody who lives it reads every ✗
 * panel.
 *
 * DO NOT DEFINE THE TERM ON A SLIDE. "Executive function" as a phrase is
 * exactly what SC19 and CX-block practice says nobody can act on. The deck
 * shows six instances and lets the category assemble itself.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Six things you do that are executive function.",
    sub: "None of them look like a symptom. All six are the same machinery failing in the same place.",
  },
  {
    kind: "mechanism",
    title: "The part that is impaired is not the wanting",
    body: "Effort, care and intelligence are all intact. What is impaired is the machinery that starts an action, switches between actions, stops one, and holds a sequence in mind while doing it. Everything on the next six slides is one of those four failing in an ordinary setting.",
    note: "Which is why none of it responds to being told to want it more.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "The plan you made three times",
    body: "Planning feels like progress and costs nothing, so the brain keeps buying it instead of the thing that starts.",
    looks: [
      "A new list, a new app, a new system.",
      "The plan is excellent. Nothing has happened.",
      "Replans instead of starting. Every time.",
    ],
    helps: [
      "Ban the third plan. Two is the limit.",
      "Do the worst two minutes of it now.",
      "Keep the old list. A new one is avoidance.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "The tab you cannot close",
    body: "The tab is doing a job memory is not. Closing it is not tidying, it is deleting something you are still holding.",
    looks: [
      "Forty tabs, none of them closeable.",
      "Reopens the same one within a day.",
      "Bookmarks it, then never opens bookmarks.",
    ],
    helps: [
      "One window for today. One for someday.",
      "Say out loud what the tab is for.",
      "Screenshot it. A picture holds it too.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "The room you cleaned instead",
    body: "Anything with a visible end is easier to start than the thing with a deadline. The brain takes that trade every time.",
    looks: [
      "Deep-cleans a room to avoid one email.",
      "Genuinely productive. Wrong thing entirely.",
      "The avoided task is still there, larger.",
    ],
    helps: [
      "Do two minutes of the real thing first.",
      "Put the avoided task somewhere physical.",
      "Let cleaning be the warm-up, not the day.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "The forty-minute shower",
    body: "Being clean finished a long time ago. Getting out is a different action and it has not started.",
    looks: [
      "Clean within five minutes. Out at forty.",
      "No memory of the missing time.",
      "The next thing feels enormous from in there.",
    ],
    helps: [
      "Decide the next action before getting in.",
      "Something that ends — a song, a timer.",
      "Put the towel where you will collide with it.",
    ],
  },
  {
    kind: "pattern",
    n: 5,
    title: "The message you answered in your head",
    body: "The reply was written, considered and revised. The only step missing was the one that sends it.",
    looks: [
      "Composes the whole answer, closes the app.",
      "Files it mentally as done.",
      "Finds it eleven days later, unsent.",
    ],
    helps: [
      "Answer badly and immediately. Two words.",
      "A voice note when words will not order.",
      "Reply from the notification, not the inbox.",
    ],
  },
  {
    kind: "pattern",
    n: 6,
    title: "The queue that costs you the errand",
    body: "Getting there, choosing it and carrying it were all done. The queue is where the tank ran out.",
    looks: [
      "Gets there, finds it, sees the queue, leaves.",
      "Basket abandoned in the aisle.",
      "Does it three weeks later, in one minute.",
    ],
    helps: [
      "Self-checkout, even if it is slower.",
      "Order it while standing in the queue.",
      "Count it as done and go back tomorrow.",
    ],
  },
  {
    kind: "list",
    title: "What this is not",
    body: "Six instances of one thing. The category is the point, not the count.",
    items: [
      "Not a diagnosis, and not a screener.",
      "Not a score. Ticks add up to nothing.",
      "A reason to raise it with a clinician.",
    ],
  },
  {
    kind: "close",
    first: "None of these is a character flaw.",
    second: "All six are the same machinery.",
    instruction: "Send this to whoever calls it disorganisation.",
  },
];

export const CX02ExecutiveFunction: React.FC = () => (
  <CarouselDeck running="Six things that are executive function" slides={slides} />
);

export const CX02_SLIDES = slides.length;
