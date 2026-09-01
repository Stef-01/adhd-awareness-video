import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE03 — called a night owl your whole life. Series LE, lived evidence.
 *
 * Delayed sleep phase described as a personality trait for thirty years.
 * The reinterpretation is the entire reel: nothing about the person
 * changes, only the category the behaviour was filed under.
 *
 * ✎ The pattern is documented; whether the sentence describes somebody's
 * actual week is a question for a person who lives it.
 *
 * DO NOT SAY that every night owl has ADHD. Most do not. The claim runs the
 * other way — a lot of people carrying this label were never asked why.
 */

export const LE03NightOwl: React.FC = () => (
  <LivedEvidenceReel
    name="LE03 Called a night owl your whole life"
    code="LE03"
    length="s"
    headline="Called a night owl your whole life."
    mechanism="A body clock running two or three hours behind the one everybody else is on."
    looks={["Cannot sleep before midnight, however tired.", "Wakes exhausted, every single day.", "Most alert at the hour work ends."]}
    helps={["Bright light within half an hour of waking.", "The same wake time, weekends included.", "Judge the day by output, not by hours."]}
    first="It was never a preference."
    second="Nobody ever asked you why."
    endLine="A label is not an explanation."
    endSignature="Thirty years of being described, and nobody asking what was underneath it."
    send="Send this to whoever gave you the nickname."
  />
);
