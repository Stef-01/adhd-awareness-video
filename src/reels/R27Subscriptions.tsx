import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R27";
// Each one was bought by a version of you that was going to be different.
const SUBS: [string, string, string][] = [
  ["the gym", "2 visits, in March", "$89"],
  ["language app", "day 4 of a 365 streak", "$18"],
  ["meditation app", "never opened", "$16"],
  ["online course", "watched the intro", "$41"],
  ["productivity tool", "set up beautifully once", "$29"],
];

const List: React.FC<{ shown: number; renew: number; scene: number }> = ({
  shown,
  renew,
  scene,
}) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {SUBS.map(([name, note, amt], i) => {
        const on = smooth((shown * 200 - i * 32) / 30);
        return (
          <g key={name} opacity={on}>
            <text x={130} y={1082 + i * 132} fontFamily={grotesk} fontWeight={700} fontSize={44} fill={w.ink}>
              {name}
            </text>
            <text x={130} y={1126 + i * 132} fontFamily={grotesk} fontWeight={500} fontSize={32} fill={w.dim}>
              {note}
            </text>
            <text x={950} y={1098 + i * 132} textAnchor="end" fontFamily={slab} fontWeight={700} fontSize={46} fill={w.accent}>
              {amt}
            </text>
            <rect x={130} y={1150 + i * 132} width={820} height={3} fill={w.ink} opacity={0.18} />
          </g>
        );
      })}
      <g opacity={renew}>
        <rect x={130} y={1738} width={820} height={104} rx={22} fill={w.accent} />
        <text x={172} y={1804} fontFamily={grotesk} fontWeight={800} fontSize={44} fill="#2B193D">
          all five renew on the 3rd
        </text>
      </g>
    </g>
  );
};

const Audit: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Audit" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <List shown={smooth((frame - 20) / 130)} renew={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={100}>Five things you are still paying for.</Headline>
    </AbsoluteFill>
  );
};

const Renews: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Renews" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <List shown={1} renew={smooth((frame - 24) / 34)} scene={1} />
      </svg>
      <Headline color={w.ink} size={96}>Cancelling each one takes four minutes.</Headline>
      <Whisper color={w.soft} at={62} top={640} size={50}>
        You have known about all five for over a year.
      </Whisper>
    </AbsoluteFill>
  );
};

const Versions: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Versions" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={102} top={410}>You are not wasting money.</Headline>
      <Sub color={w.soft} at={36} top={700} size={58}>
        You are paying a subscription to versions of yourself you keep hoping to
        become. Every one of them needed the same missing thing.
      </Sub>
    </AbsoluteFill>
  );
};

export const R27Subscriptions: React.FC = () => (
  <AbsoluteFill name="R27 Subscription audit" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Audit"><Audit /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={160} name="Renews"><Renews /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="Versions"><Versions /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Same missing thing, five times over." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
