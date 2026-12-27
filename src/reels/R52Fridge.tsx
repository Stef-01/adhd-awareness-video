import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R06";
const SHELF: [string, string][] = [
  ["coriander, bought with a plan", "12 Jun"],
  ["half a jar of something", "3 May"],
  ["a lemon, now a geode", "unknown"],
  ["leftovers, unidentified", "2 Jul"],
  ["the good yoghurt", "28 Apr"],
];

const Fridge: React.FC<{ open: number; scene: number }> = ({ open, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={140} y={880} width={800} height={860} rx={30} fill={w.ink} />
      <rect x={176} y={920} width={728} height={780} rx={16} fill={w.panel} />
      {SHELF.map(([item, date], i) => {
        const on = smooth((open * 200 - i * 32) / 30);
        return (
          <g key={item} opacity={on}>
            <rect x={200} y={1010 + i * 148} width={680} height={5} fill="#553F6B" />
            <rect x={228} y={1030 + i * 148} width={92} height={82} rx={10} fill="#FFF0B5" />
            <text x={348} y={1072 + i * 148} fontFamily={grotesk} fontWeight={700} fontSize={38} fill="#FFFDF8">
              {item}
            </text>
            <text x={348} y={1112 + i * 148} fontFamily={grotesk} fontWeight={600} fontSize={30} fill="#9660D8">
              {`best before ${date}`}
            </text>
          </g>
        );
      })}
      <rect x={886} y={1230} width={22} height={170} rx={11} fill={w.base} />
    </g>
  );
};

const OpenIt: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Open it" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Fridge open={smooth((frame - 20) / 120)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>You bought all of this on purpose.</Headline>
    </AbsoluteFill>
  );
};

const AllExpired: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="All expired" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Fridge open={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>Every date on that shelf is in the past.</Headline>
      <Whisper color={w.soft} at={60} top={700} size={50}>
        You will throw it all out and buy the coriander again on Saturday.
      </Whisper>
    </AbsoluteFill>
  );
};

const NotTheIntention: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not the intention" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={102} top={410}>The intention was never the missing part.</Headline>
      <Sub color={w.soft} at={36} top={780} size={58}>
        You shopped for a version of the week that needed executive function you
        did not have. That is the bit worth naming.
      </Sub>
    </AbsoluteFill>
  );
};

export const R52Fridge: React.FC = () => (
  <AbsoluteFill name="R52 The mouldy fridge" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Open it"><OpenIt /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={168} name="All expired"><AllExpired /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="Not the intention"><NotTheIntention /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="It was never about trying harder." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
