import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const TASKS = ["the tax thing", "call your mum", "that form", "the leak", "an email"];

const Treadmill: React.FC<{ frame: number; belt: string; fig: string; accent: string }> = ({
  frame,
  belt,
  fig,
  accent,
}) => {
  const tread = (frame * 5.2) % 92;
  return (
    <g>
      <defs>
        <clipPath id="rest-belt">
          <rect x={130} y={1610} width={820} height={64} rx={32} />
        </clipPath>
      </defs>
      {/* Lying down. The belt does not care. */}
      <g transform="translate(540 1548) rotate(-90) scale(2.1)">
        <Adult color={fig} armL={-96} armR={94} legL={10} legR={-10} />
      </g>
      <rect x={130} y={1610} width={820} height={64} rx={32} fill={belt} />
      <g clipPath="url(#rest-belt)">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={130 + i * 92 - tread} y={1610} width={30} height={64} fill={accent} opacity={0.34} />
        ))}
      </g>
      <rect x={150} y={1674} width={46} height={116} rx={16} fill={belt} />
      <rect x={884} y={1674} width={46} height={116} rx={16} fill={belt} />
    </g>
  );
};

const StillTired: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Still tired" style={{ backgroundColor: "#B0632C" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Treadmill frame={frame} belt="#191A17" fig="#191A17" accent="#B0632C" />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#191A17",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        A whole weekend off, and you are still exhausted.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NeverStopped: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Never stopped" style={{ backgroundColor: "#E9D6B4" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {TASKS.map((t, i) => {
          const inn = smooth((frame - (20 + i * 26)) / 22);
          return (
            <g key={t} opacity={inn} transform={`translate(0 ${(1 - inn) * 22})`}>
              <rect x={150} y={1004 + i * 96} width={470 + ((i * 61) % 190)} height={70} rx={35} fill="#191A17" />
              <text x={186} y={1050 + i * 96} fontFamily={grotesk} fontWeight={700} fontSize={40} fill="#E9D6B4">
                {t}
              </text>
            </g>
          );
        })}
        <Treadmill frame={frame} belt="#191A17" fig="#191A17" accent="#E9D6B4" />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        You never actually stopped.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const PutItDown: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Put it down"
      style={{
        backgroundColor: "#191A17", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 46,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 800, fontSize: 106,
          lineHeight: 0.98, letterSpacing: -4, color: "#FBFAF7",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 34], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
        }}
      >
        Rest needs you to put something down.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 500, fontSize: 58,
          lineHeight: 1.26, color: "#E9D6B4",
          opacity: interpolate(frame, [36, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [36, 68], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        That is the bit that is missing, and no amount of holiday fixes it.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const B04Rest: React.FC = () => (
  <AbsoluteFill name="B04 Why rest doesn't work" style={{ backgroundColor: "#B0632C" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="Still tired"><StillTired /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={153} name="Never stopped"><NeverStopped /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Put it down"><PutItDown /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={198} name="End card">
        <ReelEnd code="B04" line="Burnout is often where the diagnosis starts." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
