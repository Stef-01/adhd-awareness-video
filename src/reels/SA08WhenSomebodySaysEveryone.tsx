import { Pasteable } from "./shared/SimpleAdvocacy";

/**
 * Slate 5, block one — the pasteable. Pre-populated text on screen, held
 * still, with an instruction to copy it. The cheapest intervention in the
 * 2026 literature and one this library had never used.
 *
 * IF THE VIEWER STILL HAS TO WRITE SOMETHING, IT IS NOT A PASTEABLE.
 *
 * SA08 — what to say when somebody says everyone's got it.
 *
 * One sentence that ends the exchange without needing to win it. The whole
 * point is that it does not invite a debate — SC01 is the reel for people
 * who want the argument.
 *
 * [sourced] via SC01 and TR09.
 */

export const SA08WhenSomebodySaysEveryone: React.FC = () => (
  <Pasteable
    name="SA08 when somebody says everyone has it"
    length="s12"
    headline={["One sentence.", "Then change the subject."]}
    lines={["“Prevalence has not moved.", "Diagnosis has. Those are", "two different numbers.”"]}
    source="Massuti 2021, via Cortese, JAMA Netw Open 2026 · adhdme.au"
    send="Send this to whoever keeps saying it."
  />
);
