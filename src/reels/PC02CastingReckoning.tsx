import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * PC02 — the casting reckoning. Series PC, on screen.
 *
 * Two columns of equal weight: what casting neurodivergent actors in
 * neurodivergent roles fixes, and what it does not. The reel does not resolve
 * it, in the Z03 manner, because it is not resolved.
 *
 * SOURCE: Hollywood Reporter, 19 August 2026 — "TV's Neurodivergent Casting
 * Reckoning", on The Pitt and Love on the Spectrum pushing back on one-note
 * portrayals and broadening who gets cast.
 *
 * BOTH COLUMNS GET THE SAME TREATMENT. Same width, same type, same number of
 * items, and the "doesn't" column is not set in a colder colour. The moment one
 * side looks like the concession, the reel becomes an argument rather than a
 * description, and the argument is not ours to win.
 *
 * DO NOT SAY that only neurodivergent actors may play neurodivergent roles, or
 * that casting is irrelevant. Both positions have serious people behind them
 * and the honest thing to report is the shape of the disagreement.
 *
 * ALSO DO NOT SAY anything that pressures anyone to disclose. The last item in
 * the right-hand column exists precisely because "cast authentically" can
 * become "prove you qualify", which is a real cost borne by real actors.
 *
 * REVIEW BY: August 2027.
 */

/** Pre-broken, like every other column in this build. Splitting on a character
 *  count at render time was the fragile version and it is not worth the cleverness. */
const FIXES = [["detail nobody", "writes"], ["actual", "employment"], ["fewer one-note", "parts"]];
const DOESNT = [["one person is not", "the condition"], ["typecasting into", "the label"], ["pressure to", "disclose"]];

const COL_AT = 80;
const STEP = 40;

const Column: React.FC<{ x: number; head: string; items: string[][]; at: number; accent: string }> = ({
  x,
  head,
  items,
  at,
  accent,
}) => {
  const frame = useReelFrame();
  return (
    <g>
      <rect x={x} y={1060} width={390} height={8} rx={4} fill={accent} opacity={smooth((frame - at) / 20)} />
      <text
        x={x}
        y={1122}
        fontFamily={slab}
        fontWeight={700}
        fontSize={36}
        fill={T.ink}
        opacity={smooth((frame - at) / 20)}
      >
        {head}
      </text>
      {items.map((lines, i) =>
        lines.map((ln, j) => (
          <text
            key={ln}
            x={x}
            y={1216 + i * 110 + j * 40}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={31}
            fill={T.slate}
            opacity={smooth((frame - at - 26 - i * STEP) / 22)}
          >
            {ln}
          </text>
        )),
      )}
    </g>
  );
};

const Artefact: React.FC = () => (
  <AbsoluteFill name="Two columns" style={{ backgroundColor: T.stone }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <Column x={130} head="What it fixes" items={FIXES} at={COL_AT} accent={T.ember} />
      <Column x={560} head="What it does not" items={DOESNT} at={COL_AT} accent={T.blue} />
    </svg>

    <Copy>
      <Beat color={T.ink} size={80}>
        Casting neurodivergent actors in neurodivergent roles. The argument is
        not simple.
      </Beat>
    </Copy>
  </AbsoluteFill>
);

const NotRepresentation: React.FC = () => (
  <AbsoluteFill name="Not representation" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        Casting is one input to representation. It is not the whole of it.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Hollywood Reporter, 19 August 2026.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC02CastingReckoning: React.FC = () => (
  <AbsoluteFill name="PC02 The casting reckoning" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="Two columns">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Not representation">
        <NotRepresentation />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC02"
          line="Nobody should have to disclose to get a part."
          signature="And nobody should have to watch their condition played as a quirk. Both of those are true at once."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
