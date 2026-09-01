import { grotesk } from "../adhd/fonts";
import { T } from "../theme";
import { SendCard, SendCut } from "./shared/SendCut";

/**
 * SC19 — "executive dysfunction." Send cut, Block D.
 *
 * NO MARK. The phrase is correct; it is just unusable in the room where it
 * matters. A parent saying "executive dysfunction" to a teacher gets a nod and
 * nothing changes. The four plain sentences are the version that produces an
 * adjustment, and each maps to one thing a teacher can actually do.
 *
 * With no mark there is no animation before frame 20, so the card carries S2 —
 * its rows begin at 14.
 *
 * DO NOT SAY the clinical term is wrong or pretentious. It is the right word in
 * a report. This is about which room you are in.
 */

const PLAIN = [
  "he cannot start without a first step",
  "she loses the instruction on the way",
  "the effort is there and it will not turn on",
  "finishing is harder than beginning",
];

export const SC19SayItPlainly: React.FC = () => (
  <SendCut
    name="SC19 Say it plainly"
    claim={["“Executive", "dysfunction.”"]}
    mark="none"
    counter="Nobody acts on that."
    turn={["Say the version a teacher", "can do something with."]}
    send="Send this to the teacher, in these words."
    source="The right word in a report is the wrong word in a meeting · adhdme.au"
    artefact={
      <SendCard y={880} height={430} at={14}>
        {PLAIN.map((p, i) => (
          <g key={p}>
            <rect x={140} y={942 + i * 92} width={8} height={40} rx={4} fill={T.ember} />
            <text x={186} y={976 + i * 92} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.paper}>
              {p}
            </text>
          </g>
        ))}
      </SendCard>
    }
  />
);
