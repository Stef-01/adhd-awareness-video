import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { Adult } from "../adhd/graphics/Adult";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "N03";
// Each thought leaves the head and lands somewhere in the room.
const THOUGHTS = [
  { t: "keys", to: [232, 1560] },
  { t: "the form", to: [880, 1120] },
  { t: "call back", to: [880, 1420] },
  { t: "gym bag", to: [232, 1240] },
];

const Room: React.FC<{ out: number; scene: number }> = ({ out, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={120} y={980} width={840} height={700} rx={22} fill="none" stroke={w.ink} strokeWidth={8} opacity={0.35} />
      <rect x={430} y={1600} width={220} height={80} fill={w.ink} opacity={0.2} />
      <g transform="translate(540 1560) scale(1.9)">
        <Adult color={w.ink} armL={12} armR={-12} legL={5} legR={-5} />
      </g>
      {THOUGHTS.map((th, i) => {
        const go = smooth((out * 200 - i * 30) / 44);
        const x = 540 + (th.to[0] - 540) * go;
        const y = 1400 + (th.to[1] - 1400) * go;
        return (
          <g key={th.t} transform={`translate(${x} ${y})`} opacity={smooth((out * 200 - i * 30) / 20)}>
            <rect x={-104} y={-38} width={208} height={76} rx={38} fill={go > 0.85 ? w.accent : w.panel} />
            <text x={0} y={12} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={36} fill={go > 0.85 ? w.base : w.soft}>
              {th.t}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const InYourHead: React.FC = () => {
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="In your head" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Room out={0.08} scene={0} />
      </svg>
      <Headline color={w.ink} size={100}>Stop trying to remember it.</Headline>
    </AbsoluteFill>
  );
};

const PutItOut: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Put it out" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Room out={smooth((frame - 16) / 120)} scene={1} />
      </svg>
      <Headline color={w.ink} size={96}>Put it in the room instead.</Headline>
    </AbsoluteFill>
  );
};

const TheRoom: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="The room" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={410}>Your memory is not the tool.</Headline>
      <Sub color={w.soft} at={32} top={700} size={58}>
        The room is. A good clinician will build this with you rather than tell
        you to try harder.
      </Sub>
    </AbsoluteFill>
  );
};

export const N03Externalise: React.FC = () => (
  <AbsoluteFill name="N03 Externalise everything" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={112} name="In your head"><InYourHead /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={193} name="Put it out"><PutItOut /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="The room"><TheRoom /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Strategies, not willpower." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
