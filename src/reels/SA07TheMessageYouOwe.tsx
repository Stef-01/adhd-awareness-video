import { Pasteable } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block one — the pasteable. Pre-populated text on screen, held
 * still, with an instruction to copy it. The cheapest intervention in the
 * 2026 literature and one this library had never used.
 *
 * IF THE VIEWER STILL HAS TO WRITE SOMETHING, IT IS NOT A PASTEABLE.
 *
 * SA07 — the message to the friend you went quiet on.
 *
 * ⚑ REACH-RISK, AND THIS IS THE ONE. The version that travels furthest is
 * the one that reads like a template, and a templated apology is worse than
 * no apology. It has to read as permission to send something badly rather
 * than as a script to perform.
 *
 * So the words are deliberately plain and slightly awkward. If an edit
 * polishes them, the reel stops working. Draws CM01 and LE05.
 */

export const SA07TheMessageYouOwe: React.FC = () => (
  <Pasteable
    name="SA07 the message you owe"
    length="s12"
    headline={["Eleven words.", "Send it badly."]}
    lines={["“I went quiet. It was not", "about you. I am sorry.", "How are you?”"]}
    source="Polished is worse here. Send it badly and soon · adhdme.au"
    send="Send this to the one you owe."
  />
);
