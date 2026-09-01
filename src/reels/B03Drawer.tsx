import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "B03";

const Drawer: React.FC<{ shut: number; scene: number }> = ({ shut, scene }) => {
  const w = wayFor(C, scene);
  return (
    <g>
      <rect x={230} y={1080} width={620} height={420} rx={18} fill={w.ink} />
      <rect x={272} y={1128} width={536} height={324} rx={10} fill={w.base} opacity={0.14} />
      {/* The thing, while it still exists */}
      <g opacity={1 - shut}>
        <rect x={452} y={1230} width={176} height={128} rx={14} fill={w.accent} />
        <rect x={492} y={1194} width={96} height={40} rx={14} fill={w.accent} />
      </g>
      {/* The drawer front sliding shut */}
      <g transform={`translate(0 ${(1 - shut) * 430})`}>
        <rect x={230} y={1080} width={620} height={420} rx={18} fill={w.ink} />
        <rect x={480} y={1274} width={120} height={26} rx={13} fill={w.base} />
      </g>
      <text
        x={540}
        y={1640}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={800}
        fontSize={64}
        fill={w.accent}
        opacity={smooth((shut - 0.75) / 0.25)}
      >
        gone
      </text>
    </g>
  );
};

const InTheDrawer: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill name="In the drawer" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Drawer shut={smooth((frame - 34) / 52)} scene={0} />
      </svg>
      <Headline color={w.ink} size={104}>Put it in a drawer and it stops existing.</Headline>
    </AbsoluteFill>
  );
};

const TheBench: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  const items = ["keys", "pills", "letter", "charger", "wallet", "pass"];
  return (
    <AbsoluteFill name="The bench" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <rect x={110} y={1490} width={860} height={22} rx={11} fill={w.ink} />
        {items.map((t, i) => {
          const on = smooth((frame - (18 + i * 20)) / 22);
          return (
            <g key={t} transform={`translate(${190 + i * 142} 1420) scale(${on})`} opacity={on}>
              <rect x={-58} y={-58} width={116} height={116} rx={14} fill={w.accent} />
              <text x={0} y={12} textAnchor="middle" fontFamily={grotesk} fontWeight={700} fontSize={28} fill={w.base}>
                {t}
              </text>
            </g>
          );
        })}
      </svg>
      <Headline color={w.ink} size={98}>Which is why it is all on the bench.</Headline>
    </AbsoluteFill>
  );
};

const NotMess: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not mess" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={112} top={430}>That is not mess. That is memory.</Headline>
      <Sub color={w.soft} at={34} top={790} size={56}>
        Tidying it all away can genuinely make you worse at living in your own
        house.
      </Sub>
    </AbsoluteFill>
  );
};

export const B03Drawer: React.FC = () => (
  <AbsoluteFill name="B03 Out of sight" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="In the drawer"><InTheDrawer /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={161} name="The bench"><TheBench /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Not mess"><NotMess /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="Out of sight really is out of mind." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
