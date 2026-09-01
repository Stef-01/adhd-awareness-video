import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC23 — "great awareness month." Send cut, Block A, posted on 1 November.
 *
 * UNDERLINE. It probably was a good month, and saying otherwise would be
 * churlish and untrue. What the underline marks is that the sentence describes
 * the month rather than the year.
 *
 * SCHEDULED, NOT EVERGREEN. This is the only cut in the tier with a date
 * attached to it — it lands on 1 November or it does not land at all, because
 * the whole device is the morning after.
 *
 * DO NOT SAY that awareness work is pointless. Two columns, and the left one is
 * genuinely full.
 */

const CHANGED = ["more people asked", "more people looked", "more people knew the word"];

export const SC23NovemberFirst: React.FC = () => (
  <SendCut
    name="SC23 November first"
    claim={["“Great awareness", "month.”"]}
    mark="underline"
    markWidths={[640, 320]}
    counter="Same wait this morning."
    turn={["Awareness was never", "the bottleneck."]}
    send="Send this on the first."
    source="Posted 1 November, deliberately · adhdme.au"
    artefact={
      <SendCard y={880} height={430}>
        <text x={140} y={956} fontFamily={grotesk} fontWeight={700} fontSize={26} letterSpacing={3} fill={T.grey}>
          WHAT CHANGED
        </text>
        {CHANGED.map((c, i) => (
          <text key={c} x={140} y={1026 + i * 62} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.paper}>
            {c}
          </text>
        ))}
        <rect x={140} y={1216} width={800} height={2} fill={T.slate} />
        <text x={140} y={1274} fontFamily={grotesk} fontWeight={700} fontSize={34} fill={T.band}>
          What did not: the number of clinicians.
        </text>
      </SendCard>
    }
  />
);
