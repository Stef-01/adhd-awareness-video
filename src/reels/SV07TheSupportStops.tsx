import { BriefReel } from "./shared/SlateFour";

/**
 * SV07 — fifty-nine per cent said the support stops. Series SV.
 *
 * Ongoing support and therapy, the second most requested thing in the
 * corpus. The post-diagnostic gap, with a number attached to it for the
 * first time.
 *
 * CROSS-REFERENCE G06, which is the gap as a documented finding, and LE30,
 * which is the week it produces.
 *
 * [sourced] Read at source 1 Sep 2026
 *
 * DO NOT SAY that diagnosis is the end of the service. For some people it
 * genuinely is not. The finding is that for a majority of the people who
 * wrote in, it was.
 */

export const SV07TheSupportStops: React.FC = () => (
  <BriefReel
    name="SV07 Fifty-nine per cent said the support stops"
    code="SV07"
    length="m"
    headline="Diagnosis is where the service ends."
    sub="Fifty-nine per cent asked for support that continues past the appointment that names it."
    art={{"kind": "stat", "value": "59%", "caption": "asked for ongoing support and therapy", "note": "the second most requested thing, of 480 submissions"}}
    turnA="Assessment is a service."
    turnB="Living with it is not."
    endLine="The system ends where the condition starts."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions."
    send="Send this to whoever was discharged after the report."
  />
);
