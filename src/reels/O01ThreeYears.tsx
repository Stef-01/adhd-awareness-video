import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "O01";
const JOBS = ["first job", "the good one", "the step up", "the fresh start"];
const BW = 196, GAP = 24, X0 = 130, TOP = 1080, H = 300;

// The same curve, four times. The repetition is the argument.
const curve = (t: number) => TOP + H * Math.pow(t, 1.4);

const Jobs: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {JOBS.map((label, i) => {
        const on = smooth((shown * 200 - i * 40) / 40);
        const x = X0 + i * (BW + GAP);
        const pts: string[] = [];
        for (let k = 0; k <= 24 * on; k++) {
          const t = k / 24;
          pts.push(`${x + 14 + (BW - 28) * t},${curve(t)}`);
        }
        return (
          <g key={label} opacity={smooth((shown * 200 - i * 40) / 22)}>
            <rect x={x} y={TOP - 30} width={BW} height={H + 60} rx={14} fill={w.panel} />
            {pts.length > 1 ? (
              <polyline points={pts.join(" ")} fill="none" stroke={w.accent} strokeWidth={11} strokeLinecap="round" />
            ) : null}
            <text
              x={x + BW / 2}
              y={TOP + H + 108}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={28}
              fill={w.ink}
            >
              {label}
            </text>
            <text
              x={x + BW / 2}
              y={TOP + H + 156}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={600}
              fontSize={26}
              fill={w.dim}
            >
              3 yrs
            </text>
          </g>
        );
      })}
    </g>
  );
};

const Pattern: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Pattern" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Jobs shown={smooth((frame - 20) / 130)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Every job. Three years, then the wall.</Headline>
    </AbsoluteFill>
  );
};

const TheArc: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="The arc" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Jobs shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>Year one is brilliant. Year three you are gone.</Headline>
    </AbsoluteFill>
  );
};

const NotRestless: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not restless" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={420}>On a CV it reads as restless.</Headline>
      <Sub color={w.soft} at={34} top={720} size={58}>
        It is the same mechanism firing every single time, and it has a name.
      </Sub>
    </AbsoluteFill>
  );
};

export const O01ThreeYears: React.FC = () => (
  <AbsoluteFill name="O01 Three years then the wall" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="Pattern"><Pattern /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="The arc"><TheArc /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Not restless"><NotRestless /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Four jobs is a pattern, not a flaw." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
