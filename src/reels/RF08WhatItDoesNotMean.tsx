import { BriefReel } from "./shared/SlateFour";

/**
 * RF08 — what "your GP can now do it" does not mean. Series RF.
 *
 * THE MOST IMPORTANT REEL IN THE BLOCK. Almost every reader will get this
 * wrong, and getting it wrong costs them an appointment, a fee and several
 * weeks.
 *
 * Trained versus untrained, endorsed prescriber versus not, initiating
 * versus continuing, adults versus children, and diagnosing versus
 * prescribing — these are five separate distinctions and the headlines
 * collapsed all of them into "GPs can do ADHD now".
 *
 * [needs sourcing] on every distinction, per state. **Do not state a rule
 * for a jurisdiction we have not checked this month.**
 *
 * Block rule, inherited from TR11: we do not draw the map. Check your own
 * state at source.
 *
 * DO NOT DISCOURAGE ANYONE FROM ASKING. The reel's last move is still "ask
 * your practice", because the answer varies and the only reliable way to
 * find out is to ask.
 */

export const RF08WhatItDoesNotMean: React.FC = () => (
  <BriefReel
    name="RF08 What your GP can now do, and cannot"
    code="RF08"
    length="l"
    headline="“GPs can do ADHD now.”"
    sub="Five different things got compressed into that sentence, and which of them applies to you decides whether the appointment is any use."
    art={{"kind": "steps", "items": ["Trained, or any GP at all?", "Diagnose, or only continue treatment?", "Adults, children, or both?", "Your state, or the one in the headline?"], "markLast": true}}
    turnA="The headline collapsed five things."
    turnB="Ask your practice which one you get."
    endLine="Ask before you book, not after."
    endSignature="Block rule, inherited from TR11: we do not draw the map. Check your own state at source."
    send="Send this to whoever just booked with their GP."
  />
);
