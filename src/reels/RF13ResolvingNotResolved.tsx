import { BriefReel } from "./shared/SlateFour";

/**
 * RF13 — "resolving" is not "resolved". Series RF.
 *
 * One word in a regulator's notice, and what it means at a pharmacy
 * counter.
 *
 * ⚕ and [needs sourcing] on the exact wording used. **Do not paraphrase a
 * regulator.** If the word on screen is not the word in the notice, the
 * reel is making something up about a government agency.
 *
 * CROSS-REFERENCE SC27, which refuses to draw a map for the same reason: a
 * national statement and a local reality are different objects.
 */

export const RF13ResolvingNotResolved: React.FC = () => (
  <BriefReel
    name="RF13 Resolving is not resolved"
    code="RF13"
    length="s"
    headline="“Resolving.”"
    sub="A regulator's word, describing a national supply picture. Your pharmacy is not a national supply picture."
    art={{"kind": "ledger", "left": "WHAT IT MEANS", "right": "WHAT IT DOES NOT", "leftItems": ["supply is", "improving", "at the", "national level"], "rightItems": ["your strength", "is in stock", "at your", "pharmacy today"]}}
    turnA="Both statements are true."
    turnB="Only one is about you."
    endLine="National and local are different objects."
    endSignature="Quote the regulator's word exactly or do not quote it."
    send="Send this to whoever said the shortage is over."
  />
);
