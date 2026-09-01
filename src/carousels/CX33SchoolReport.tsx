import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX33 — a school report, reread.
 *
 * One report, the same sentences, annotated twice: what it meant then, what
 * it describes now.
 *
 * USE A CONSTRUCTED REPORT. Not a real child's, not a real adult's
 * childhood, not a composite of somebody identifiable. The deck says on
 * slide two that it is constructed, because a reader assuming it is real is
 * a reader who will send us theirs.
 *
 * ✎ The sentences are the ones that recur across the late-diagnosis
 * literature. Before this posts, somebody who has reread their own should
 * confirm these are the phrases.
 *
 * DO NOT SAY A REPORT IS EVIDENCE OF ANYTHING DIAGNOSTIC. A clinician
 * treats it as history, not proof, and the deck says so.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Your school reports say it. Nobody could read it.",
    sub: "The same eight words, filed under two completely different headings, thirty years apart.",
  },
  {
    kind: "mechanism",
    title: "Why this works as an exercise",
    body: "Nothing in the report changes. What changes is the category the sentences get filed under, and that is the whole of what a late diagnosis does to a life — new information, applied backwards, to a record that was always there.",
    note: "The report below is constructed. It is not any real child's.",
  },
  {
    kind: "list",
    title: "\"Bright, but does not apply herself\"",
    body: "The most common sentence in the genre, and the one that does the most damage.",
    items: [
      "Then: not trying hard enough",
      "Now: the gap between capacity and output",
      "The word bright is doing a lot of work",
      "It appears in almost every one of these",
    ],
  },
  {
    kind: "list",
    title: "\"Talks too much in class\"",
    body: "A behaviour that persists across every teacher for eight years is describing something.",
    items: [
      "Then: a discipline note",
      "Now: possibly the only regulation available",
      "Appears every year, every teacher",
      "Nobody asked why it never stopped",
    ],
  },
  {
    kind: "list",
    title: "\"Careless errors\"",
    body: "Careless is a judgement about intent. The pattern is about attention, and they are not the same.",
    items: [
      "Then: not checking the work",
      "Now: the work was done at speed, once",
      "Marks lost on things she knew",
      "Consistent across subjects",
    ],
  },
  {
    kind: "list",
    title: "\"Easily distracted\"",
    body: "Sometimes it is written down plainly and nothing happens, which is its own kind of finding.",
    items: [
      "Then: the closest anybody got",
      "Now: still the closest anybody got",
      "Written, and then not acted on",
      "Nobody followed the sentence anywhere",
    ],
  },
  {
    kind: "mechanism",
    title: "What a clinician will actually do with it",
    body: "Treat it as history, not as proof. Reports help establish that a pattern started early, which the criteria care about, and they are not a diagnostic instrument. Bring them anyway — early evidence is the thing adults most often cannot produce.",
    note: "The box in the garage is worth an hour of looking.",
  },
  {
    kind: "close",
    first: "The report was always describing it.",
    second: "Nobody had the word yet.",
    instruction: "Send this to whoever kept the box.",
  },
];

export const CX33SchoolReport: React.FC = () => (
  <CarouselDeck running="A school report, reread" slides={slides} />
);

export const CX33_SLIDES = slides.length;
