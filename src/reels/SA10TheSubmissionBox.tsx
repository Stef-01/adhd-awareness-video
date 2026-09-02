import { Pasteable } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block one — the pasteable. Pre-populated text on screen, held
 * still, with an instruction to copy it. The cheapest intervention in the
 * 2026 literature and one this library had never used.
 *
 * IF THE VIEWER STILL HAS TO WRITE SOMETHING, IT IS NOT A PASTEABLE.
 *
 * SA10 — what to write in the submission box.
 *
 * Four sentences. Draws AD15, CX22 and SV01.
 *
 * [needs sourcing] — read the committee's own guidance before this is
 * built, not a summary of it. Getting it wrong wastes somebody's afternoon
 * and their courage, which is worse than not making the reel.
 *
 * DO NOT PROMISE it will be published or read individually. Most are read
 * in aggregate, and 480 of them became a paper that way.
 */

export const SA10TheSubmissionBox: React.FC = () => (
  <Pasteable
    name="SA10 what to write in the submission box"
    length="s14"
    headline={["Four sentences is", "a whole submission."]}
    lines={["What happened, with dates.", "What it cost, in time and money.", "What would have changed it.", "What you want done."]}
    source="You can ask for your name to be withheld · adhdme.au"
    send="Send this to whoever says nobody hears."
  />
);
