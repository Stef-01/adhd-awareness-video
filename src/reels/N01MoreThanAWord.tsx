import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "N01";
const STACK = [
  "what to change on Monday",
  "adjustments to ask work for",
  "a plan for the wait",
  "someone to review it with",
];

const Cards: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <g>
        <rect x={210} y={1520} width={660} height={128} rx={18} fill={w.ink} />
        <text x={540} y={1602} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={68} fill={w.base}>
          ADHD
        </text>
      </g>
      {STACK.map((t, i) => {
        const on = smooth((shown * 200 - i * 34) / 30);
        return (
          <g key={t} transform={`translate(0 ${(1 - on) * 46})`} opacity={on}>
            <rect x={210} y={1382 - i * 146} width={660} height={128} rx={18} fill={w.accent} />
            <text x={540} y={1458 - i * 146} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.base === "#191A17" ? "#191A17" : w.ink}>
              {t}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const JustAWord: React.FC = () => {
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Just a word" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Cards shown={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={106}>A diagnosis on its own is just a word.</Headline>
    </AbsoluteFill>
  );
};

const WhatElse: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="What else" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Cards shown={smooth((frame - 14) / 110)} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>The doctors on this list do not stop there.</Headline>
    </AbsoluteFill>
  );
};

const Monday: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Monday" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={110} top={420}>You leave with something to do on Monday.</Headline>
      <Sub color={w.soft} at={34} top={760} size={56}>
        Not a label. A way to run your life that finally fits how you work.
      </Sub>
    </AbsoluteFill>
  );
};

export const N01MoreThanAWord: React.FC = () => (
  <AbsoluteFill name="N01 More than a word" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={112} name="Just a word"><JustAWord /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={177} name="What else"><WhatElse /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Monday"><Monday /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Find one who works like that." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
