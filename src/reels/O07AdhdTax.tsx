import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "O07";
const ITEMS: [string, number][] = [
  ["express shipping, again", 18],
  ["late payment fee", 25],
  ["a second charger", 40],
  ["replacement keys", 120],
  ["missed the sale", 60],
  ["parking fine", 99],
];

const Cart: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  const n = Math.floor(shown * ITEMS.length);
  const total = ITEMS.slice(0, n).reduce((a, [, v]) => a + v, 0);
  return (
    <g>
      {ITEMS.map(([label, amt], i) => {
        const on = smooth((shown * ITEMS.length - i) / 0.55);
        return (
          <g key={label} opacity={on} transform={`translate(${(1 - on) * 40} 0)`}>
            <text x={130} y={1024 + i * 96} fontFamily={grotesk} fontWeight={600} fontSize={40} fill={w.ink}>
              {label}
            </text>
            <text x={950} y={1024 + i * 96} textAnchor="end" fontFamily={slab} fontWeight={700} fontSize={40} fill={w.accent}>
              {`$${amt}`}
            </text>
            <rect x={130} y={1044 + i * 96} width={820} height={3} fill={w.ink} opacity={0.2} />
          </g>
        );
      })}
      <rect x={130} y={1620} width={820} height={6} fill={w.ink} />
      <text x={130} y={1706} fontFamily={grotesk} fontWeight={800} fontSize={52} fill={w.ink}>
        this month
      </text>
      <text x={950} y={1714} textAnchor="end" fontFamily={slab} fontWeight={700} fontSize={82} fill={w.accent}>
        {`$${total}`}
      </text>
    </g>
  );
};

const Ticking: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Ticking" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Cart shown={smooth((frame - 18) / 130)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Express shipping. Again.</Headline>
    </AbsoluteFill>
  );
};

const NotBad: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Not bad with money" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Cart shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={96}>You are not bad with money.</Headline>
    </AbsoluteFill>
  );
};

const NobodyBudgets: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Nobody budgets" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={420}>You are paying a tax nobody put on the bill.</Headline>
      <Sub color={w.soft} at={34} top={780} size={58}>
        Every month. For years. For something that has a name and a pathway.
      </Sub>
    </AbsoluteFill>
  );
};

export const O07AdhdTax: React.FC = () => (
  <AbsoluteFill name="O07 The ADHD tax" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="Ticking"><Ticking /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Not bad"><NotBad /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Nobody budgets"><NobodyBudgets /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Not being assessed is not the cheap option." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
