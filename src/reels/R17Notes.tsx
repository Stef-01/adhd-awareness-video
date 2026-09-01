import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R17";
// Every note is one line, because the line was the whole idea and the idea
// was gone by the time you finished typing it.
const NOTES: [string, string][] = [
  ["buy the thing for the", "12 Mar 2019"],
  ["ask her about", "4 Sep 2020"],
  ["IMPORTANT", "22 Jan 2021"],
  ["podcast idea — do this one", "8 Nov 2022"],
  ["call the GP", "3 Jun 2023"],
];

const NoteList: React.FC<{ shown: number; scene: number }> = ({ shown, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={120} y={900} width={840} height={760} rx={26} fill={w.panel} />
      <text x={172} y={978} fontFamily={slab} fontWeight={700} fontSize={36} fill={w.accent}>
        NOTES
      </text>
      <text x={908} y={978} textAnchor="end" fontFamily={slab} fontWeight={700} fontSize={36} fill={w.accent}>
        412
      </text>
      {NOTES.map(([title, date], i) => {
        const on = smooth((shown * 200 - i * 32) / 30);
        const last = i === 4;
        return (
          <g key={title} opacity={on}>
            <rect x={172} y={1014 + i * 124} width={736} height={3} fill="#35342E" />
            <text
              x={172}
              y={1076 + i * 124}
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={40}
              fill={last ? w.accent : "#FBFAF7"}
            >
              {title}
            </text>
            <text x={172} y={1114 + i * 124} fontFamily={grotesk} fontWeight={500} fontSize={28} fill="#898781">
              {date}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const FourTwelve: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Four twelve" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <NoteList shown={smooth((frame - 20) / 130)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Four hundred and twelve notes.</Headline>
    </AbsoluteFill>
  );
};

const OneLine: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="One line" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <NoteList shown={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={96}>Every one of them is a single line.</Headline>
      <Whisper color={w.soft} at={56} top={640} size={50}>
        The bottom one has been there since 2023.
      </Whisper>
    </AbsoluteFill>
  );
};

const Beginnings: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Beginnings" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={108} top={410}>Four hundred and twelve beginnings.</Headline>
      <Sub color={w.soft} at={36} top={760} size={58}>
        You are not short of ideas. You have never been short of ideas.
      </Sub>
    </AbsoluteFill>
  );
};

export const R17Notes: React.FC = () => (
  <AbsoluteFill name="R17 Notes 412" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Four twelve"><FourTwelve /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={160} name="One line"><OneLine /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="Beginnings"><Beginnings /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="Finishing is the part that needs help." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
