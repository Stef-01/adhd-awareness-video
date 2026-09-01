import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R05";
// Every one of these is written by somebody who loves you.
const REVIEWS: [number, string, string][] = [
  [5, "Best person in a crisis.", "his sister"],
  [3, "Full of ideas.", "a former manager"],
  [2, "Brilliant when he turns up.", "a friend of 15 years"],
  [1, "Never replies.", "everyone else"],
];

const Stars: React.FC<{ n: number; fill: string; dim: string; x: number; y: number }> = ({
  n,
  fill,
  dim,
  x,
  y,
}) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <path
        key={i}
        d="M 0 -16 L 5 -5 L 17 -4 L 8 4 L 11 16 L 0 9 L -11 16 L -8 4 L -17 -4 L -5 -5 Z"
        transform={`translate(${x + i * 42} ${y})`}
        fill={i < n ? fill : dim}
      />
    ))}
  </g>
);

const Page: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {REVIEWS.map(([stars, quote, who], i) => {
        const on = smooth((shown * 200 - i * 40) / 36);
        const last = i === 3;
        return (
          <g key={quote} opacity={on} transform={`translate(0 ${(1 - on) * 26})`}>
            <rect x={110} y={1080 + i * 200} width={860} height={172} rx={22} fill={w.panel} />
            <Stars n={stars} fill={last ? w.accent : "#E9D6B4"} dim="#46453F" x={172} y={1146 + i * 200} />
            <text x={170} y={1204 + i * 200} fontFamily={grotesk} fontWeight={700} fontSize={44} fill="#FBFAF7">
              {quote}
            </text>
            <text x={170} y={1244 + i * 200} fontFamily={grotesk} fontWeight={500} fontSize={30} fill="#898781">
              {who}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const YourReviews: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Your reviews" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Page shown={smooth((frame - 20) / 130)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Your reviews are in.</Headline>
    </AbsoluteFill>
  );
};

const WhoWrote: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Who wrote them" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Page shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>Every one of these is from someone who loves you.</Headline>
      <Whisper color={w.soft} at={64} top={700} size={50}>
        The five star ones only ever see you at your peak.
      </Whisper>
    </AbsoluteFill>
  );
};

const SamePerson: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Same person" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={410}>Same person. Four completely different reviews.</Headline>
      <Sub color={w.soft} at={36} top={800} size={58}>
        That spread is not a character. It is an untreated condition with good
        days and bad ones.
      </Sub>
    </AbsoluteFill>
  );
};

export const R24Reviews: React.FC = () => (
  <AbsoluteFill name="R24 Your reviews" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={182} name="Your reviews"><YourReviews /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={175} name="Who wrote them"><WhoWrote /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="Same person"><SamePerson /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Good days are not the whole story." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
