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
 * SA35 — 8.
 *
 * Jurisdictions, each with its own ADHD prescribing rules, for one
 * condition.
 *
 * [sourced] in outline via RF07 and Z01. DO NOT DRAW THE MAP — the block
 * rule from TR11 holds. The number is the finding; the detail is not.
 */

export const SA35EightJurisdictions: React.FC = () => (
  <Ticker
    name="SA35 eight jurisdictions"
    length="s10"
    value="8"
    unit="sets of rules. One condition"
    context="Each built its own. Nobody built one."
    source="We do not draw the map. Check your own state · adhdme.au"
    send="Send this to anyone moving state."
  />
);
