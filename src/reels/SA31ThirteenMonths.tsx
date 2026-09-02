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
 * SA31 — 13.
 *
 * Months between the committee reporting and the government answering.
 *
 * [needs sourcing] on both dates. REVIEW BY: never — this one is history
 * and will not move again.
 *
 * DO NOT SAY THE DELAY WAS DELIBERATE. Government responses are routinely
 * late for boring reasons. The number is the point.
 */

export const SA31ThirteenMonths: React.FC = () => (
  <Ticker
    name="SA31 thirteen months"
    length="s10"
    value="13"
    unit="months to reply"
    context="Seven hundred people had written in."
    source="Late for ordinary reasons. Still thirteen months · adhdme.au"
    send="Send this to whoever wrote one."
  />
);
