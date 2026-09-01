import { LivedEvidenceReel } from "./shared/SlateFour";

/**
 * LE04 — the shower you stood in for forty minutes. Series LE, lived
 * evidence.
 *
 * A task-switching stall in the most ordinary possible setting. Nobody
 * counts this as anything, which is precisely why it belongs in this block:
 * it is evidence that is being lived and discarded daily.
 *
 * ✎ Ordinary enough that inventing it would be easy, which is why it needs
 * a real reader before it ships.
 *
 * DO NOT SAY that this is laziness reframed. The reel's claim is narrower
 * and more useful: getting out is a separate action from being clean, and
 * the second one finished a long time ago.
 */

export const LE04TheShower: React.FC = () => (
  <LivedEvidenceReel
    name="LE04 The shower you stood in for forty minutes"
    code="LE04"
    length="s"
    headline="Forty minutes in a five-minute shower."
    mechanism="Being clean finished a long time ago. Getting out is a different action, and it has not started."
    looks={["Clean within five minutes. Out at forty.", "No memory of the missing time.", "The next thing feels enormous from in there."]}
    helps={["Decide the next action before getting in.", "Something that ends — a song, a timer.", "Put the towel where you will collide with it."]}
    first="You were not being indulgent."
    second="Starting is the part that broke."
    endLine="Stopping one thing and starting another are two jobs."
    endSignature="Only one of them was ever the problem."
    send="Send this to whoever times your showers."
  />
);
