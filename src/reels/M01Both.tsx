import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "M01";
const Frame: React.FC<{ scene: number; children: React.ReactNode }> = ({ scene, children }) => (
  <AbsoluteFill name={`Scene ${scene}`} style={{ backgroundColor: wayFor(C, scene).base }}>
    {children}
  </AbsoluteFill>
);

// Two circles drift together until the overlap is the point.
const Venn: React.FC<{ close: number; scene: number }> = ({ close, scene }) => {
  const w = wayFor(C, scene);
  const gap = 250 - 150 * close;
  return (
    <g>
      <defs>
        <clipPath id="m01-left">
          <circle cx={540 - gap} cy={1240} r={250} />
        </clipPath>
      </defs>
      <circle cx={540 - gap} cy={1240} r={250} fill={w.accent} />
      <circle cx={540 + gap} cy={1240} r={250} fill={w.ink} />
      <g clipPath="url(#m01-left)">
        <circle cx={540 + gap} cy={1240} r={250} fill={w.base} />
      </g>
      <text x={540 - gap - 140} y={1258} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={52} fill={w.base}>
        ADHD
      </text>
      <text x={540 + gap + 140} y={1258} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={52} fill={w.base}>
        autism
      </text>
      <text x={540} y={1262} textAnchor="middle" fontFamily={grotesk} fontWeight={800} fontSize={68} letterSpacing={-2} fill={w.ink} opacity={smooth((close - 0.72) / 0.28)}>
        AuDHD
      </text>
    </g>
  );
};

const One: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <Frame scene={0}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Venn close={smooth((frame - 40) / 70)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Some people are both.</Headline>
    </Frame>
  );
};

const Two: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <Frame scene={1}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Venn close={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>For decades you could not be diagnosed with both.</Headline>
      <Sub color={w.soft} at={44} top={640}>
        That rule changed. A lot of adults are only finding out now.
      </Sub>
    </Frame>
  );
};

const Three: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <Frame scene={2}>
      <Headline color={w.ink} size={104} top={430}>You were always both.</Headline>
      <Sub color={w.soft} at={30} top={720}>
        Nobody was looking for the second one.
      </Sub>
    </Frame>
  );
};

export const M01Both: React.FC = () => (
  <AbsoluteFill name="M01 Both at once" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="Both"><One /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="The rule"><Two /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={113} name="Always both"><Three /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Assessed for one? Ask about the other." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
