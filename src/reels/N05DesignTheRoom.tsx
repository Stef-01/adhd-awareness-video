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

const C = "N05";

const Path: React.FC<{ push: number; moved: number; scene: number }> = ({ push, moved, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={110} y={1560} width={860} height={9} fill={w.ink} opacity={0.4} />
      {/* The goal */}
      <circle cx={900} cy={1470} r={54} fill={w.accent} />
      <circle cx={900} cy={1470} r={22} fill={w.base} />
      {/* The friction, which can be moved instead of overcome */}
      <rect
        x={520}
        y={1310 - moved * 250}
        width={130}
        height={250}
        rx={12}
        fill={w.ink}
        opacity={1 - moved * 0.7}
      />
      <text
        x={585}
        y={1450 - moved * 250}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={700}
        fontSize={34}
        fill={w.base}
        opacity={1 - moved}
      >
        friction
      </text>
      <g transform={`translate(${330 + push * 44 + moved * 120} 1451) scale(1.9)`}>
        <Adult
          color={w.ink}
          armL={moved > 0.5 ? 14 : 78}
          armR={moved > 0.5 ? -14 : 84}
          legL={moved > 0.5 ? 5 : 22}
          legR={moved > 0.5 ? -5 : -12}
          lean={moved > 0.5 ? 0 : 16}
        />
      </g>
    </g>
  );
};

const Expensive: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="Expensive" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Path push={Math.abs(Math.sin(frame * 0.09))} moved={0} scene={0} />
      </svg>
      <Headline color={w.ink} size={102}>Willpower is the most expensive tool you own.</Headline>
    </AbsoluteFill>
  );
};

const MoveIt: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Move it" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Path push={0} moved={smooth((frame - 30) / 60)} scene={1} />
      </svg>
      <Headline color={w.ink} size={96}>So stop spending it. Move the thing instead.</Headline>
      <Sub color={w.soft} at={70} top={640} size={50}>
        Bike by the door. Phone in another room. Clothes out the night before.
      </Sub>
    </AbsoluteFill>
  );
};

const NoDiscipline: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="No discipline" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={106} top={430}>Change the room and you stop needing the discipline.</Headline>
      <Sub color={w.soft} at={36} top={860} size={54}>
        This is the sort of thing a clinician who knows ADHD will build with
        you.
      </Sub>
    </AbsoluteFill>
  );
};

export const N05DesignTheRoom: React.FC = () => (
  <AbsoluteFill name="N05 Design the room" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={126} name="Expensive"><Expensive /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={177} name="Move it"><MoveIt /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="No discipline"><NoDiscipline /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Design beats discipline every time." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
