import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
} from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const Browser: React.FC<{ count: number; nudge?: number }> = ({ count, nudge = 0 }) => {
  const w = 864 / count;
  return (
    <g>
      <rect x={92} y={956} width={896} height={720} rx={22} fill="#FFF0B5" />
      <rect x={108} y={972} width={864} height={688} rx={16} fill="#392651" />
      {Array.from({ length: count }, (_, i) => (
        <g key={i}>
          <rect
            x={112 + i * w}
            y={982}
            width={Math.max(3, w - 4)}
            height={64}
            rx={7}
            fill={i === 3 ? "#9660D8" : "#47325C"}
            transform={i === 3 ? `scale(${1 - nudge * 0.55} 1)` : undefined}
            style={i === 3 ? { transformOrigin: `${112 + i * w + w / 2}px 1014px` } : undefined}
          />
          {w > 26 ? (
            <circle cx={104 + i * w + 15} cy={1014} r={7} fill="#FFF0B5" opacity={0.75} />
          ) : null}
        </g>
      ))}
      <rect x={132} y={1078} width={520} height={20} rx={10} fill="#553F6B" />
      <rect x={132} y={1120} width={380} height={20} rx={10} fill="#47325C" />
      <rect x={132} y={1184} width={816} height={452} rx={14} fill="#47325C" />
    </g>
  );
};

const Multiplying: React.FC = () => {
  const frame = useReelFrame();
  const n = 6 + Math.floor(smooth((frame - 20) / 90) * 35);
  return (
    <AbsoluteFill name="Multiplying" style={{ backgroundColor: "#2B193D" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Browser count={n} />
        <text x={980} y={1810} textAnchor="end" fontFamily={slab} fontWeight={700} fontSize={92} fill="#D4BCFF">
          {n}
        </text>
        <text x={980} y={1856} textAnchor="end" fontFamily={grotesk} fontWeight={600} fontSize={32} fill="#8F829A">
          tabs open
        </text>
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
        You cannot close any of them.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const WhatEachIs: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="What each one is" style={{ backgroundColor: "#FFF0B5" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <rect x={100} y={1088} width={880} height={640} rx={20} fill="#2B193D" />
        {["the tax thing", "that email", "a course you bought", "someone's birthday"].map((t, i) => (
          <g key={t} opacity={smooth((frame - (18 + i * 24)) / 22)}>
            <rect x={140} y={1140 + i * 148} width={800} height={112} rx={14} fill="#3C2854" />
            <circle cx={198} cy={1196 + i * 148} r={16} fill="#9660D8" />
            <text x={244} y={1210 + i * 148} fontFamily={grotesk} fontWeight={700} fontSize={46} fill="#FFFDF8">
              {t}
            </text>
          </g>
        ))}
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Every tab is a thing you were going to do.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const SpringsBack: React.FC = () => {
  const frame = useReelFrame();
  // Tries to close. Doesn't take.
  const nudge = Math.max(0, Math.sin(((frame - 20) % 46) / 46 * Math.PI)) * smooth((frame - 18) / 10);
  return (
    <AbsoluteFill name="Springs back" style={{ backgroundColor: "#D4BCFF" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Browser count={41} nudge={nudge} />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#2B193D",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Closing it means admitting you never will.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute", left: 90, top: 560, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 500, fontSize: 56, lineHeight: 1.26, color: "#4F3076",
          opacity: interpolate(frame, [50, 74], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        So it stays.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const A02Tabs: React.FC = () => (
  <AbsoluteFill name="A02 Forty-one tabs" style={{ backgroundColor: "#2B193D" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="Multiplying"><Multiplying /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={121} name="What each one is"><WhatEachIs /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={89} name="Springs back"><SpringsBack /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd code="A02" line="This has a name, and it is not laziness." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
