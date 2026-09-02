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
 * SA37 — 86%.
 *
 * [sourced] Hudson et al. Of the people who wrote to the inquiry, 86% were
 * women.
 *
 * NOT A CLAIM ABOUT PREVALENCE, AND THE REEL IS CAREFUL. It is a claim
 * about who turns up to a written process, which is a different and more
 * interesting finding — the authors name it as participation bias
 * themselves.
 */

export const SA37EightySix: React.FC = () => (
  <Ticker
    name="SA37 eighty six per cent"
    length="s12"
    value="86%"
    unit="of the submissions were from women"
    context="Not who has it. Who wrote in about it."
    source="Participation bias, named by the authors · adhdme.au"
    send="Send this to whoever reads submissions."
  />
);
