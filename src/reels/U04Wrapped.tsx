import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";
import { WrappedCard } from "./shared/WrappedCard";

const C = "U04";
const STATS: [string, string][] = [
  ["detentions", "47"],
  ["“could do better”", "12"],
  ["parent–teacher meetings", "9"],
  ["times anyone asked why", "0"],
];

const TheCard: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="The card" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <WrappedCard title="YOUR 1998, WRAPPED" stats={STATS} shown={smooth((frame - 22) / 130)} w={w} />
      </svg>
      <Headline color={w.ink} size={104}>Nobody made you one of these.</Headline>
    </AbsoluteFill>
  );
};

const LastLine: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Last line" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <WrappedCard title="YOUR 1998, WRAPPED" stats={STATS} shown={1} w={w} />
      </svg>
      <Headline color={w.ink} size={92}>Everyone counted the first three.</Headline>
      <Whisper color={w.soft} at={54} top={620} size={52}>
        Read the last one again.
      </Whisper>
    </AbsoluteFill>
  );
};

const Grieve: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Grieve" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={410}>You are allowed to be sad about that.</Headline>
      <Sub color={w.soft} at={36} top={740} size={58}>
        Getting assessed now is not being dramatic. It is asking the question
        nobody asked for you.
      </Sub>
    </AbsoluteFill>
  );
};

export const U04Wrapped: React.FC = () => (
  <AbsoluteFill name="U04 Your 1998 Wrapped" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="The card"><TheCard /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={160} name="Last line"><LastLine /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="Grieve"><Grieve /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Ask it now." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
