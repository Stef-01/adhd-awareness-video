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
 * SA32 — $4,000.
 *
 * ⚑ REACH-RISK. This is the most shareable number we have and it is the TOP
 * OF A RANGE, not a typical price. The reel says so on screen or it does
 * not ship — a number this arresting, quoted without its qualifier, becomes
 * the number people repeat.
 *
 * [needs sourcing] and REVIEW BY: every twelve months. Draws RF11 and CX30.
 */

export const SA32FourThousand: React.FC = () => (
  <Ticker
    name="SA32 four thousand dollars"
    length="s12"
    value="$4,000"
    unit="at the top of the range"
    context="Typical is nearer $1,400. Both are real."
    source="The top, not the average. Most pay less · adhdme.au"
    send="Send this to whoever was quoted."
  />
);
