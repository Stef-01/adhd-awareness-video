import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "I06";
const HOURS: [string, number][] = [
  ["9am", 40],
  ["12pm", 18],
  ["3pm", 8],
  ["6pm", 5],
  ["11pm", 92],
];

const Forecast: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={110} y={880} width={860} height={800} rx={40} fill={w.panel} />
      <text x={166} y={962} fontFamily={grotesk} fontWeight={600} fontSize={36} fill="#8F8D86">
        TODAY
      </text>
      <text x={166} y={1104} fontFamily={slab} fontWeight={700} fontSize={148} fill={w.accent}>
        12%
      </text>
      <text x={166} y={1164} fontFamily={grotesk} fontWeight={700} fontSize={42} fill="#FBFAF7">
        executive function
      </text>
      <text x={166} y={1220} fontFamily={grotesk} fontWeight={500} fontSize={38} fill="#8F8D86">
        feels like 4%
      </text>
      {HOURS.map(([h, v], i) => {
        const on = smooth((shown * 200 - i * 30) / 30);
        const late = i === 4;
        return (
          <g key={h} opacity={on}>
            <text x={196 + i * 168} y={1330} textAnchor="middle" fontFamily={grotesk} fontWeight={600} fontSize={34} fill="#8F8D86">
              {h}
            </text>
            <rect x={166 + i * 168} y={1560 - v * 1.9} width={60} height={v * 1.9} rx={12} fill={late ? w.accent : "#46453F"} />
            <text x={196 + i * 168} y={1614} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={32} fill={late ? w.accent : "#898781"}>
              {`${v}%`}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const TheForecast: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="The forecast" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Forecast shown={smooth((frame - 24) / 120)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>If executive function had a forecast.</Headline>
    </AbsoluteFill>
  );
};

const ElevenPm: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Eleven pm" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Forecast shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>Overnight: sudden unexplained burst of energy.</Headline>
      <Whisper color={w.soft} at={60} top={640} size={50}>
        Right on time, and no use to anyone.
      </Whisper>
    </AbsoluteFill>
  );
};

const NotAMood: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not a mood" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={410}>You cannot plan a week around weather like this.</Headline>
      <Sub color={w.soft} at={36} top={790} size={58}>
        Which is the actual problem, and the reason it is worth naming properly.
      </Sub>
    </AbsoluteFill>
  );
};

export const I06Forecast: React.FC = () => (
  <AbsoluteFill name="I06 Todays forecast" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="The forecast"><TheForecast /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={160} name="Eleven pm"><ElevenPm /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="Not a mood"><NotAMood /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="A pattern, not a personality." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
