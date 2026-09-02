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
 * SA29 — 480.
 *
 * [sourced] Hudson et al., IJERPH, January 2026, read at source 1 Sep 2026.
 * 480 of 505 individual submissions; 25 were held back for validation.
 *
 * Draws SV01 and CX24.
 */

export const SA29FourEighty: React.FC = () => (
  <Ticker
    name="SA29 four hundred and eighty"
    length="s10"
    value="480"
    unit="people wrote to a Senate inquiry"
    context="Then somebody read all of them and counted."
    source="Hudson et al., IJERPH Jan 2026 · read at source · adhdme.au"
    send="Send this to whoever says nobody said."
  />
);
