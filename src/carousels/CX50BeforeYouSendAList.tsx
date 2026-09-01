import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX50 — read this before you send anyone a symptom list.
 *
 * The closer, and the only deck in the set aimed at the sender rather than
 * at the person.
 *
 * ⚕ BECAUSE THE SITUATION IS DELICATE. Somebody about to suggest to a
 * friend, a partner or a parent that they might have ADHD can do real
 * damage with good intentions, and there is very little written for them.
 *
 * WHY IT CLOSES THE SET. Every other deck ends by telling somebody to send
 * it. This one is about what happens next, which is the part the
 * instruction never covers.
 *
 * DO NOT TELL ANYBODY TO DIAGNOSE ANYBODY. The deck is explicit that the
 * sender's job ends at "this made me think of you".
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Before you send someone a symptom list.",
    sub: "Every deck in this set ends by telling you to send it. This is about what happens after you do.",
  },
  {
    kind: "mechanism",
    title: "Why this needs saying",
    body: "Almost everything in this category is written for the person who might have it. Almost nothing is written for the person about to suggest it, who is usually doing something kind and occasionally doing damage.",
    note: "⚕ Nothing here is about diagnosing anybody. Your job ends at the suggestion.",
  },
  {
    kind: "list",
    title: "Before you send it, ask yourself",
    body: "The fourth question filters most of the sends that go badly.",
    items: [
      "Am I sending this to help, or to win?",
      "Is this about their week, or about mine?",
      "Have they asked me anything about this?",
      "Would I say it to their face?",
    ],
  },
  {
    kind: "list",
    title: "What to say with it",
    body: "One sentence. The evidence you have assembled is the part that hurts.",
    items: [
      "\"This made me think of you.\"",
      "Then stop typing.",
      "Not a diagnosis. Not a theory.",
      "Not a list of times they proved it",
    ],
  },
  {
    kind: "list",
    title: "What not to say",
    body: "Each of these turns a suggestion into a verdict they were not present for.",
    items: [
      "\"I have always thought you might…\"",
      "\"It would explain a lot.\"",
      "\"My cousin has it and you are just like her\"",
      "Anything with the word obviously in it",
    ],
  },
  {
    kind: "mechanism",
    title: "If they say yes, that is me",
    body: "Then the useful thing is practical, not emotional. What the pathway is, what it costs, how long the wait is, and an offer to sit with them while they make the call. The recognition is the easy part and the phone call is the one people do not make.",
    note: "CX14 is the deck about the appointment. That is the one to send next, later.",
  },
  {
    kind: "list",
    title: "If they say no, or nothing",
    body: "The most common way this goes wrong is the follow-up, not the first message.",
    items: [
      "That is a complete answer",
      "Do not send a second one",
      "Do not bring it up again unprompted",
      "They heard you. That was the job",
    ],
  },
  {
    kind: "mechanism",
    title: "If it is a parent",
    body: "This is the hardest version, because a suggestion about them is frequently heard as an accusation about how you were raised. Expect that, do not argue it, and give it a long time. U03 is the reel about this specifically.",
    note: "There is no version of this that goes quickly.",
  },
  {
    kind: "close",
    first: "You are not diagnosing anybody.",
    second: "You are saying you thought of them.",
    instruction: "Send this to yourself, first.",
  },
];

export const CX50BeforeYouSendAList: React.FC = () => (
  <CarouselDeck running="Before you send anyone a symptom list" slides={slides} />
);

export const CX50_SLIDES = slides.length;
