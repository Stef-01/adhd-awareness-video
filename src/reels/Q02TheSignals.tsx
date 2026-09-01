import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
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

const LIGHTS = ["thirst", "cold", "tired", "pain"];
// Everything arrives at once. That absent amber stage is the entire reel.
const IGNITE = 156;

/** One dashboard warning light. Dark until it isn't. */
const Light: React.FC<{ x: number; y: number; lit: number; label: string }> = ({
  x,
  y,
  lit,
  label,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle
      r={62}
      fill={lit > 0.5 ? T.ember : "none"}
      stroke={lit > 0.5 ? T.ember : T.blueInk}
      strokeWidth={6}
      opacity={lit > 0.5 ? 1 : 0.7}
    />
    {/* A crude exclamation, so it reads as a warning rather than a dot. */}
    <rect
      x={-7}
      y={-30}
      width={14}
      height={34}
      rx={7}
      fill={lit > 0.5 ? T.paper : T.blueInk}
      opacity={lit > 0.5 ? 1 : 0.55}
    />
    <circle
      cy={20}
      r={8}
      fill={lit > 0.5 ? T.paper : T.blueInk}
      opacity={lit > 0.5 ? 1 : 0.55}
    />
    <text
      y={112}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={600}
      fontSize={32}
      fill={lit > 0.5 ? T.tint : T.blueInk}
    >
      {label}
    </text>
  </g>
);

/**
 * Q02 — interoception, as a dashboard.
 *
 * The brief's animation: the lights stay completely dark for most of the reel,
 * then all four illuminate at once, at maximum, already critical. No warning
 * sequence, no amber stage. Dark to emergency in one frame.
 */
const Dashboard: React.FC = () => {
  const frame = useReelFrame();
  const lit = frame >= IGNITE ? 1 : 0;
  // A single hard flash on ignition, then steady.
  const flash = Math.max(0, 1 - (frame - IGNITE) / 5) * (frame >= IGNITE ? 1 : 0);

  return (
    <AbsoluteFill name="Dashboard" style={{ backgroundColor: T.blueDeep }}>
      <AbsoluteFill style={{ backgroundColor: T.paper, opacity: flash * 0.5 }} />
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The binnacle the lights sit in. */}
        <rect
          x={96}
          y={1120}
          width={888}
          height={420}
          rx={26}
          fill={T.bluePanel}
          opacity={IN(frame, 6, 24)}
        />
        {LIGHTS.map((l, i) => (
          <g key={l} opacity={IN(frame, 14 + i * 6, 20)}>
            <Light x={228 + i * 208} y={1290} lit={lit} label={l} />
          </g>
        ))}
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 90,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        You didn&rsquo;t notice you needed the loo until it was urgent.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.16,
          color: T.tint,
          opacity: IN(frame, IGNITE + 10, 22),
        }}
      >
        No warning stage. Straight to emergency.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Naming it, which is most of what this reel is for. */
const ItHasAName: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="It has a name"
      style={{
        backgroundColor: T.stone,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 34,
      }}
    >
      <Interactive.Div
        name="Word"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Interoception.
      </Interactive.Div>

      <Interactive.Div
        name="Def"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: T.deep,
          opacity: IN(frame, 28, 22),
        }}
      >
        Reading your own body&rsquo;s signals. Widely reported as unreliable with
        ADHD.
      </Interactive.Div>

      <Interactive.Div
        name="Close"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.16,
          color: T.ember,
          opacity: IN(frame, 58, 22),
        }}
      >
        Not you being dramatic. Not you being careless.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const Q02TheSignals: React.FC = () => (
  <AbsoluteFill name="Q02 You do not notice the signals" style={{ backgroundColor: T.blueDeep }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={186} name="Dashboard">
        <Dashboard />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={136} name="It has a name">
        <ItHasAName />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="Q02"
          line="Worth mentioning. It changes what a clinician looks at."
          signature="Set an alarm for water. It is not silly if the signal never arrives."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
