import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "A03";
const DRAFT = "hey! so sorry, I meant to reply";

const Thread: React.FC<{ typed: number; stamp: string; scene: number }> = ({ typed, stamp, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={150} y={940} width={780} height={640} rx={30} fill={w.panel} />
      <rect x={200} y={1000} width={430} height={104} rx={26} fill={w.ink} opacity={0.5} />
      <text x={228} y={1062} fontFamily={grotesk} fontWeight={600} fontSize={36} fill={w.base}>
        are you free Sunday?
      </text>
      <text x={200} y={1146} fontFamily={grotesk} fontWeight={600} fontSize={30} fill={w.dim}>
        {stamp}
      </text>
      {/* A reply that gets written and unwritten */}
      <rect x={200} y={1300} width={680} height={104} rx={26} fill={w.ink} opacity={0.22} />
      <text x={228} y={1362} fontFamily={grotesk} fontWeight={600} fontSize={34} fill={w.accent}>
        {DRAFT.slice(0, Math.round(typed * DRAFT.length))}
      </text>
      <rect
        x={232 + Math.round(typed * DRAFT.length) * 17}
        y={1332}
        width={4}
        height={42}
        fill={w.accent}
        opacity={typed > 0 && typed < 1 ? 1 : 0}
      />
    </g>
  );
};

const Composed: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  // Types itself out, then deletes itself, over and over.
  const cycle = ((frame * 1.1) % 150) / 150;
  const typed = cycle < 0.55 ? cycle / 0.55 : Math.max(0, 1 - (cycle - 0.55) / 0.3);
  return (
    <AbsoluteFill name="Composed" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Thread typed={typed} stamp="read, 3 weeks ago" scene={0} />
      </svg>
      <Headline color={w.ink} size={94}>You wrote the reply in your head and never sent it.</Headline>
    </AbsoluteFill>
  );
};

const TooLate: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  const weeks = 3 + Math.floor(smooth((frame - 20) / 90) * 5);
  return (
    <AbsoluteFill name="Too late" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Thread typed={0} stamp={`read, ${weeks} weeks ago`} scene={1} />
        <text x={540} y={1700} textAnchor="middle" fontFamily={slab} fontWeight={700} fontSize={92} fill={w.accent}>
          {`${weeks} weeks`}
        </text>
      </svg>
      <Headline color={w.ink} size={100}>Now it is too late to reply normally.</Headline>
    </AbsoluteFill>
  );
};

const NotRude: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not rude" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={110} top={410}>You are not rude.</Headline>
      <Sub color={w.soft} at={30} top={650} size={58}>
        You are stuck at the starting line, and the longer it sits the heavier
        it gets.
      </Sub>
    </AbsoluteFill>
  );
};

export const A03ReplyLater: React.FC = () => (
  <AbsoluteFill name="A03 I'll reply later" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="Composed"><Composed /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="Too late"><TooLate /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={113} name="Not rude"><NotRude /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Task initiation, not indifference." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
