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
 * SA38 — 3%.
 *
 * Adults. Not twenty. Draws SC13.
 *
 * [sourced] roughly 3% in adults and 5% in children, via the consensus
 * literature. DO NOT IMPLY THE LOW NUMBER MEANS A SMALL PROBLEM — three per
 * cent of Australian adults is a city, and the reel says so.
 */

export const SA38ThreePerCent: React.FC = () => (
  <Ticker
    name="SA38 three per cent"
    length="s10"
    value="3%"
    unit="of adults. Not twenty"
    context="Which is still most of a capital city."
    source="Inflating it is the best argument against us · adhdme.au"
    send="Send this under the next stat."
  />
);
