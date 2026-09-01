import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "A06";
// The search bar at 2am. Everyone types some version of this before they
// ever type the word.
const QUERIES = [
  "am i lazy or",
  "why cant i start things",
  "is it normal to forget",
  "why am i like this",
  "adhd in adults symptoms",
];

const SearchBar: React.FC<{ typed: string; rows: number; scene: number }> = ({
  typed,
  rows,
  scene,
}) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={110} y={1104} width={860} height={116} rx={58} fill={w.panel} />
      <circle cx={196} cy={1162} r={22} fill="none" stroke={w.accent} strokeWidth={8} />
      <line x1={212} y1={1178} x2={232} y2={1198} stroke={w.accent} strokeWidth={8} strokeLinecap="round" />
      <text x={256} y={1178} fontFamily={grotesk} fontWeight={500} fontSize={44} fill="#FBFAF7">
        {typed}
      </text>
      {QUERIES.map((q, i) => {
        const on = Math.min(1, Math.max(0, rows - i));
        return (
          <g key={q} opacity={on}>
            <rect x={110} y={1246 + i * 108} width={860} height={96} rx={16} fill={w.panel} opacity={0.55} />
            <circle cx={176} cy={1294 + i * 108} r={14} fill="none" stroke="#898781" strokeWidth={6} />
            <text x={222} y={1310 + i * 108} fontFamily={grotesk} fontWeight={500} fontSize={42} fill={i === 4 ? w.accent : "#C3C2B7"}>
              {q}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const Typing: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  const full = "why cant i";
  const n = Math.min(full.length, Math.max(0, Math.floor((frame - 18) / 4)));
  return (
    <AbsoluteFill name="Typing" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <SearchBar typed={full.slice(0, n) + (frame % 20 < 10 ? "|" : "")} rows={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>2am. You have typed this before.</Headline>
    </AbsoluteFill>
  );
};

const Suggestions: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Suggestions" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <SearchBar typed="why cant i" rows={smooth((frame - 16) / 120) * 5} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>So has everyone else.</Headline>
      <Whisper color={w.soft} at={110} top={640} size={50}>
        That is what autocomplete is. Other people, asking the same thing.
      </Whisper>
    </AbsoluteFill>
  );
};

const TheLastOne: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="The last one" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={100} top={410}>You have been circling the last suggestion for years.</Headline>
      <Sub color={w.soft} at={36} top={790} size={58}>
        Searching it at 2am is not the same as asking someone who can answer it.
      </Sub>
    </AbsoluteFill>
  );
};

export const A06SearchHistory: React.FC = () => (
  <AbsoluteFill name="A06 The 2am search" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="Typing"><Typing /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={180} name="Suggestions"><Suggestions /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="The last one"><TheLastOne /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Ask someone who can actually answer it." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
