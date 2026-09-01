import { CarouselDeck, type Slide } from "./shared/CarouselDeck";

/**
 * CX01 — five sleep patterns you have and never counted.
 *
 * The direct answer to the best-performing post in the recon: ten slides, 1,126
 * sends against 1,250 likes, the highest send-to-like ratio in the whole
 * teardown by a factor of nearly three. This is the honest version of it.
 *
 * WHAT WE TOOK. The numbered set, the ✗/✓ pair on one slide, the document
 * furniture, and the exculpation on the last slide. All four are the reason it
 * travelled.
 *
 * WHAT WE DID NOT TAKE. The 87%. It appears in the original's hook, body and
 * caption and there is nothing visible behind it. This deck says "most people"
 * and loses nothing — the reader who recognises three of five patterns does not
 * need a percentage to believe it, and a clinician directory publishing a
 * fabricated statistic hands every sceptic exactly what they are looking for.
 *
 * AND WE DID NOT TAKE THE DOSING. The original's ✓ panel recommends low-dose
 * melatonin behind a "discuss with your doctor" hedge. That hedge does not do
 * what it looks like it does. ⚕ — every ✓ panel here is environmental or
 * behavioural: a stop time, a light, a notepad, a consistent wake. Nothing about
 * medicine, and if an edit adds any it needs sign-off before build.
 *
 * ✎ Five patterns, drawn from LE01, LE02, LE03 and the delayed-phase
 * literature. Before this posts, somebody who lives it should read every ✗ panel
 * and say whether it is their week or a stranger's guess at it.
 *
 * DO NOT SAY everyone with ADHD has these, and do not imply the late window is
 * a gift. It is real, it is not chosen, and it is expensive.
 */

const slides: Slide[] = [
  {
    kind: "hook",
    head: "Five sleep patterns you have and never counted.",
    sub: "Not insomnia. Five specific things you have probably been doing for twenty years and never once connected to ADHD.",
  },
  {
    kind: "mechanism",
    title: "Why sleep and ADHD are the same system",
    body: "The systems that regulate attention and impulse also regulate the sleep-wake cycle. When they are dysregulated during the day they are dysregulated at night. Sleep trouble in ADHD is not a side effect of a busy mind — it is the same wiring, running after dark.",
    note: "Which is why none of what follows responds to trying harder at bedtime.",
  },
  {
    kind: "pattern",
    n: 1,
    title: "The brain that finally starts at 10pm",
    body: "The house goes quiet, the competing input drops, and focus arrives for the first time all day — at the hour when it is least useful.",
    looks: [
      "Starts at 10pm what was impossible at 2pm.",
      "Cannot stop once it has started.",
      "The best work of the week, midnight to 3am.",
    ],
    helps: [
      "A hard stop, set before the window opens.",
      "A wind-down task good enough to swap in.",
      "The same wake time, weekends included.",
    ],
  },
  {
    kind: "pattern",
    n: 2,
    title: "Called a night owl your whole life",
    body: "A body clock running two or three hours behind the one everybody else is on. Described as a personality trait for thirty years by people who never asked why.",
    looks: [
      "Cannot sleep before midnight, however tired.",
      "Wakes exhausted, every single day.",
      "Most alert at the hour work ends.",
    ],
    helps: [
      "Bright light within half an hour of waking.",
      "The same wake time, weekends included.",
      "Judge the day by output, not by hours.",
    ],
  },
  {
    kind: "pattern",
    n: 3,
    title: "Awake at 3am, and completely alert",
    body: "Not tired-awake. Switched on, with nothing to point it at, at the worst hour of the night to have anything to think about.",
    looks: [
      "Wakes at 3am. Mind already running.",
      "An hour or two before sleep returns.",
      "Called a light sleeper for thirty years.",
    ],
    helps: [
      "No phone — light and content both wake it.",
      "A notepad for whatever arrived.",
      "A slow, dull anchor. Breathing counts.",
    ],
  },
  {
    kind: "pattern",
    n: 4,
    title: "The wind-down that never winds down",
    body: "Every step of going to bed is a task-switch, and task-switching is the thing that is impaired. So the last hour becomes a stall rather than a slope.",
    looks: [
      "Decides to go to bed at 10. Goes at 1.",
      "No memory of where the three hours went.",
      "Getting up off the couch is the hard part.",
    ],
    helps: [
      "Decide the first physical step in advance.",
      "Something that ends — one episode, one song.",
      "Move the phone charger out of the bedroom.",
    ],
  },
  {
    kind: "pattern",
    n: 5,
    title: "The conversation you replay at 2am",
    body: "A four-second exchange from Tuesday, rerun in full, with commentary, at the hour with nothing else in it to compete.",
    looks: [
      "Replays one sentence forty times.",
      "Certain of how it landed. No evidence.",
      "Fine about it by lunchtime, reliably.",
    ],
    helps: [
      "Write the sentence down. Break the loop.",
      "Move rooms. The loop is partly the room.",
      "Give it a time tomorrow, then leave it.",
    ],
  },
  {
    kind: "mechanism",
    title: "What changes if you fix one",
    body: "Sleep deprivation makes every other ADHD symptom worse — attention, impulsivity, emotional regulation, the lot. That works in both directions. This is the rare part of the picture where one small change upstream is worth more than it looks, which is why it is worth starting here rather than anywhere else.",
    note: "Pick one pattern. Not five. Five is the same trap as the fourth planner.",
  },
  {
    kind: "list",
    title: "What this is not",
    items: [
      "Not a diagnosis, and not a screener.",
      "Not a score. Ticks do not add up to anything.",
      "Not advice about any medicine.",
      "Not a claim everyone with ADHD has these.",
      "A reason to raise it with a clinician.",
    ],
  },
  {
    kind: "close",
    first: "You were not bad at sleeping.",
    second: "Nobody had told you it was a symptom.",
    instruction: "Send this to whoever calls you a night owl.",
  },
];

export const CX01SleepPatterns: React.FC = () => (
  <CarouselDeck running="Five sleep patterns you never counted" slides={slides} />
);

export const CX01_SLIDES = slides.length;
