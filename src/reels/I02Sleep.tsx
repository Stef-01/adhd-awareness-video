import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "I02";
const X0 = 120, W = 840;
const at = (hour: number) => X0 + (W * ((hour + 6) % 24)) / 24;

const Clocks: React.FC<{ mine: number; scene: number }> = ({ mine, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      {/* Everyone else */}
      <text x={X0} y={1120} fontFamily={grotesk} fontWeight={700} fontSize={38} fill={w.ink}>
        when the world sleeps
      </text>
      <rect x={X0} y={1150} width={W} height={78} rx={12} fill={w.ink} opacity={0.16} />
      <rect x={at(23)} y={1150} width={W * (8 / 24)} height={78} rx={12} fill={w.ink} />
      {/* You */}
      <text x={X0} y={1380} fontFamily={grotesk} fontWeight={700} fontSize={38} fill={w.accent}>
        when you sleep
      </text>
      <rect x={X0} y={1410} width={W} height={78} rx={12} fill={w.ink} opacity={0.16} />
      <rect
        x={at(23) + (W * (3 / 24)) * mine}
        y={1410}
        width={W * (6.2 / 24)}
        height={78}
        rx={12}
        fill={w.accent}
      />
      {[0, 6, 12, 18].map((h) => (
        <text key={h} x={at(h)} y={1552} fontFamily={grotesk} fontWeight={600} fontSize={30} fill={w.dim}>
          {h === 0 ? "12am" : h === 12 ? "12pm" : `${h % 12}${h < 12 ? "am" : "pm"}`}
        </text>
      ))}
    </g>
  );
};

const NotChoosing: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Not choosing" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Clocks mine={smooth((frame - 40) / 60)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>You are not choosing to be awake at 1am.</Headline>
    </AbsoluteFill>
  );
};

const TwentyYears: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Twenty years" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Clocks mine={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>Twenty years of &ldquo;just go to bed earlier&rdquo; did nothing.</Headline>
    </AbsoluteFill>
  );
};

const RaiseIt: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Raise it" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={420}>Sleep timing is not a discipline problem.</Headline>
      <Sub color={w.soft} at={34} top={790} size={56}>
        A shifted body clock is very commonly reported alongside ADHD. Worth
        putting on the table at assessment.
      </Sub>
    </AbsoluteFill>
  );
};

export const I02Sleep: React.FC = () => (
  <AbsoluteFill name="I02 Sleep is not discipline" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="Not choosing"><NotChoosing /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Twenty years"><TwentyYears /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Raise it"><RaiseIt /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Bring it up. It is part of the picture." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
