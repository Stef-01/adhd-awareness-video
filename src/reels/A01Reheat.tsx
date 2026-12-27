import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const TIMES = ["9:04 am", "11:20 am", "1:05 pm", "2:12 pm"];

const Microwave: React.FC<{ count: number; body: string; glow: number }> = ({
  count,
  body,
  glow,
}) => (
  <g>
    <rect x={200} y={1180} width={680} height={430} rx={22} fill={body} />
    <rect x={232} y={1214} width={392} height={362} rx={12} fill="#1C0F2B" />
    <rect
      x={232}
      y={1214}
      width={392}
      height={362}
      rx={12}
      fill="#FFF0B5"
      opacity={0.12 + glow * 0.3}
    />
    {/* The mug, going round again */}
    <g transform="translate(400 1440)">
      <rect x={-64} y={-92} width={128} height={140} rx={14} fill="#FFFDF8" />
      <rect x={-64} y={-92} width={128} height={26} rx={10} fill="#9660D8" />
      <path d="M 64 -60 A 34 34 0 0 1 64 8" stroke="#FFFDF8" strokeWidth={16} fill="none" />
      <ellipse cx={0} cy={56} rx={78} ry={16} fill="#33204A" />
    </g>
    <rect x={664} y={1246} width={186} height={92} rx={10} fill="#1C0F2B" />
    <text
      x={757}
      y={1312}
      textAnchor="middle"
      fontFamily={slab}
      fontWeight={700}
      fontSize={58}
      fill="#9660D8"
    >
      {`x${count}`}
    </text>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect
        key={i}
        x={670 + (i % 3) * 62}
        y={1380 + Math.floor(i / 3) * 62}
        width={46}
        height={46}
        rx={8}
        fill="#47325C"
      />
    ))}
  </g>
);

const TheReheats: React.FC = () => {
  const frame = useReelFrame();
  const events = [20, 58, 96, 134];
  const count = events.filter((e) => frame >= e).length;
  const idx = Math.max(0, count - 1);
  const glow = events.reduce(
    (acc, e) => acc + Math.max(0, 1 - Math.abs(frame - e - 8) / 14),
    0,
  );

  return (
    <AbsoluteFill name="The reheats" style={{ backgroundColor: "#FFF0B5" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Microwave count={count} body="#2B193D" glow={Math.min(1, glow)} />
        <text
          x={540}
          y={1760}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={104}
          fill="#2B193D"
        >
          {TIMES[idx]}
        </text>
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Same coffee. Fourth reheat.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const StillNine: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Still nine" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Microwave count={4} body="#FFF0B5" glow={0} />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 104, lineHeight: 0.98,
          letterSpacing: -4, color: "#FFFDF8",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        You made it at nine. It is ten past two.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute", left: 90, top: 600, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 500, fontSize: 56, lineHeight: 1.26, color: "#FFF0B5",
          opacity: interpolate(frame, [44, 68], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        You could not have told anyone where the day went.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TimeBlind: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Time blind"
      style={{
        backgroundColor: "#D4BCFF", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 46,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 800, fontSize: 118,
          lineHeight: 0.96, letterSpacing: -5, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 34], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
        }}
      >
        Not disorganised. Time blind.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 500, fontSize: 58,
          lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [32, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [32, 64], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Time does not pass at a felt rate for everyone. There is a name for it.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const A01Reheat: React.FC = () => (
  <AbsoluteFill name="A01 The fourth reheat" style={{ backgroundColor: "#FFF0B5" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="The reheats"><TheReheats /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={113} name="Still nine"><StillNine /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={97} name="Time blind"><TimeBlind /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd code="A01" line="If today sounded familiar, it is worth asking." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
