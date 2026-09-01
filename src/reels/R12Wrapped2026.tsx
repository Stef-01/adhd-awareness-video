import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";
import { WrappedCard } from "./shared/WrappedCard";

const C = "R12";
const STATS: [string, string][] = [
  ["tabs open right now", "41"],
  ["planners bought", "9"],
  ["courses paid for, unfinished", "3"],
  ["jobs left at the three-year mark", "4"],
];

const Card: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Card" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <WrappedCard title="YOUR 2026, WRAPPED" stats={STATS} shown={smooth((frame - 22) / 130)} w={w} />
      </svg>
      <Headline color={w.ink} size={104}>Your year in review.</Headline>
    </AbsoluteFill>
  );
};

const TopPercent: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Top percent" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <WrappedCard title="YOUR 2026, WRAPPED" stats={STATS} shown={1} w={w} />
      </svg>
      <Headline color={w.ink} size={96}>You are in the top 0.1% of starters.</Headline>
      <Whisper color={w.soft} at={54} top={640} size={50}>
        There is no chart for the other half of that sentence.
      </Whisper>
    </AbsoluteFill>
  );
};

const NotAPersonality: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not a personality" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={410}>Four jobs is a pattern, not a personality.</Headline>
      <Sub color={w.soft} at={36} top={760} size={58}>
        So are the planners, and the courses, and the tabs. They are all the
        same thing wearing different clothes.
      </Sub>
    </AbsoluteFill>
  );
};

export const R12Wrapped2026: React.FC = () => (
  <AbsoluteFill name="R12 Your 2026 Wrapped" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Card"><Card /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={160} name="Top percent"><TopPercent /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="Not a personality"><NotAPersonality /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Same thing, wearing different clothes." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
