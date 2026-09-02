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
 * SA34 — 46% and 46%.
 *
 * [sourced] Hudson et al. Cost and waiting named in exactly the same share
 * of 480 submissions.
 *
 * BOTH NUMBERS ARE THE SAME CONSTANT ON SCREEN. The claim is that they are
 * equal and a two-pixel discrepancy would become the takeaway — the same
 * discipline as RS02's two bars.
 */

export const SA34FortySixTwice: React.FC = () => (
  <Ticker
    name="SA34 forty six twice"
    length="s12"
    value="46%"
    unit="named cost. And 46% named waits"
    context="Exactly level. Fixing one leaves the other."
    source="Hudson et al., IJERPH Jan 2026 · 480 submissions · adhdme.au"
    send="Send this to whoever picks one."
  />
);
