import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { Adult } from "../adhd/graphics/Adult";
import { Kid } from "../adhd/graphics/Kid";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "U06";

// Two people in a room: you now, and the kid who kept getting told off.
// The whole reel is the distance between them closing.
const Pair: React.FC<{ close: number; crouch: number; scene: number }> = ({
  close,
  crouch,
  scene,
}) => {
  const w = wayFor(C, scene);
  const adultX = 250 + 210 * close;
  return (
    <g>
      <rect x={0} y={1712} width={1080} height={9} fill={w.ink} opacity={0.35} />
      <g transform={`translate(820 1602) scale(2.0)`}>
        <Kid color={w.accent} armL={10} armR={-10} legL={4} legR={-4} headTilt={-6} />
      </g>
      <g
        transform={`translate(${adultX} ${1602 + crouch * 130}) scale(${2.5 - crouch * 0.5})`}
      >
        <Adult
          color={w.ink}
          armL={12 + crouch * 56}
          armR={-12 - crouch * 20}
          legL={5 + crouch * 62}
          legR={-5 - crouch * 40}
          headTilt={crouch * 14}
        />
      </g>
    </g>
  );
};

const ThatKid: React.FC = () => {
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="That kid" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Pair close={0} crouch={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={100}>Somewhere in you there is a nine year old who kept getting told off.</Headline>
    </AbsoluteFill>
  );
};

const WhatTheyHeard: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="What they heard" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Pair close={smooth((frame - 26) / 80)} crouch={0} scene={1} />
      </svg>
      <Headline color={w.ink} size={92}>They were not lazy. They were nine, and nobody asked why.</Headline>
      <Whisper color={w.soft} at={80} top={700} size={52}>
        You have never once been kind to that kid.
      </Whisper>
    </AbsoluteFill>
  );
};

const Crouch: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Crouch" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Pair close={1} crouch={smooth((frame - 24) / 66)} scene={2} />
      </svg>
      <Headline color={w.ink} size={102}>Getting diagnosed is going back for them.</Headline>
      <Sub color={w.soft} at={70} top={640} size={54}>
        Relief and grief turn up in the same week. Both of them are you finally
        taking your own side.
      </Sub>
    </AbsoluteFill>
  );
};

export const U04TheKid: React.FC = () => (
  <AbsoluteFill name="U04 The kid who got told off" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={154} name="That kid"><ThatKid /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={168} name="What they heard"><WhatTheyHeard /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={155} name="Crouch"><Crouch /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={208} name="End card">
        <ReelEnd code={C} line="Go back for them." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
