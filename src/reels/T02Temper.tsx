import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "T02";
const X0 = 130, X1 = 950, BASE = 1560;

// A three-second spike, then a tail of guilt that runs for days.
const shape = (t: number) => {
  if (t < 0.1) return BASE - (t / 0.1) * 420;
  if (t < 0.16) return BASE - 420 + ((t - 0.1) / 0.06) * 300;
  return BASE - 120 * Math.exp(-(t - 0.16) * 3.2);
};

const Spike: React.FC<{ draw: number; scene: number; labels: number }> = ({ draw, scene, labels }) => {
  const w = wayFor(C, scene);
  const pts: string[] = [];
  for (let i = 0; i <= 90 * draw; i++) {
    const t = i / 90;
    pts.push(`${X0 + (X1 - X0) * t},${shape(t)}`);
  }
  return (
    <g>
      <line x1={X0} y1={BASE} x2={X1} y2={BASE} stroke={w.ink} strokeWidth={6} opacity={0.35} />
      {pts.length > 1 ? (
        <polyline points={pts.join(" ")} fill="none" stroke={w.accent} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
      <g opacity={labels}>
        <text x={X0 + 96} y={1090} fontFamily={grotesk} fontWeight={700} fontSize={38} fill={w.ink}>
          the moment
        </text>
        <text x={X0 + 96} y={1136} fontFamily={grotesk} fontWeight={600} fontSize={32} fill={w.dim}>
          about nine seconds
        </text>
        <text x={X1} y={1440} textAnchor="end" fontFamily={grotesk} fontWeight={700} fontSize={38} fill={w.ink}>
          the guilt
        </text>
        <text x={X1} y={1486} textAnchor="end" fontFamily={grotesk} fontWeight={600} fontSize={32} fill={w.dim}>
          about four days
        </text>
      </g>
    </g>
  );
};

const LostIt: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Lost it" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Spike draw={smooth((frame - 24) / 100)} scene={0} labels={smooth((frame - 110) / 30)} />
      </svg>
      <Headline color={w.ink} size={104}>You lost it over something small. Again.</Headline>
    </AbsoluteFill>
  );
};

const NobodySays: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Nobody says" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Spike draw={1} scene={1} labels={1} />
      </svg>
      <Headline color={w.ink} size={92}>Emotional regulation is part of ADHD. Almost nobody says so.</Headline>
    </AbsoluteFill>
  );
};

const Treatable: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Treatable" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={116} top={430}>It is treatable.</Headline>
      <Sub color={w.soft} at={32} top={700} size={58}>
        That is the whole reason this video exists. You are not a bad parent
        having a bad decade.
      </Sub>
    </AbsoluteFill>
  );
};

export const T02Temper: React.FC = () => (
  <AbsoluteFill name="T02 The temper you hate" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="Lost it"><LostIt /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={145} name="Nobody says"><NobodySays /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Treatable"><Treatable /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Say this part out loud at the appointment." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
