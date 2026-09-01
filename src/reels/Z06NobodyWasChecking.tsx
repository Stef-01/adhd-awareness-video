import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { Kid } from "../adhd/graphics/Kid";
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

const COLS = 6;
const ROWS = 5;
const GX = 150;
const GY = 1160;
const CW = 156;
const CH = 132;

/**
 * Z06 — the class photo.
 *
 * The brief: hold the photograph completely still for six seconds, then circle
 * five children out of thirty, slowly, twenty-five years late. The circles are
 * the only motion in the reel. One child near the front is deliberately more
 * animated than the rest so the eye goes there first — and is not one of the
 * five.
 */
const DECOY = 15; // front row, fidgeting, and never circled
const FOUND = [3, 22, 9, 27, 14]; // the quiet ones, in the order they are noticed

const ClassPhoto: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Class photo" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The photograph itself: a mount, a border, a year. */}
        <rect
          x={96}
          y={1096}
          width={888}
          height={730}
          rx={8}
          fill={T.paper}
          opacity={IN(frame, 0, 22)}
        />
        <rect
          x={120}
          y={1120}
          width={840}
          height={620}
          fill={T.stone}
          opacity={IN(frame, 0, 22)}
        />
        <text
          x={540}
          y={1792}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={38}
          fill={T.muted}
          opacity={IN(frame, 10, 22)}
        >
          1996
        </text>

        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const c = i % COLS;
          const r = Math.floor(i / COLS);
          // Only the decoy moves, and only in the first two seconds.
          const fidget =
            i === DECOY ? Math.sin(frame * 0.3) * (1 - smooth(frame / 60)) : 0;
          return (
            <g
              key={i}
              transform={`translate(${GX + c * CW} ${GY + r * CH - Math.abs(fidget) * 10}) scale(0.92)`}
              opacity={IN(frame, 4, 24)}
            >
              <Kid
                color={T.ink}
                armL={i === DECOY ? 34 + fidget * 26 : 12}
                armR={i === DECOY ? -34 - fidget * 26 : -12}
                legL={i === DECOY ? -14 * fidget : 5}
                legR={i === DECOY ? 14 * fidget : -5}
              />
            </g>
          );
        })}

        {/* The circles. Nothing else in this reel moves after frame 60. */}
        {FOUND.map((cell, k) => {
          const c = cell % COLS;
          const r = Math.floor(cell / COLS);
          const at = 92 + k * 30;
          const on = smooth((frame - at) / 26);
          return (
            <circle
              key={cell}
              cx={GX + c * CW}
              cy={GY + r * CH - 34}
              r={62}
              fill="none"
              stroke={T.band}
              strokeWidth={7}
              strokeDasharray={2 * Math.PI * 62}
              strokeDashoffset={2 * Math.PI * 62 * (1 - on)}
              transform={`rotate(-90 ${GX + c * CW} ${GY + r * CH - 34})`}
            />
          );
        })}
      </svg>

      <Interactive.Div
        name="Quote"
        style={{
          position: "absolute",
          left: 90,
          top: 248,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 96,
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
        &ldquo;Everyone&rsquo;s getting diagnosed lately.&rdquo;
      </Interactive.Div>

      <Interactive.Div
        name="Turn"
        style={{
          position: "absolute",
          left: 90,
          top: 620,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 64,
          lineHeight: 1.14,
          color: T.band,
          // Lands after the third circle, once the pattern is legible.
          opacity: IN(frame, 176, 26),
        }}
      >
        Everyone&rsquo;s asking lately.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The line the whole reel exists to deliver. */
const NobodyChecked: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Nobody checked"
      style={{
        backgroundColor: T.ember,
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
        name="Setup"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 58,
          lineHeight: 1.18,
          color: T.soft,
          opacity: IN(frame, 0, 18),
        }}
      >
        The forty-year-olds being diagnosed now were exactly like this at nine.
      </Interactive.Div>

      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 0.97,
          letterSpacing: -5,
          color: T.ink,
          opacity: IN(frame, 28, 20),
          scale: interpolate(frame, [28, 62], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        Nobody was checking.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const Z06NobodyWasChecking: React.FC = () => (
  <AbsoluteFill name="Z06 Nobody was checking" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={256} name="Class photo">
        <ClassPhoto />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={124} name="Nobody checked">
        <NobodyChecked />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="Z06"
          line="Getting by is not the same as being fine."
          signature="Prevalence has not moved in thirty years. Detection has."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
