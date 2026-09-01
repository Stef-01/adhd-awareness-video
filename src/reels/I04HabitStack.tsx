import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "I04";
const BLOCKS = ["5am start", "cold shower", "journal", "meal prep", "habit tracker"];

const Tower: React.FC<{ built: number; fall: number; scene: number }> = ({ built, fall, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={120} y={1660} width={840} height={9} fill={w.ink} opacity={0.4} />
      {/* The foundation that was never there */}
      <rect
        x={300}
        y={1560}
        width={480}
        height={92}
        rx={10}
        fill="none"
        stroke={w.accent}
        strokeWidth={7}
        strokeDasharray="18 16"
      />
      <text x={540} y={1620} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={38} fill={w.accent}>
        executive function
      </text>
      {BLOCKS.map((b, i) => {
        const on = smooth((built * 200 - i * 26) / 30);
        const tilt = fall * (i + 1) * 7;
        const drop = fall * fall * (i + 1) * 46;
        return (
          <g
            key={b}
            transform={`translate(${540 + fall * (i % 2 ? 60 : -60) * (i + 1) * 0.5} ${1462 - i * 104 + drop}) rotate(${tilt})`}
            opacity={on}
          >
            <rect x={-240} y={-44} width={480} height={92} rx={10} fill={w.ink} />
            <text x={0} y={14} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.base}>
              {b}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const Stacking: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Stacking" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Tower built={smooth((frame - 16) / 110)} fall={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={100}>You cannot habit-stack out of a disability.</Headline>
    </AbsoluteFill>
  );
};

const Collapse: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Collapse" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Tower built={1} fall={smooth((frame - 36) / 60)} scene={1} />
      </svg>
      <Headline color={w.ink} size={96}>Every habit needs the thing you are short of.</Headline>
    </AbsoluteFill>
  );
};

const NotAReplacement: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not a replacement" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={420}>Systems help.</Headline>
      <Sub color={w.soft} at={30} top={660} size={58}>
        They do not replace being assessed and supported.
      </Sub>
    </AbsoluteFill>
  );
};

export const I04HabitStack: React.FC = () => (
  <AbsoluteFill name="I04 Habit stacking" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="Stacking"><Stacking /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="Collapse"><Collapse /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={113} name="Not a replacement"><NotAReplacement /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Support is not a productivity hack." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
