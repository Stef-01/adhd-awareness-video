import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX14 — preparing for the GP appointment.
 *
 * The most useful deck on this slate by a distance, and the cheapest to be
 * right about: nothing in it is a clinical claim.
 *
 * PAIRS WITH SC24 and LE21. SC24 is the twelve-second version and LE21 is
 * what happens when it goes badly.
 *
 * ⚕ NOT APPLIED, DELIBERATELY, AND HERE IS THE LINE. This deck contains no
 * advice about treatment, medicine or what anybody should be diagnosed
 * with. It is a script for asking a question, which is a different object.
 * If an edit adds a recommendation it needs the gate before build.
 *
 * DO NOT TEACH DISTRUST OF GPs. ADHDme is a directory of clinicians. The
 * deck's posture is towards the doctor, not at them.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Ten minutes. Here is how to spend them.",
    sub: "Most of what goes wrong in this appointment goes wrong before it starts.",
  },
  {
    kind: "mechanism",
    title: "Why the appointment is the easy part",
    body: "Booking, remembering, arriving and following up are four separate executive tasks and the consultation is the only one anybody prepares for. Everything below moves work out of the ten minutes.",
    note: "Nothing here is advice about treatment. It is a script for asking.",
  },
  {
    kind: "list",
    title: "Bring these four things",
    body: "A page you can hand over beats ten minutes of trying to remember.",
    items: [
      "A one-page history, dated",
      "Two examples from the last month",
      "What it costs you, in specifics",
      "Anything from school, if it exists",
    ],
  },
  {
    kind: "list",
    title: "Say it in this order",
    body: "The last one is the ask. Everything before it is the evidence for it.",
    items: [
      "\"I think this might be ADHD.\"",
      "\"It has been like this since school.\"",
      "\"Here is what it costs me now.\"",
      "\"Can we talk about a referral pathway?\"",
      "Then stop talking.",
    ],
  },
  {
    kind: "list",
    title: "Describe the cost, not the coping",
    body: "Coping well is the most common reason somebody gets turned away. Lead with the bill, not the strategy.",
    items: [
      "Not \"I am disorganised\"",
      "\"I missed three deadlines last month\"",
      "Not \"I struggle with mornings\"",
      "\"I have been late nine times this term\"",
    ],
  },
  {
    kind: "list",
    title: "If the answer is no",
    body: "A refusal is information about a clinician's scope, not a verdict on you.",
    items: [
      "Ask what would change their mind",
      "Ask for the reason in writing",
      "Ask if anybody in the practice does this",
      "Book with somebody else. It is allowed",
    ],
  },
  {
    kind: "mechanism",
    title: "What may have changed where you live",
    body: "Every Australian state altered its ADHD prescribing rules across 2025 and 2026, and trained GPs in some places can now do more than they could last year. What applies to you depends on your state and your practice, and the only way to know is to ask them.",
    note: "Ask the practice before you book. The answer varies enormously.",
  },
  {
    kind: "list",
    title: "Before you leave the room",
    body: "Booking while you are still in the room is the single highest-yield habit here.",
    items: [
      "Ask what happens next",
      "Ask who manages it from here",
      "Book the next appointment now",
      "Ask for a recall reminder",
    ],
  },
  {
    kind: "close",
    first: "The appointment was never the hard part.",
    second: "Everything around it was.",
    instruction: "Send this to whoever has been putting it off.",
  },
];

export const CX14TheGpAppointment: React.FC = () => (
  <CarouselDeck running="Preparing for the GP appointment" slides={slides} />
);

export const CX14_SLIDES = slides.length;
