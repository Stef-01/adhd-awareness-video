import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "T03";
const SEATS = Array.from({ length: 10 }, (_, i) => ({
  i,
  x: 180 + (i % 5) * 180,
  y: 1230 + Math.floor(i / 5) * 250,
  lights: [1, 4, 6, 9].includes(i),
}));

const WaitingRoom: React.FC<{ lit: number; scene: number }> = ({ lit, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {SEATS.map((s) => {
        const on = smooth((lit * 200 - (s.lights ? s.i * 22 : 0)) / 30);
        const glow = s.lights ? on : 0;
        return (
          <g key={s.i} transform={`translate(${s.x} ${s.y}) scale(1.35)`}>
            {glow > 0 ? <circle cx={0} cy={-8} r={92 * glow} fill={w.accent} opacity={0.9} /> : null}
            <Adult color={w.ink} armL={12} armR={-12} legL={5} legR={-5} />
          </g>
        );
      })}
    </g>
  );
};

const TheQuestion: React.FC = () => {
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="The question" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <WaitingRoom lit={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={98}>You are answering questions about them.</Headline>
    </AbsoluteFill>
  );
};

const Recognising: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Recognising" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <WaitingRoom lit={smooth((frame - 24) / 120)} scene={1} />
      </svg>
      <Headline color={w.ink} size={96}>Half the parents in that room recognise something.</Headline>
    </AbsoluteFill>
  );
};

const SayIt: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Say it" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={420}>Almost none of them say it out loud.</Headline>
      <Sub color={w.soft} at={34} top={760} size={58}>
        You are allowed to be looked at too. On the same day, in the same
        sentence.
      </Sub>
    </AbsoluteFill>
  );
};

export const T03Mirror: React.FC = () => (
  <AbsoluteFill name="T03 The mirror" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="The question"><TheQuestion /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={193} name="Recognising"><Recognising /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Say it"><SayIt /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Two of you can be assessed." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
