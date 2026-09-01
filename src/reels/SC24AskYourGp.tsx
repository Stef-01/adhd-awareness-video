import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC24 — "I can't afford a psychiatrist." Send cut, Block F, Australian
 * structure.
 *
 * NO MARK. It is usually true, and this reel is the least argumentative in the
 * tier: it hands over a sentence to say in an appointment. Card opens at 14 to
 * carry S2.
 *
 * THIS IS NOT CLINICAL ADVICE AND MUST NOT BECOME ANY. Nothing here says what
 * treatment anyone should have, what medicine exists, or what a GP should do.
 * It is a script for asking a question, which is a different object, and the
 * distinction is the reason this one did not need a clinician gate. If a future
 * edit adds a recommendation, it needs ⚕ before it ships.
 *
 * DO NOT PROMISE that the answer will be yes. Availability varies by state, by
 * practice and by the individual GP, and the last card line says so rather than
 * letting the viewer be disappointed by us.
 */

export const SC24AskYourGp: React.FC = () => (
  <SendCut
    name="SC24 Ask your GP"
    claim={["“I can’t afford", "a psychiatrist.”"]}
    mark="none"
    counter="Start the conversation anyway."
    turn={["Your GP is the", "cheapest first move."]}
    send="Send this to whoever has been putting it off."
    source="A script for asking. Not advice about treatment · adhdme.au"
    artefact={
      <SendCard y={880} height={410} at={14}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          SAY THIS
        </text>
        <text x={140} y={1036} fontFamily={grotesk} fontWeight={700} fontSize={40} fill={T.band}>
          “Can we talk about a
        </text>
        <text x={140} y={1092} fontFamily={grotesk} fontWeight={700} fontSize={40} fill={T.band}>
          referral pathway for this?”
        </text>
        <text x={140} y={1178} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.axis}>
          What is available differs by state and by practice.
        </text>
        <text x={140} y={1226} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.axis}>
          Asking costs one appointment.
        </text>
      </SendCard>
    }
  />
);
