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
 * SA30 — 1.
 *
 * The smallest number on the slate and the loudest. One recommendation of
 * fifteen fully supported.
 *
 * [needs sourcing] on the count — open the government response and count
 * the categories yourself before this ships. "One fully supported" is a
 * summary, and summaries are what X02 taught us to check.
 */

export const SA30OneOfFifteen: React.FC = () => (
  <Ticker
    name="SA30 one of fifteen"
    length="s10"
    value="1"
    unit="of fifteen recommendations"
    context="Fully supported. The rest were noted."
    source="Count the response categories yourself before quoting · adhdme.au"
    send="Send this to whoever votes there."
  />
);
