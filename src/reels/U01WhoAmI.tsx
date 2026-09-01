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

const C = "U01";
const KEEP = ["the humour", "the ideas", "seeing round corners", "the way you notice things"];
const SHED = ["the exhaustion", "the shame", "the apologising", "the bracing"];

// One layer peels away. The person underneath was always there.
const Layers: React.FC<{ peel: number; scene: number }> = ({ peel, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <g transform="translate(540 1620) scale(2.6)">
        <Adult color={w.ink} armL={12} armR={-12} legL={5} legR={-5} />
      </g>
      {SHED.map((t, i) => (
        <g key={t} transform={`translate(${(0 - 520) * peel} ${-40 * peel})`} opacity={1 - peel}>
          <rect x={110} y={930 + i * 92} width={420} height={72} rx={36} fill={w.panel} />
          <text x={146} y={978 + i * 92} fontFamily={grotesk} fontWeight={700} fontSize={34} fill="#FBFAF7">
            {t}
          </text>
        </g>
      ))}
      {KEEP.map((t, i) => (
        <g key={t} opacity={smooth((peel - 0.35) / 0.5)}>
          <rect x={560} y={930 + i * 92} width={420} height={72} rx={36} fill={w.accent} />
          <text x={596} y={978 + i * 92} fontFamily={grotesk} fontWeight={700} fontSize={34} fill={w.base === "#E9D6B4" ? "#191A17" : "#191A17"}>
            {t}
          </text>
        </g>
      ))}
    </g>
  );
};

const WhatPart: React.FC = () => {
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="What part" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Layers peel={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={98}>If the chaos was the condition, what part was me?</Headline>
    </AbsoluteFill>
  );
};

const Peel: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Peel" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Layers peel={smooth((frame - 24) / 70)} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>One of those columns was never you.</Headline>
    </AbsoluteFill>
  );
};

const NotTheTax: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not the tax" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={110} top={420}>You do not lose yourself.</Headline>
      <Sub color={w.soft} at={34} top={700} size={60}>
        You lose the tax you were paying to be yourself.
      </Sub>
    </AbsoluteFill>
  );
};

export const U01WhoAmI: React.FC = () => (
  <AbsoluteFill name="U01 Who am I without it" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="What part"><WhatPart /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={177} name="Peel"><Peel /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Not the tax"><NotTheTax /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="The good parts were always yours." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
