import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub, Whisper } from "./shared/Type";

const C = "R52";
// Not clean, not dirty. The third category.
const LAYERS = [
  { w: 300, h: 54, x: -150, r: -3 },
  { w: 340, h: 50, x: -178, r: 4 },
  { w: 290, h: 58, x: -132, r: -6 },
  { w: 360, h: 46, x: -190, r: 2 },
  { w: 320, h: 62, x: -156, r: -4 },
  { w: 280, h: 48, x: -120, r: 7 },
];

const Chair: React.FC<{ pile: number; scene: number }> = ({ pile, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={0} y={1742} width={1080} height={9} fill={w.ink} opacity={0.3} />
      {/* the chair, still technically a chair */}
      <rect x={360} y={1420} width={340} height={40} rx={12} fill={w.ink} />
      <rect x={650} y={1140} width={44} height={290} rx={12} fill={w.ink} />
      <rect x={378} y={1460} width={34} height={282} rx={10} fill={w.ink} />
      <rect x={648} y={1460} width={34} height={282} rx={10} fill={w.ink} />
      {LAYERS.map((l, i) => {
        const on = smooth((pile * 200 - i * 28) / 26);
        return (
          <g
            key={i}
            transform={`translate(530 ${1400 - i * 46}) rotate(${l.r})`}
            opacity={on}
          >
            <rect
              x={l.x}
              y={-l.h / 2}
              width={l.w * on}
              height={l.h}
              rx={l.h / 2}
              fill={i % 2 ? w.accent : "#7137B4"}
            />
          </g>
        );
      })}
    </g>
  );
};

const TheChair: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="The chair" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Chair pile={smooth((frame - 22) / 130)} scene={0} />
      </svg>
      <Headline color={w.ink} size={110}>The chair.</Headline>
      <Sub color={w.soft} at={40} top={560} size={56}>
        Not clean. Not dirty. The third category.
      </Sub>
    </AbsoluteFill>
  );
};

const NotLaundry: React.FC = () => {
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Not laundry" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Chair pile={1} scene={1} />
      </svg>
      <Headline color={w.ink} size={94}>Putting it away means deciding about every single item.</Headline>
      <Whisper color={w.soft} at={62} top={700} size={50}>
        So it stays on the chair, where no decision is required.
      </Whisper>
    </AbsoluteFill>
  );
};

const EverybodyHasOne: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Everybody has one" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={410}>Everybody with this has a chair.</Headline>
      <Sub color={w.soft} at={36} top={720} size={58}>
        And every single one of them is convinced theirs is the worst one in the
        country.
      </Sub>
    </AbsoluteFill>
  );
};

export const R52DoomPile: React.FC = () => (
  <AbsoluteFill name="R52 The doom pile" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={168} name="The chair"><TheChair /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={168} name="Not laundry"><NotLaundry /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={150} name="Everybody"><EverybodyHasOne /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={214} name="End card">
        <ReelEnd code={C} line="You are not the only one with a chair." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
