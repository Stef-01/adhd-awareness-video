import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "E02";
const VISITS = [
  ["Visit one", "what is actually happening now"],
  ["Visit two", "childhood, school, the whole history"],
  ["Visit three", "collateral, review, and a decision"],
];

const Visits: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {VISITS.map(([title, note], i) => {
        const on = smooth((shown * 200 - i * 40) / 34);
        return (
          <g key={title} transform={`translate(${(1 - on) * -50} 0)`} opacity={on}>
            <rect x={110} y={1010 + i * 220} width={860} height={180} rx={20} fill={w.panel} />
            <text x={168} y={1082 + i * 220} fontFamily={slab} fontWeight={700} fontSize={46} fill={w.accent}>
              {title}
            </text>
            <text x={168} y={1146 + i * 220} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={w.base === "#2B193D" ? "#FFFDF8" : "#FFFDF8"}>
              {note}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const WhyThree: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Why three" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Visits shown={smooth((frame - 20) / 120)} scene={0} />
      </svg>
      <Headline color={w.ink} size={100}>Why does it take two or three visits?</Headline>
    </AbsoluteFill>
  );
};

const NotAChecklist: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Not a checklist" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Visits shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>Because a real assessment needs a history, not a quiz.</Headline>
    </AbsoluteFill>
  );
};

const TwentyMinutes: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Twenty minutes" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={420}>Anyone diagnosing you in twenty minutes is selling something else.</Headline>
      <Sub color={w.soft} at={40} top={940} size={54}>
        Every doctor on this list works to the same shape.
      </Sub>
    </AbsoluteFill>
  );
};

export const E02WhyThree: React.FC = () => (
  <AbsoluteFill name="E02 Why two or three" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="Why three"><WhyThree /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="Not a checklist"><NotAChecklist /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="Twenty minutes"><TwentyMinutes /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Slow is the point." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
