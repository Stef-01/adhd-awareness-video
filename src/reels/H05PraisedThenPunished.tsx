import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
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

const X0 = 110;
const X1 = 970;
const MID = 1420;

/**
 * The output curve. Flat, then a huge spike on the night of the crisis, then
 * four days below the line. `to` clips it so the same shape can be revealed in
 * two halves across two scenes — the spike is what gets applauded, the trough
 * is what nobody sees, and they have to be the same line for that to land.
 */
const curve = (to: number) => {
  const n = 240;
  const pts: string[] = [];
  for (let i = 0; i <= Math.floor(n * to); i++) {
    const t = i / n;
    let v = Math.sin(t * 30) * 0.03;
    if (t > 0.34 && t < 0.52) v += Math.sin(((t - 0.34) / 0.18) * Math.PI) * 1.0;
    if (t >= 0.52) v -= Math.sin(((t - 0.52) / 0.48) * Math.PI) * 0.52;
    pts.push(`${(X0 + t * (X1 - X0)).toFixed(1)},${(MID - v * 250).toFixed(1)}`);
  }
  return pts.join(" ");
};

/** Scene one. The spike, and the applause that lands on it. */
const TheSpike: React.FC = () => {
  const frame = useReelFrame();
  const draw = Math.min(0.52, smooth((frame - 20) / 70) * 0.52);
  const clap = smooth((frame - 92) / 28);

  return (
    <AbsoluteFill name="The spike" style={{ backgroundColor: "#191A17" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line x1={X0} y1={MID} x2={X1} y2={MID} stroke="#35342E" strokeWidth={5} />
        <polyline
          points={curve(draw)}
          fill="none"
          stroke="#E9D6B4"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {["legend", "absolute hero", "saved us"].map((w, i) => (
          <text
            key={w}
            x={[392, 648, 470][i]}
            y={[968, 1032, 1098][i]}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={40}
            fill="#E0A458"
            opacity={clap * (1 - i * 0.18)}
          >
            {w}
          </text>
        ))}

        <text
          x={X0}
          y={MID + 58}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={32}
          fill="#898781"
          opacity={smooth((frame - 34) / 24)}
        >
          the all-nighter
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
          fontSize: 104,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: "#FBFAF7",
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 28px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        They love you in a crisis.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#E9D6B4",
          opacity: IN(frame, 108, 26),
        }}
      >
        You are the one who pulls the all-nighter and saves it.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene two. The same line, continued. Nobody is watching this part. */
const TheFourDays: React.FC = () => {
  const frame = useReelFrame();
  const draw = 0.52 + smooth((frame - 26) / 76) * 0.48;

  return (
    <AbsoluteFill name="The four days" style={{ backgroundColor: "#E9D6B4" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <line x1={X0} y1={MID} x2={X1} y2={MID} stroke="#8A5A16" strokeWidth={5} opacity={0.5} />
        <rect
          x={X0 + (X1 - X0) * 0.52}
          y={MID}
          width={(X1 - X0) * 0.48 * Math.min(1, smooth((frame - 30) / 70))}
          height={168}
          fill="#B0632C"
          opacity={0.16}
        />
        <polyline
          points={curve(draw)}
          fill="none"
          stroke="#191A17"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={X1}
          y={MID + 226}
          textAnchor="end"
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={36}
          fill="#6D3F1F"
          opacity={smooth((frame - 88) / 26)}
        >
          the four days after
        </text>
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
        Nobody sees what it cost.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 500,
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 52,
          lineHeight: 1.26,
          color: "#6D3F1F",
          opacity: IN(frame, 100, 26),
        }}
      >
        Same person. Same week. No applause for this half.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** Scene three. The system, named. */
const TheDeal: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="The deal"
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
          fontSize: 96,
          lineHeight: 0.99,
          letterSpacing: -4,
          color: "#191A17",
          opacity: IN(frame, 0, 18),
          scale: interpolate(frame, [0, 34], [0.93, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        It rewards the spike and blames you for the crash.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 820,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.16,
          color: "#FBFAF7",
          opacity: IN(frame, 34, 24),
          translate: interpolate(frame, [34, 66], ["0px 24px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        They are the same event.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const H05PraisedThenPunished: React.FC = () => (
  <AbsoluteFill
    name="H05 Praised, then punished"
    style={{ backgroundColor: "#191A17" }}
  >
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={164} name="The spike">
        <TheSpike />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={166} name="The four days">
        <TheFourDays />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={120} name="The deal">
        <TheDeal />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="H05"
          line="Being good in a crisis is not the same as being well."
          signature="The crash is data. It is worth saying out loud."
          send="Send this to the person who only sees you in a crisis."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
