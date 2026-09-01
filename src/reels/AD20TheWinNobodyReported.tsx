import { BriefReel } from "./shared/SlateFour";

/**
 * AD20 — the win nobody reported. Series AD, and the block's last reel.
 *
 * Something that did change, stated without spin.
 *
 * WHY IT IS NOT OPTIONAL. A block that only ever describes failure teaches
 * people that advocacy does not work, and a reader who believes that does
 * not write the email in AD04. This reel is the reason the other nineteen
 * are worth watching.
 *
 * [needs sourcing] and the example must be real. The state prescribing
 * reforms are the obvious candidate — Queensland from December 2025, NSW
 * from March 2026 — and RF04 to RF07 cover them. Check the detail at
 * source; a fabricated win is worse than no win.
 *
 * DO NOT OVERSTATE IT. RF15 exists to say what the reform does not fix, and
 * this reel should not contradict it.
 */

export const AD20TheWinNobodyReported: React.FC = () => (
  <BriefReel
    name="AD20 The win nobody reported"
    code="AD20"
    length="m"
    headline="Something did change."
    sub="Not the framework, and not the funding. But a thing that people asked for repeatedly, and then got."
    art={{"kind": "rows", "items": [{"label": "What was asked for", "note": "prescribing that does not require a specialist forever"}, {"label": "What happened", "note": "every state moved on it inside about a year"}, {"label": "What it took", "note": "submissions, colleges, and a great many emails"}]}}
    turnA="It is not the whole ask."
    turnB="It is proof the asking counts."
    endLine="One thing moved. People moved it."
    endSignature="RF15 says what this does not fix. Both reels are true and they should be posted together."
    send="Send this to whoever gave up on this working."
  />
);
