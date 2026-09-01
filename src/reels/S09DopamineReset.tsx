import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * S09 — you are not detoxing from anything. Evidence grade T3, and the slate
 * notes the framing is actively harmful.
 *
 * Device: counter. The artefact is a wellness-app onboarding screen, rendered
 * convincingly, and the app is what breaks. Three discrete failures, not a
 * continuous glitch: the label scrambles and resettles as different words, the
 * countdown digit-rolls into a different unit, and the ring snaps back to
 * almost nothing.
 *
 * ⚕ DO NOT SAY: anything implying someone's medication is more of the problem.
 * Nothing here does — the reel's target is a marketing claim, and it ends by
 * granting that the underlying behaviour is reasonable and already has a name.
 */

const CARD = { x: 150, y: 1040, w: 780, h: 706 };
const CX = 540;
const RING_Y = 1436;
const R = 146;
const CIRC = 2 * Math.PI * R;

const BREAK_LABEL = 150;
const BREAK_UNIT = 194;
const BREAK_RING = 238;

const SCRAMBLE = "acgmrtvnliweosud";

/** Eight frames of nonsense, then the new words. Not a continuous glitch. */
const labelAt = (frame: number) => {
  if (frame < BREAK_LABEL) return "Dopamine Reset";
  if (frame < BREAK_LABEL + 8) {
    const n = "Dopamine Reset".length;
    let out = "";
    for (let i = 0; i < n; i++) {
      out += SCRAMBLE[(i * 7 + Math.floor(frame)) % SCRAMBLE.length];
    }
    return out;
  }
  return "wanting, not liking";
};

const unitAt = (frame: number) => {
  if (frame < BREAK_UNIT) return "Day 1 of 7";
  if (frame < BREAK_UNIT + 10) {
    const roll = Math.floor(frame - BREAK_UNIT);
    return `Day 1 of ${(roll * 3) % 10}${roll > 4 ? roll % 10 : ""}`;
  }
  return "12–17 months";
};

const TheApp: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 26);

  // Fills convincingly to 60%, then snaps back to 3% and stays there.
  const filled = frame < BREAK_RING ? 0.6 * smooth((frame - 40) / 90) : 0.03;
  const broken = frame >= BREAK_LABEL;

  return (
    <AbsoluteFill name="The app" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up} transform={`translate(0 ${(1 - up) * 18})`}>
          <rect
            x={CARD.x}
            y={CARD.y}
            width={CARD.w}
            height={CARD.h}
            rx={40}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />

          <text
            x={CX}
            y={1140}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={52}
            fill={broken ? T.ember : T.ink}
          >
            {labelAt(frame)}
          </text>
          <text
            x={CX}
            y={1196}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={32}
            fill={frame >= BREAK_UNIT ? T.ember : T.muted}
          >
            {unitAt(frame)}
          </text>

          <circle cx={CX} cy={RING_Y} r={R} fill="none" stroke={T.line} strokeWidth={20} />
          <circle
            cx={CX}
            cy={RING_Y}
            r={R}
            fill="none"
            stroke={T.bronze}
            strokeWidth={20}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - filled)}
            transform={`rotate(-90 ${CX} ${RING_Y})`}
          />
          <text
            x={CX}
            y={RING_Y + 26}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={78}
            fill={T.ink}
          >
            {Math.round(filled * 100)}%
          </text>

          <rect x={CARD.x + 190} y={1650} width={400} height={72} rx={36} fill={T.ink} />
          <text
            x={CX}
            y={1698}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={32}
            fill={T.paper}
          >
            Continue
          </text>
        </g>

        <Mug x={996} y={1866} color={T.axis} scale={0.58} />
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          You cannot detox from dopamine. It is not a toxin.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const AlreadyHasAName: React.FC = () => (
  <AbsoluteFill name="Already has a name" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        What people actually mean is reasonable. It already has a name.
      </Beat>
      <Sub at={52} color={T.band} size={56}>
        Cutting constant high-intensity stimulation is called stimulus control,
        and it comes from CBT.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const S09DopamineReset: React.FC = () => (
  <AbsoluteFill name="S09 You are not detoxing" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={272} name="The app">
        <TheApp />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Already has a name">
        <AlreadyHasAName />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="S09"
          line="Dopamine is wanting, not liking. A weekend does nothing to it."
          signature="The behaviour is fine. The neuroscience story attached to it is not."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
