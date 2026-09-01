import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX37 — a job ad, decoded.
 *
 * "Fast-paced", "wears many hats", "self-starter". What each phrase
 * predicts about the conditions, for somebody deciding whether to apply.
 *
 * DO NOT SAY ANY OF THESE ROLES ARE UNSUITABLE. Several of them are the
 * best jobs a person with ADHD will ever have — a genuinely fast-paced role
 * supplies the urgency that is otherwise missing. The deck reads the
 * phrases rather than judging the jobs.
 *
 * CONSTRUCTED PHRASES, not a real advertisement.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What the job ad is actually telling you.",
    sub: "Six phrases, and the working conditions each one predicts.",
  },
  {
    kind: "mechanism",
    title: "Read it for conditions, not for duties",
    body: "The duties in an ad are roughly what the job involves. The adjectives are about the conditions, and conditions are what decide whether this role works for you. Novelty, urgency, structure and autonomy are all in there if you read for them.",
    note: "None of this says any job is unsuitable. Several of these are the good ones.",
  },
  {
    kind: "list",
    title: "\"Fast-paced environment\"",
    body: "The most double-edged phrase in the whole genre.",
    items: [
      "Real urgency, supplied externally",
      "Which is often genuinely good",
      "Also: no protected time to think",
      "And a high floor of ambient noise",
    ],
  },
  {
    kind: "list",
    title: "\"Wears many hats\"",
    body: "Switching is the expensive part. Ask who decides the order.",
    items: [
      "Constant task-switching",
      "Novelty, reliably",
      "No single thing to become good at",
      "And ambiguous priorities",
    ],
  },
  {
    kind: "list",
    title: "\"Self-starter, works autonomously\"",
    body: "Autonomy sounds like a benefit and is the condition most likely to be a problem.",
    items: [
      "No external structure at all",
      "Nobody will notice the recurring task",
      "Freedom, and no scaffolding",
      "This is the hardest one to spot",
    ],
  },
  {
    kind: "list",
    title: "\"Attention to detail essential\"",
    body: "Not disqualifying. Worth knowing whether anything catches an error other than you.",
    items: [
      "Sustained checking, unrewarded",
      "Careless errors punished, not the cause",
      "Often a proofreading load",
      "Ask what the review process is",
    ],
  },
  {
    kind: "list",
    title: "What to ask at interview",
    body: "Four questions that tell you more than the ad and are entirely reasonable to ask.",
    items: [
      "\"Who sets the priority order?\"",
      "\"How does work get reviewed?\"",
      "\"Is there quiet space?\"",
      "\"What does a normal Tuesday look like?\"",
    ],
  },
  {
    kind: "close",
    first: "The adjectives are the job.",
    second: "The duties are the least of it.",
    instruction: "Send this to whoever is deciding whether to apply.",
  },
];

export const CX37JobAdDecoded: React.FC = () => (
  <CarouselDeck running="A job ad, decoded" slides={slides} />
);

export const CX37_SLIDES = slides.length;
