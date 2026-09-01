import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R48";
// Fifteen years of wrong answers, in the order they were given to you.
const GUESSES: [string, string, string][] = [
  ["2011", "tired", "not it"],
  ["2014", "anxious", "not it"],
  ["2017", "lazy", "not it"],
  ["2021", "depressed", "closer"],
  ["2026", "ADHD", "that is the one"],
];

const Grid: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {GUESSES.map(([year, guess, verdict], i) => {
        const on = smooth((shown * 200 - i * 36) / 32);
        const right = i === 4;
        return (
          <g key={year} opacity={on} transform={`translate(${(1 - on) * -34} 0)`}>
            <rect
              x={120}
              y={960 + i * 152}
              width={840}
              height={124}
              rx={18}
              fill={right ? w.accent : "#35342E"}
            />
            <text x={172} y={1040 + i * 152} fontFamily={slab} fontWeight={700} fontSize={40} fill={right ? "#191A17" : "#898781"}>
              {year}
            </text>
            <text x={324} y={1042 + i * 152} fontFamily={grotesk} fontWeight={800} fontSize={52} fill={right ? "#191A17" : "#FBFAF7"}>
              {guess}
            </text>
            <text x={912} y={1040 + i * 152} textAnchor="end" fontFamily={grotesk} fontWeight={600} fontSize={34} fill={right ? "#191A17" : "#898781"}>
              {verdict}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const Guessing: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Guessing" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Grid shown={smooth((frame - 20) / 140)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Five guesses at what was wrong with you.</Headline>
    </AbsoluteFill>
  );
};

const FifteenYears: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Fifteen years" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Grid shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={98}>Four wrong answers took fifteen years.</Headline>
      <Whisper color={w.soft} at={58} top={640} size={50}>
        Every one of them was given to you by someone qualified.
      </Whisper>
    </AbsoluteFill>
  );
};

const NotYourFault: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not your fault" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={410}>You were not being difficult. You were being guessed at.</Headline>
      <Sub color={w.soft} at={36} top={840} size={56}>
        The tiredness and the low mood were real. They were just never the whole
        answer.
      </Sub>
    </AbsoluteFill>
  );
};

export const R48FiveGuesses: React.FC = () => (
  <AbsoluteFill name="R48 Five guesses" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={182} name="Guessing"><Guessing /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={168} name="Fifteen years"><FifteenYears /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="Not your fault"><NotYourFault /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Get a sixth opinion." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
