import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "P01";
const REMARKS = [
  ["English", "Capable, but does not apply himself."],
  ["Maths", "Understands the concepts. Work not submitted."],
  ["Science", "Bright. Easily distracted."],
  ["Overall", "Could do so much better."],
];

const Report: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={120} y={950} width={840} height={720} rx={16} fill="#FFFDF8" />
      <text x={168} y={1032} fontFamily={slab} fontWeight={700} fontSize={44} fill="#2B193D">
        REPORT
      </text>
      <rect x={168} y={1058} width={744} height={5} fill="#CFC4B1" />
      {REMARKS.map(([subject, note], i) => {
        const on = smooth((shown * 200 - i * 36) / 32);
        return (
          <g key={subject} opacity={on}>
            <text x={168} y={1146 + i * 148} fontFamily={grotesk} fontWeight={800} fontSize={40} fill="#2B193D">
              {subject}
            </text>
            <text x={168} y={1200 + i * 148} fontFamily={grotesk} fontWeight={500} fontSize={36} fill="#5E5269">
              {note}
            </text>
            <rect x={168} y={1226 + i * 148} width={744} height={3} fill="#FFF0B5" />
          </g>
        );
      })}
      <rect x={712} y={986} width={200} height={70} rx={10} fill={w.accent} opacity={smooth((shown * 200 - 160) / 30)} />
      <text
        x={812}
        y={1034}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={800}
        fontSize={34}
        fill="#FFFDF8"
        opacity={smooth((shown * 200 - 160) / 30)}
      >
        1996
      </text>
    </g>
  );
};

const Understood: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Understood" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Report shown={smooth((frame - 20) / 120)} scene={0} />
      </svg>
      <Headline color={w.ink} size={96}>You understood it instantly and still could not open the book.</Headline>
    </AbsoluteFill>
  );
};

const ReadAsLazy: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Read as lazy" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Report shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>Everyone read that as attitude.</Headline>
    </AbsoluteFill>
  );
};

const TwoSystems: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Two systems" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={100} top={420}>Knowing it and starting it are different systems.</Headline>
      <Sub color={w.soft} at={34} top={800} size={58}>
        That gap did not stay at school. It followed you into every job you
        have had.
      </Sub>
    </AbsoluteFill>
  );
};

export const P01SmartKid: React.FC = () => (
  <AbsoluteFill name="P01 The smart kid" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="Understood"><Understood /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Read as lazy"><ReadAsLazy /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Two systems"><TwoSystems /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Still true at 38." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
