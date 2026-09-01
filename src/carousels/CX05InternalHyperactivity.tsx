import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX05 — what internal hyperactivity looks like.
 *
 * The recon's best-liked post, done properly: body still, brain doing laps.
 * This is the presentation most often missed in adults and most often
 * missed in women, because the diagnostic image in the room is a boy who
 * cannot stay in a chair.
 *
 * ⚕ Overlaps with anxiety and the deck must not tell anybody which one they
 * have. It describes and stops.
 *
 * ✎ Drawn from LE10, M02, B04.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Hyperactivity does not always look like hyperactivity.",
    sub: "Sometimes it is a person sitting completely still, and has been for two hours, and has not rested for a minute of it.",
  },
  {
    kind: "mechanism",
    title: "It moved inwards. It did not stop",
    body: "The picture everybody has is a child out of their seat. In a lot of people — and much more often in women — the same restlessness stays entirely internal. The body goes quiet and nothing else does, which is precisely what makes it invisible to everyone including the person.",
    note: "Stillness on the outside is what stops it being assessed.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "Still, and nowhere near at rest",
    body: "On the couch, apparently stopped, with the inside running at full speed and no way to show anyone.",
    looks: [
      "Sitting down, and should be doing something.",
      "TV, phone, planning and worrying at once.",
      "Rarely feels genuinely switched off.",
    ],
    helps: [
      "Give rest one task. Rest is not empty.",
      "Move first, then sit. In that order.",
      "Name it restlessness, not failure.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "A racing mind at a standstill",
    body: "The body is still and the thinking is doing laps — replaying, planning five things, needing something to chew on.",
    looks: [
      "Replaying conversations on a loop.",
      "Planning five things simultaneously.",
      "Needs something to think about, always.",
    ],
    helps: [
      "Put the loop on paper. It stops circling.",
      "One deliberate input — a walk, a podcast.",
      "Stop treating it as a discipline problem.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "The fidget you have stopped noticing",
    body: "Motion leaks out somewhere. Usually somewhere small enough that nobody comments and you no longer register it.",
    looks: [
      "A pen, a foot, a ring, a strand of hair.",
      "Only notices when somebody mentions it.",
      "Worse in meetings. Much worse waiting.",
    ],
    helps: [
      "Let it happen. It is doing a job.",
      "Choose a quiet one deliberately.",
      "Stand at the back if standing helps.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "Talking to fill the gap",
    body: "The restlessness comes out as words — interrupting, finishing sentences, filling every silence before it lands.",
    looks: [
      "Interrupts, apologises, does it again.",
      "Finishes other people's sentences.",
      "Cannot leave a silence alone.",
    ],
    helps: [
      "Something in your hands during the meeting.",
      "Write the thought down instead of saying it.",
      "Tell people what you are doing. It helps.",
    ],
  },
  {
    kind: "mechanism",
    title: "Why this one gets missed",
    body: "Every screening image in the culture is external. A person whose hyperactivity is entirely internal presents as calm, competent and quiet, gets described as a worrier or as highly strung, and is assessed for something else if they are assessed at all.",
    note: "It is the single most common reason an adult woman reaches forty undiagnosed.",
  },
  {
    kind: "list",
    title: "What this is not",
    items: [
      "Not a diagnosis, and not a screener.",
      "Not a score. Ticks add up to nothing.",
      "A reason to raise it with a clinician.",
      "Not the same as anxiety. Not unrelated.",
    ],
  },
  {
    kind: "close",
    first: "You were never lazy on that couch.",
    second: "You were never off duty either.",
    instruction: "Send this to whoever says you never relax.",
  },
];

export const CX05InternalHyperactivity: React.FC = () => (
  <CarouselDeck running="What internal hyperactivity looks like" slides={slides} />
);

export const CX05_SLIDES = slides.length;
