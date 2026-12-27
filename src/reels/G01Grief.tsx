import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "G01";
// Every card flips to the sentence that was true the whole time.
const CARDS = [
  ["lazy", "unsupported"],
  ["difficult", "undiagnosed"],
  ["not applying yourself", "nobody looked"],
  ["too sensitive", "unregulated, untreated"],
];

const Flips: React.FC<{ flip: number; scene: number }> = ({ flip, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {CARDS.map(([before, after], i) => {
        const p = Math.max(0, Math.min(1, (flip * 200 - i * 34) / 40));
        const turned = p > 0.5;
        const sx = Math.max(0.02, Math.abs(1 - 2 * p));
        return (
          <g key={before} transform={`translate(540 ${1080 + i * 160})`}>
            <g transform={`scale(${sx} 1)`}>
              <rect x={-420} y={-58} width={840} height={116} rx={16} fill={turned ? w.accent : w.panel} />
              <text
                x={0}
                y={16}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={46}
                fill={turned ? w.base : "#FFFDF8"}
              >
                {turned ? after : before}
              </text>
            </g>
          </g>
        );
      })}
    </g>
  );
};

const ExpectRelief: React.FC = () => {
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Expect relief" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Flips flip={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Everyone expects the relief.</Headline>
    </AbsoluteFill>
  );
};

const Reread: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Reread" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Flips flip={smooth((frame - 20) / 130)} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>Nobody warns you that you reread your whole life.</Headline>
    </AbsoluteFill>
  );
};

const BothNormal: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Both normal" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={108} top={420}>Relief and rage arrive in the same week.</Headline>
      <Sub color={w.soft} at={36} top={800} size={58}>
        Both are the ordinary response to finding out late. Neither means you
        were wrong to look.
      </Sub>
    </AbsoluteFill>
  );
};

export const G01Grief: React.FC = () => (
  <AbsoluteFill name="G01 The grief nobody mentions" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={112} name="Expect relief"><ExpectRelief /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={209} name="Reread"><Reread /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="Both normal"><BothNormal /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Late is still worth knowing." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
