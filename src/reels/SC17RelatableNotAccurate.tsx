import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC17 — "this is so me." Send cut, Block G, the credibility set.
 *
 * NO MARK. "This is so me" is a true report of how someone felt reading a list,
 * and marking it would be both rude and wrong. The counter arrives beside it
 * instead. That means this cut has no mark animation, so the card has to be
 * what satisfies S2 — its rows start at frame 14 rather than the usual 130.
 *
 * THE THREE ITEMS ARE DELIBERATELY UNIVERSAL. Every one of them is true of
 * nearly everybody, which is the argument: recognition is not a threshold. What
 * separates the condition is impairment, duration, and how early it started,
 * and that is the line the card ends on.
 *
 * DO NOT SAY that self-recognition is worthless — most of this library exists
 * because someone recognised themselves in something. It is a reason to look,
 * not a finding.
 */

const UNIVERSAL = ["I lose my keys", "I put things off", "I get distracted"];

export const SC17RelatableNotAccurate: React.FC = () => (
  <SendCut
    name="SC17 Relatable not accurate"
    claim={["“This is", "so me.”"]}
    mark="none"
    counter="So is everyone."
    turn={["The test is impairment,", "not recognition."]}
    send="Send this under the symptom list."
    source="Recognising yourself is a reason to look, not a finding · adhdme.au"
    artefact={
      <SendCard y={880} height={452} at={14}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          TRUE OF ALMOST EVERYONE
        </text>
        {UNIVERSAL.map((u, i) => (
          <text key={u} x={140} y={1036 + i * 72} fontFamily={grotesk} fontWeight={500} fontSize={40} fill={T.paper}>
            {u}
          </text>
        ))}
        <rect x={140} y={1230} width={800} height={2} fill={T.slate} />
        <text x={140} y={1288} fontFamily={grotesk} fontWeight={700} fontSize={34} fill={T.band}>
          How much it costs you is the question.
        </text>
      </SendCard>
    }
  />
);
