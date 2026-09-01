import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX16 — the school meeting, start to finish.
 *
 * Aimed at a parent the night before.
 *
 * [needs sourcing] on what a plan must legally contain, which differs by
 * state and by sector. **Do not state a legal requirement we have not
 * verified for the reader's jurisdiction** — the deck says what to ask for
 * rather than what they are entitled to, which is defensible everywhere.
 *
 * DO NOT MAKE THE TEACHER THE ENEMY. Most of them have thirty children and
 * no training in this, and a parent who arrives adversarial gets less. The
 * deck's posture is collaborative and says so.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "The school meeting, start to finish.",
    sub: "What to do before, what to say in it, and the part everybody forgets afterwards.",
  },
  {
    kind: "mechanism",
    title: "What this meeting is actually for",
    body: "It is not to prove anything and it is not to allocate blame. It is to get specific, written adjustments that survive a change of teacher. Everything below is aimed at that one outcome.",
    note: "A verbal agreement lasts until the next staff change.",
  },
  {
    kind: "list",
    title: "Before — get it in writing first",
    body: "An email before the meeting means the record starts with your version, not with somebody's memory of it.",
    items: [
      "Email your concerns before the meeting",
      "One page, dated, with examples",
      "Ask who will be attending",
      "Ask for the meeting notes afterwards",
    ],
  },
  {
    kind: "list",
    title: "Bring three examples, not ten",
    body: "Three specific examples move a meeting. Ten general ones become a conversation about parenting.",
    items: [
      "One about starting work",
      "One about finishing it",
      "One about the end of the day",
      "Each with a date and what happened",
    ],
  },
  {
    kind: "list",
    title: "Ask for these, by name",
    body: "Ask for adjustments, not for sympathy. An adjustment can be written down.",
    items: [
      "Instructions in writing, not only spoken",
      "One deadline at a time",
      "A place to go when it is too loud",
      "Extra time, and who decides it",
    ],
  },
  {
    kind: "list",
    title: "The sentence that changes the room",
    body: "Four questions. Each one produces a document or reveals that there is not one.",
    items: [
      "\"What is written into the plan, exactly?\"",
      "Then wait for the answer.",
      "\"Can I have a copy of it?\"",
      "\"When will we review it?\"",
    ],
  },
  {
    kind: "mechanism",
    title: "If they say he is fine at school",
    body: "Coping at school and struggling at home are both true at once and neither person is lying. Say that out loud early, because the alternative is a meeting where everybody quietly decides somebody is exaggerating — usually you.",
    note: "The child hears that disagreement. That is the actual cost of it.",
  },
  {
    kind: "list",
    title: "Afterwards — the part everybody skips",
    body: "The follow-up email is what turns a good meeting into a plan.",
    items: [
      "Email a summary of what was agreed",
      "Ask them to confirm it in reply",
      "Diarise the review date yourself",
      "Keep it all in one place",
    ],
  },
  {
    kind: "close",
    first: "You are not a difficult parent.",
    second: "You are asking for something writable.",
    instruction: "Send this to whoever has a meeting this term.",
  },
];

export const CX16TheSchoolMeeting: React.FC = () => (
  <CarouselDeck running="The school meeting, start to finish" slides={slides} />
);

export const CX16_SLIDES = slides.length;
