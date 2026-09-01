import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * CM01 — you are not a bad friend. Series CM, in common.
 *
 * The strongest single idea in the recon and the proof of the whole block. The
 * original is one slide of a seven-slide carousel titled "hills I will die on
 * as an ADHD therapist", and it is the slide people screenshot.
 *
 * THE EXCULPATION RULE, WHICH IS THE BLOCK'S ONLY HARD FORMAL CONSTRAINT.
 * Every CM reel ends on two clauses where the second removes blame, and that
 * sentence is the last thing on screen. Not a sub under it, not a qualifier
 * after it. The recon does this every single time — "your capacity ran out,
 * your love didn't" — and it is the sentence a person forwards to someone who
 * has been quietly deciding they do not matter to them.
 *
 * THE MECHANISM HAS TO BE ON SCREEN OR IT IS JUST REASSURANCE. The three-step
 * loop is the reel: capacity runs out, time passes, and the shame about the
 * time passing makes reaching out harder than the original thing ever was. A
 * reel that says "you are not a bad friend" and stops is a poster.
 *
 * THE SEND IS THE POINT AND IT POINTS BOTH WAYS. Some viewers send this to the
 * friend they went quiet on, as an explanation. Some send it to the friend who
 * went quiet on them. The end line has to work in both directions, which is why
 * it does not say "explain this to them".
 *
 * ✎ LIVED-EVIDENCE GATE. The loop described here should be checked against
 * something real before it ships — the qualitative literature on ADHD and
 * friendship, or our own community with permission. It is the most recognisable
 * thing on the slate, which is exactly why "it sounds right" is not enough.
 *
 * DO NOT SAY that the other person is fine about it, and do not tell anyone
 * their friendships are undamaged. Some are. The claim is about cause, not
 * consequence: the distance was capacity, not indifference.
 *
 * CROSS-REFERENCE K04, which is about the friendship you let drift, and CM16,
 * which is this reel told from the other side.
 */

/** Three states, and the third is the one nobody describes. */
const STEPS = [
  { at: 70, label: "capacity", note: "runs out first" },
  { at: 150, label: "time", note: "passes without a decision" },
  { at: 230, label: "shame", note: "makes the reply harder than the silence" },
];

const TheLoop: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="The loop" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {STEPS.map((s, i) => {
          const on = smooth((frame - s.at) / 24);
          const y = 920 + i * 200;
          return (
            <g key={s.label} opacity={on}>
              <rect x={90} y={y} width={900} height={160} rx={14} fill={T.paper} stroke={T.line} strokeWidth={3} />
              <rect x={90} y={y} width={10} height={160} rx={5} fill={i === 2 ? T.ember : T.axis} />
              <text x={140} y={y + 68} fontFamily={grotesk} fontWeight={800} fontSize={46} letterSpacing={-2} fill={T.ink}>
                {s.label}
              </text>
              <text x={140} y={y + 122} fontFamily={grotesk} fontWeight={500} fontSize={32} fill={T.muted}>
                {s.note}
              </text>
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={92}>
          You are not a bad friend.
        </Beat>
        <Sub at={30} color={T.muted} size={42}>
          You did not disappear because you stopped caring.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const Exculpation: React.FC = () => (
  <AbsoluteFill name="Exculpation" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Sub at={0} color={T.band} size={54}>
        Overwhelm created the distance.
      </Sub>
      {/* The last thing on screen. Nothing follows it — see the header. */}
      <Beat at={30} color={T.paper} size={86}>
        Shame is what kept you there.
      </Beat>
    </Payoff>
  </AbsoluteFill>
);

export const CM01NotABadFriend: React.FC = () => (
  <AbsoluteFill name="CM01 You are not a bad friend" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="The loop">
        <TheLoop />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Exculpation">
        <Exculpation />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="CM01"
          line="The gap was capacity. It was never the caring."
          signature="Works in both directions — the friend who went quiet, and the friend who was left waiting."
          send="Send this to the one you owe a reply."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
