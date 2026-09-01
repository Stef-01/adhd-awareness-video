import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R34";
const YEARS = ["2022", "2023", "2024", "2025", "2026"];

const Reviews: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {YEARS.map((y, i) => {
        const on = smooth((shown * 200 - i * 34) / 30);
        const last = i === 4;
        return (
          <g key={y} opacity={on} transform={`translate(${(1 - on) * -30} 0)`}>
            <rect x={120} y={950 + i * 168} width={840} height={152} rx={16} fill={last ? w.accent : w.panel} />
            <text x={172} y={1004 + i * 168} fontFamily={slab} fontWeight={700} fontSize={34} fill={last ? "#191A17" : w.accent}>
              {y}
            </text>
            <text x={172} y={1048 + i * 168} fontFamily={grotesk} fontWeight={700} fontSize={30} fill={last ? "#191A17" : "#FBFAF7"}>
              Exceeds expectations: ideas.
            </text>
            <text x={172} y={1088 + i * 168} fontFamily={grotesk} fontWeight={700} fontSize={30} fill={last ? "#6D3F1F" : "#898781"}>
              Needs improvement: follow-through.
            </text>
          </g>
        );
      })}
    </g>
  );
};

const FiveYears: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Five years" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Reviews shown={smooth((frame - 20) / 130)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Your last five performance reviews.</Headline>
    </AbsoluteFill>
  );
};

const WordForWord: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Word for word" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Reviews shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>The same two sentences, word for word.</Headline>
      <Whisper color={w.soft} at={56} top={640} size={50}>
        Five different managers. None of them asked why.
      </Whisper>
    </AbsoluteFill>
  );
};

const NotAWeakness: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not a weakness" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={410}>A weakness you cannot fix in five years is not a weakness.</Headline>
      <Sub color={w.soft} at={36} top={840} size={56}>
        It is a symptom, and you have been performance-managed for it since you
        were twenty-three.
      </Sub>
    </AbsoluteFill>
  );
};

export const R34Review: React.FC = () => (
  <AbsoluteFill name="R34 Performance review" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={182} name="Five years"><FiveYears /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={160} name="Word for word"><WordForWord /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="Not a weakness"><NotAWeakness /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Five years is long enough." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
