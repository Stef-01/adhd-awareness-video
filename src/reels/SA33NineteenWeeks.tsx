import { Ticker } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block four — the counter. One number, arriving in its final form
 * at frame 0, with no sentence at the end. High arousal, nothing to
 * interpret, nothing to argue with.
 *
 * IT DOES NOT COUNT UP. Counting from zero is a retention device and it
 * spends the first three seconds, which is the window that decides
 * distribution.
 *
 * SA33 — 19 weeks.
 *
 * Average wait for a child, with a tail running to two years.
 *
 * [needs sourcing]. DO NOT FRIGHTEN PARENTS TOWARDS PRIVATE CARE — many
 * cannot afford it and the reel must not imply that waiting is negligence.
 */

export const SA33NineteenWeeks: React.FC = () => (
  <Ticker
    name="SA33 nineteen weeks"
    length="s10"
    value="19"
    unit="weeks, average, for a child"
    context="Some families waited two years."
    source="Waiting is not negligence. Private is not universal · adhdme.au"
    send="Send this to a parent on a list."
  />
);
