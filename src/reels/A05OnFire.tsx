import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const R = 168;
const CIRC = 2 * Math.PI * R;

/** The progress ring, drawn from twelve o'clock. */
const Ring: React.FC<{ pct: number; track: string; arc: string; cy: number }> = ({
  pct,
  track,
  arc,
  cy,
}) => (
  <g transform={`rotate(-90 540 ${cy})`}>
    <circle
      cx={540}
      cy={cy}
      r={R}
      fill="none"
      stroke={track}
      strokeWidth={40}
    />
    <circle
      cx={540}
      cy={cy}
      r={R}
      fill="none"
      stroke={arc}
      strokeWidth={40}
      strokeLinecap="round"
      strokeDasharray={CIRC}
      strokeDashoffset={CIRC * (1 - pct)}
    />
  </g>
);

/** Scene one. Twenty-one days go by and the ring does not move. */
const ThreeWeeks: React.FC = () => {
  const frame = useReelFrame();
  const days = Math.min(21, Math.floor(smooth((frame - 20) / 96) * 21));

  return (
    <AbsoluteFill name="Three weeks" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Ring pct={0.012} track="#DFDDD6" arc="#B0632C" cy={1310} />
        <text
          x={540}
          y={1290}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={130}
          fill="#191A17"
          opacity={smooth((frame - 26) / 24)}
        >
          0%
        </text>
        <text
          x={540}
          y={1362}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={38}
          fill="#8A5A16"
          opacity={smooth((frame - 40) / 24)}
        >
          {`day ${days} of 21`}
        </text>

        {Array.from({ length: 21 }, (_, i) => (
          <rect
            key={i}
            x={182 + (i % 11) * 66}
            y={1600 + Math.floor(i / 11) * 66}
            width={44}
            height={44}
            rx={9}
            fill="none"
            stroke="#8A5A16"
            strokeWidth={4}
            opacity={i < days ? 0.9 : 0.25}
          />
        ))}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 244,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 94,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        You cannot start it until it is an emergency.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 690,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#6D3F1F",
          opacity: IN(frame, 96, 26),
        }}
      >
        Three weeks of runway. Nothing.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene two. The night before. The ring goes round in one go. */
const NightBefore: React.FC = () => {
  const frame = useReelFrame();
  const burn = smooth((frame - 34) / 74);

  return (
    <AbsoluteFill name="Night before" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <Ring pct={burn} track="#35342E" arc="#E0A458" cy={1330} />
        <text
          x={540}
          y={1310}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={130}
          fill="#FBFAF7"
        >
          {`${Math.round(burn * 100)}%`}
        </text>
        <text
          x={540}
          y={1382}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={38}
          fill="#E0A458"
          opacity={smooth((frame - 40) / 24)}
        >
          one night
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Then the night before. All of it, brilliantly.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#E9D6B4",
          opacity: IN(frame, 112, 26),
        }}
      >
        And people tell you that you work well under pressure.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The compliment, taken apart. */
const NotAStrength: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not a strength"
      style={{
        backgroundColor: "#B0632C",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 38,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.98,
          letterSpacing: -4,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        You do not.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 64,
          lineHeight: 1.14,
          color: "#FBFAF7",
          opacity: IN(frame, 30, 24),
          translate: interpolate(frame, [30, 62], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Pressure is the only condition your brain will start in.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const A05OnFire: React.FC = () => (
  <AbsoluteFill
    name="A05 Only when it's on fire"
    style={{ backgroundColor: "#E9D6B4" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={162} name="Three weeks">
        <ThreeWeeks />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={168} name="Night before">
        <NightBefore />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={116} name="Not a strength">
        <NotAStrength />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="A05"
          line="Urgency is not a work ethic."
          signature="It is the only ignition you were ever given."
          send="Send this to the manager who says you thrive under pressure."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
