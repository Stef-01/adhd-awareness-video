import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX13 — what is actually in an ADHD assessment.
 *
 * The most-searched question in the category and we have no long-form
 * answer to it anywhere.
 *
 * [needs sourcing] on every step, and the ordering varies by clinician and
 * by state. **Do not present this as the assessment.** It is the shape most
 * of them take, and the deck says so on slide two.
 *
 * ⚕ — a person reading this is deciding whether to spend money, and getting
 * the expectation wrong costs them either the appointment or the trust.
 *
 * DO NOT GIVE A PRICE. RF11 and CX30 carry the cost. This deck is about
 * content.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "What is actually in an ADHD assessment.",
    sub: "Most people book one having no idea what happens in it. Here is the shape.",
  },
  {
    kind: "mechanism",
    title: "There is no single protocol",
    body: "Assessment content varies by clinician, by profession and by state, and anybody who tells you it is standardised is guessing. What follows is the shape most of them share. Ask your own clinician what theirs includes before you pay for it.",
    note: "[needs sourcing] — verify each step before this posts.",
  },
  {
    kind: "list",
    title: "01 — Before you arrive",
    body: "Most of the work happens before the appointment, and it is the part people underestimate.",
    items: [
      "Questionnaires, usually more than one",
      "A history form covering childhood",
      "Sometimes a form for a family member",
      "School reports if you can find them",
    ],
  },
  {
    kind: "list",
    title: "02 — The developmental history",
    body: "The criteria are about a pattern that started early. That is why the questions go back so far.",
    items: [
      "When it started, not just how it is now",
      "Childhood, school, and early reports",
      "Why onset matters to the criteria",
      "This is the longest part, usually",
    ],
  },
  {
    kind: "list",
    title: "03 — The current picture",
    body: "Difficulty in one setting is not enough. The criteria want it across more than one.",
    items: [
      "Not symptoms. Impairment, and where",
      "Work, study, relationships, money, health",
      "Two settings, not one",
      "What it costs you, specifically",
    ],
  },
  {
    kind: "list",
    title: "04 — Ruling other things out",
    body: "This step is the entire reason a fifteen-question quiz cannot do this.",
    items: [
      "Sleep, mood, anxiety, thyroid, trauma",
      "Several of them look almost identical",
      "Some of them travel with it",
      "This is why a screener is not a test",
    ],
  },
  {
    kind: "list",
    title: "05 — What you get at the end",
    body: "Ask for the report and ask what happens next, before you leave the room.",
    items: [
      "A verbal answer, usually the same day",
      "A written report, usually later",
      "A plan, if you ask for one",
      "A next appointment, if you book it",
    ],
  },
  {
    kind: "mechanism",
    title: "What to ask before you book",
    body: "Ask what their assessment includes, how long it takes, whether the report is extra, and what happens afterwards. A clinician who cannot answer those four in an email is telling you something useful.",
    note: "The answers vary enormously. That variation is the finding.",
  },
  {
    kind: "close",
    first: "Nobody tells you what you are buying.",
    second: "Ask, before you pay for it.",
    instruction: "Send this to whoever is about to book one.",
  },
];

export const CX13InsideAnAssessment: React.FC = () => (
  <CarouselDeck running="What is actually in an ADHD assessment" slides={slides} />
);

export const CX13_SLIDES = slides.length;
