import { InCommonReel } from "./shared/SlateFour";

/**
 * CM10 — you are not a difficult patient. Series CM.
 *
 * Asking twice, forgetting the form, missing the call-back — and then not
 * booking again because of how the last one went. This is the reel a person
 * sends to themselves before an appointment.
 *
 * ✎ Needs a real reader.
 *
 * ⚕ FOR FRAMING. ADHDme is a directory of clinicians. This reel must not
 * teach people that clinicians are the enemy; it says the system is hard to
 * operate and that operating it is the exact skill the condition affects.
 */

export const CM10NotADifficultPatient: React.FC = () => (
  <InCommonReel
    name="CM10 You are not a difficult patient"
    code="CM10"
    length="m"
    headline="You are not a difficult patient."
    sub="Booking, remembering, arriving and following up are four separate executive tasks, and the appointment is the easy one."
    rows={[{"label": "the booking", "note": "a phone call, in hours, on a weekday"}, {"label": "the form", "note": "at home, with the reference number"}, {"label": "the follow-up", "note": "a call back you were not by the phone for"}]}
    first="The appointment was never the hard part."
    second="Everything around it was."
    endLine="Four executive tasks, and one consultation."
    endSignature="Ask for the recall reminder. Most clinics have one and almost nobody asks."
    send="Send this to whoever missed the call-back."
  />
);
