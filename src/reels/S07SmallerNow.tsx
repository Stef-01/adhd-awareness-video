import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const LEFT_W = 380;
const LEFT_H = 254;
const CY = 1330;

/** An envelope with an amount printed on it. Scales as one object. */
const Envelope: React.FC<{
  cx: number;
  scale: number;
  amount: string;
  when: string;
  fill: string;
  ink: string;
}> = ({ cx, scale, amount, when, fill, ink }) => (
  <g transform={`translate(${cx} ${CY}) scale(${scale})`}>
    <rect
      x={-LEFT_W / 2}
      y={-LEFT_H / 2}
      width={LEFT_W}
      height={LEFT_H}
      rx={10}
      fill={fill}
      stroke={ink}
      strokeWidth={6}
    />
    <path
      d={`M ${-LEFT_W / 2} ${-LEFT_H / 2} L 0 24 L ${LEFT_W / 2} ${-LEFT_H / 2}`}
      fill="none"
      stroke={ink}
      strokeWidth={6}
    />
    <text
      x={0}
      y={-10}
      textAnchor="middle"
      fontFamily={slab}
      fontWeight={700}
      fontSize={64}
      fill={ink}
    >
      {amount}
    </text>
    <text
      x={0}
      y={54}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={600}
      fontSize={34}
      fill={ink}
      opacity={0.75}
    >
      {when}
    </text>
  </g>
);

/**
 * S07 — delay discounting, as two envelopes.
 *
 * The brief's animation: the right envelope scales down on both axes across
 * ninety frames on a very slow ease, imperceptible until it crosses under the
 * left. The printed $50 scales with it and never changes. A hairline marks the
 * left envelope's height so the crossing is unmissable.
 */
const TwoEnvelopes: React.FC = () => {
  const frame = useReelFrame();
  // Deliberately slow and linear-feeling so it is not noticed as it happens.
  const shrink = interpolate(frame, [44, 134], [1, 0.62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.5, 0, 0.5, 1),
  });
  const guide = IN(frame, 52, 26);

  return (
    <AbsoluteFill name="Two envelopes" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The hairline that makes the crossing legible. */}
        <line
          x1={90}
          y1={CY - LEFT_H / 2}
          x2={990}
          y2={CY - LEFT_H / 2}
          stroke={T.bronze}
          strokeWidth={3}
          strokeDasharray="12 10"
          opacity={guide * 0.8}
        />

        <Envelope
          cx={300}
          scale={1}
          amount="$20"
          when="today"
          fill={T.paper}
          ink={T.ink}
        />
        <Envelope
          cx={772}
          scale={shrink}
          amount="$50"
          when="next month"
          fill={T.paper}
          ink={T.ink}
        />

        <text
          x={760}
          y={CY + 200}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={36}
          fill={T.ember}
          opacity={smooth((frame - 138) / 26)}
        >
          same fifty dollars
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 246,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Twenty dollars today, or fifty next month?
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: T.deep,
          opacity: IN(frame, 150, 26),
        }}
      >
        The amount never changed. The thing got smaller.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The finding, and its honest size. */
const NotASwitch: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not a switch"
      style={{
        backgroundColor: T.ink,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 36,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
        }}
      >
        It is called delay discounting and it is measurable.
      </Interactive.Div>

      <Interactive.Div
        name="Numbers"
        style={{
          fontFamily: slab,
          fontWeight: 700,
          fontSize: 88,
          color: T.band,
          opacity: IN(frame, 28, 22),
        }}
      >
        d = 0.43 &nbsp;·&nbsp; d = 0.47
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 50,
          lineHeight: 1.26,
          color: T.tint,
          opacity: IN(frame, 56, 24),
        }}
      >
        Two independent analyses. Nearly eight thousand people. A shift in an
        average — not a switch.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const S07SmallerNow: React.FC = () => (
  <AbsoluteFill name="S07 Smaller now beats bigger later" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={196} name="Two envelopes">
        <TwoEnvelopes />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={132} name="Not a switch">
        <NotASwitch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="S07"
          line="Not weak willpower. A different exchange rate on time."
          signature="Which is why shortening the gap between effort and payoff actually works."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
