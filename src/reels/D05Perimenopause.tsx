import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const X0 = 120, X1 = 960, TOP = 980, BOT = 1620;
const oest = (t: number) => TOP + 110 + (BOT - TOP - 190) * Math.pow(t, 1.7);
const cope = (t: number) => TOP + 60 + (BOT - TOP - 120) * Math.pow(t, 2.1);

const trace = (f: (t: number) => number, draw: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 40 * draw; i++) {
    const t = i / 40;
    pts.push(`${X0 + (X1 - X0) * t},${f(t)}`);
  }
  return pts.length > 1 ? pts.join(" ") : "";
};

const Chart: React.FC<{ a: number; b: number; muted: string }> = ({
  a,
  b,
  muted,
}) => (
  <g>
    <line x1={X0} y1={BOT} x2={X1} y2={BOT} stroke={muted} strokeWidth={6} />
    <line x1={X0} y1={1370} x2={X1} y2={1370} stroke={muted} strokeWidth={5} strokeDasharray="16 14" />
    <text x={X0} y={1340} fontFamily={grotesk} fontWeight={700} fontSize={34} fill={muted}>
      what life still demands
    </text>
    <polyline points={trace(oest, a)} fill="none" stroke="#FFF0B5" strokeWidth={13} strokeLinecap="round" />
    <polyline points={trace(cope, b)} fill="none" stroke="#9660D8" strokeWidth={13} strokeLinecap="round" />
    <text x={X0} y={TOP + 118} fontFamily={grotesk} fontWeight={700} fontSize={36} fill="#FFF0B5" opacity={a}>
      oestrogen
    </text>
    <text x={X0} y={TOP + 30} fontFamily={grotesk} fontWeight={700} fontSize={36} fill="#9660D8" opacity={b}>
      what you can hold together
    </text>
    <text x={X0} y={BOT + 54} fontFamily={grotesk} fontWeight={600} fontSize={32} fill={muted}>
      38
    </text>
    <text x={X1} y={BOT + 54} textAnchor="end" fontFamily={grotesk} fontWeight={600} fontSize={32} fill={muted}>
      52
    </text>
  </g>
);

const CantHold: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Cant hold a thought" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Chart a={smooth((frame - 26) / 70)} b={0} muted="#8F829A" />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        At 43 you suddenly cannot hold a thought.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TheDrop: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The drop" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Chart a={1} b={smooth((frame - 20) / 80)} muted="#8F829A" />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 96, lineHeight: 1.0,
          letterSpacing: -3, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Perimenopause drops oestrogen for years, not days.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Scaffolding: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Scaffolding gave"
      style={{
        backgroundColor: "#D4BCFF", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 44,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 800, fontSize: 100,
          lineHeight: 0.99, letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 34], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
        }}
      >
        It did not appear at 43.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 500, fontSize: 54,
          lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [30, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        The scaffolding you built at nineteen finally gave. It is one of the
        most common ages for a first ADHD diagnosis in women.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const D05Perimenopause: React.FC = () => (
  <AbsoluteFill name="D05 The second missed window" style={{ backgroundColor: "#2B193D" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="Cant hold"><CantHold /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={161} name="The drop"><TheDrop /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Scaffolding"><Scaffolding /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code="D05" line="Worth raising, not waiting out." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
