import { BriefReel } from "./shared/SlateFour";

/**
 * RF14 — what the pharmacist can actually do. Series RF.
 *
 * Aimed at the person standing at a counter being told no.
 *
 * ⚕ AND THE GATE IS A BUILD GATE, NOT A POSTING ONE. **This reel needs a
 * pharmacist to read it before it is built.** Scope of practice varies by
 * state and by product and getting it wrong sends somebody to argue with a
 * professional about that professional's own job, which will not help them
 * and will not help us.
 *
 * [needs sourcing] on every line.
 *
 * DO NOT COACH ANYONE TO PRESSURE A PHARMACIST. They are the most
 * accessible clinician in the system and they are also the one taking the
 * abuse in a shortage. The reel's tone is towards them, not at them.
 */

export const RF14WhatThePharmacistCanDo: React.FC = () => (
  <BriefReel
    name="RF14 What the pharmacist can actually do"
    code="RF14"
    length="m"
    headline="The pharmacist is not the obstacle."
    sub="They are the most accessible clinician you have and the one absorbing the shortage on everybody's behalf."
    art={{"kind": "rows", "items": [{"label": "They can often", "note": "check other stock, and tell you who has it"}, {"label": "They may be able to", "note": "speak to your prescriber directly"}, {"label": "They cannot", "note": "invent supply, or change what you were prescribed"}]}}
    turnA="They are absorbing this too."
    turnB="They did not cause it."
    endLine="Ask them what they can do. Not why they will not."
    endSignature="Needs a pharmacist's review before build. Scope of practice varies by state and product."
    send="Send this to whoever is about to lose it at a counter."
  />
);
