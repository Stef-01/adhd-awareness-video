import { Pasteable } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block one — the pasteable. Pre-populating the message is the
 * cheapest intervention in the whole 2026 literature, worth about 30% more
 * shares on its own, and this library had never once put text on screen for
 * somebody to copy. Every send line we have asks the viewer to compose
 * something.
 *
 * THE TEXT HOLDS STILL. Nothing animates over the block, and the
 * instruction arrives once and then stops. A viewer has to be able to
 * screenshot the frame or type it out, and both need the words unmoving and
 * unobstructed.
 *
 * IF THE VIEWER STILL HAS TO WRITE SOMETHING, IT IS NOT A PASTEABLE.
 *
 * SA02 — what to say to your GP.
 *
 * NOTHING CLINICAL, AND THE LINE IS DELIBERATE. This is a script for asking
 * a question, not advice about treatment. Nothing here says what care
 * anybody should have. If an edit adds a recommendation it needs ⚕ before
 * build, not before posting.
 *
 * Draws SC24 and CX14. Do not teach distrust of GPs — ADHDme is a directory
 * of clinicians and the posture is towards the doctor.
 */

export const SA02WhatToSayToYourGp: React.FC = () => (
  <Pasteable
    name="SA02 what to say to your gp"
    length="s12"
    headline={["Say this. Then", "stop talking."]}
    lines={["“I think this might be ADHD.", "It has been like this since school.", "Here is what it costs me now.", "Can we talk about a referral?”"]}
    source="A script for asking. Not advice about treatment · adhdme.au"
    send="Send this to whoever keeps putting it off."
  />
);
