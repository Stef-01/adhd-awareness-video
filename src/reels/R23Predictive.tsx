import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R23";
const SUGGESTIONS = ["sorry", "so sorry", "sorry I'm so late"];

const Keyboard: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={130} y={1000} width={820} height={210} rx={22} fill={w.panel} />
      <text x={182} y={1082} fontFamily={grotesk} fontWeight={500} fontSize={40} fill="#8F829A">
        To: everyone
      </text>
      <rect x={182} y={1116} width={4} height={48} fill={w.accent} opacity={shown > 0.1 ? 1 : 0} />
      {/* the strip that knows you */}
      <rect x={130} y={1250} width={820} height={124} rx={16} fill="#3C2854" />
      {SUGGESTIONS.map((t, i) => {
        const on = smooth((shown * 200 - i * 30) / 26);
        const x = 168 + i * 268;
        return (
          <g key={t} opacity={on}>
            <rect x={x} y={1278} width={248} height={68} rx={34} fill={i === 2 ? w.accent : "#553F6B"} />
            <text
              x={x + 124}
              y={1322}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={i === 2 ? 27 : 32}
              fill={i === 2 ? "#2B193D" : "#FFFDF8"}
            >
              {t}
            </text>
          </g>
        );
      })}
      {/* keys */}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          {Array.from({ length: 10 - r }, (_, k) => (
            <rect
              key={k}
              x={150 + r * 38 + k * 78}
              y={1414 + r * 96}
              width={64}
              height={78}
              rx={10}
              fill="#47325C"
            />
          ))}
        </g>
      ))}
    </g>
  );
};

const TopThree: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Top three" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Keyboard shown={smooth((frame - 22) / 110)} scene={0} />
      </svg>
      <Headline color={w.ink} size={100}>Your keyboard&rsquo;s top three suggestions.</Headline>
    </AbsoluteFill>
  );
};

const ItLearned: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="It learned" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Keyboard shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={104}>It learned that from you.</Headline>
      <Whisper color={w.soft} at={54} top={620} size={50}>
        Thousands of times, over years, before anything went wrong.
      </Whisper>
    </AbsoluteFill>
  );
};

const NotRude: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not rude" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={410}>Nobody apologises that much by accident.</Headline>
      <Sub color={w.soft} at={36} top={760} size={58}>
        You built the habit because you spent twenty years being the one who was
        late, and nobody ever asked why you were late.
      </Sub>
    </AbsoluteFill>
  );
};

export const R23Predictive: React.FC = () => (
  <AbsoluteFill name="R23 Predictive text" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Top three"><TopThree /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="It learned"><ItLearned /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="Not rude"><NotRude /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="You can stop apologising for it." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
