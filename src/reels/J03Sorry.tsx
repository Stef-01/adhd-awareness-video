import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "J03";
const SORRIES = [
  { t: "sorry I'm late", x: 300, y: 1020, r: -4 },
  { t: "sorry, one more thing", x: 690, y: 1170, r: 5 },
  { t: "sorry, ignore me", x: 290, y: 1320, r: -6 },
  { t: "sorry to bother you", x: 700, y: 1470, r: 4 },
];

const Pile: React.FC<{ shown: number; clear: number; scene: number }> = ({ shown, clear, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {SORRIES.map((s, i) => {
        const on = smooth((shown * 200 - i * 34) / 30) * (1 - clear);
        return (
          <g key={s.t} transform={`translate(${s.x} ${s.y - clear * 90}) rotate(${s.r})`} opacity={on}>
            <rect x={-250} y={-46} width={500} height={92} rx={46} fill={w.ink} />
            <text x={0} y={14} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.base}>
              {s.t}
            </text>
          </g>
        );
      })}
      <g transform="translate(540 1700) scale(2.1)">
        <Adult color={w.ink} armL={10} armR={-10} legL={4} legR={-4} headTilt={-8 + clear * 8} />
      </g>
    </g>
  );
};

const Before: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Before" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Pile shown={smooth((frame - 14) / 120)} clear={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={100}>You apologise before anything goes wrong.</Headline>
    </AbsoluteFill>
  );
};

const Why: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Why" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Pile shown={1} clear={0} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>Twenty years of being the problem will do that.</Headline>
    </AbsoluteFill>
  );
};

const NotAnInconvenience: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not an inconvenience" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Pile shown={1} clear={smooth((frame - 24) / 44)} scene={2} />
      </svg>
      <Headline color={w.ink} size={110}>You are not an inconvenience.</Headline>
      <Sub color={w.soft} at={54} top={640}>
        You were an undiagnosed kid who kept getting told off.
      </Sub>
    </AbsoluteFill>
  );
};

export const J03Sorry: React.FC = () => (
  <AbsoluteFill name="J03 The pre-emptive sorry" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="Before"><Before /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Why"><Why /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Not an inconvenience"><NotAnInconvenience /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="You do not have to keep saying sorry." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
