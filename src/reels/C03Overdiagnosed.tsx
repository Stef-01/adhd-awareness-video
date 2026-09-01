import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { wayFor } from "./shared/colorway";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";
import { Headline, Sub } from "./shared/Type";

const C = "C03";
const X0 = 130, X1 = 950, FLAT = 1080, BASE = 1600;

// Prevalence has stayed put. What rose is how many of those people got found.
const found = (t: number) => BASE - (BASE - FLAT) * Math.pow(t, 2.4);

const Chart: React.FC<{ draw: number; scene: number; gap: number }> = ({ draw, scene, gap }) => {
  const w = wayFor(C, scene);
  const pts: string[] = [];
  for (let i = 0; i <= 40 * draw; i++) {
    const t = i / 40;
    pts.push(`${X0 + (X1 - X0) * t},${found(t)}`);
  }
  return (
    <g>
      <line x1={X0} y1={BASE} x2={X1} y2={BASE} stroke={w.ink} strokeWidth={6} opacity={0.4} />
      <line x1={X0} y1={FLAT} x2={X1} y2={FLAT} stroke={w.ink} strokeWidth={13} strokeDasharray="20 16" />
      <text x={X0} y={FLAT - 30} fontFamily={grotesk} fontWeight={700} fontSize={38} fill={w.ink}>
        people who have always had it
      </text>
      {pts.length > 1 ? (
        <polyline points={pts.join(" ")} fill="none" stroke={w.accent} strokeWidth={14} strokeLinecap="round" />
      ) : null}
      <text x={X0} y={BASE + 56} fontFamily={grotesk} fontWeight={700} fontSize={38} fill={w.accent}>
        people actually diagnosed
      </text>
      <g opacity={gap}>
        <rect x={470} y={FLAT + 20} width={9} height={found(0.42) - FLAT - 30} fill={w.soft} />
        <text x={448} y={FLAT + 150} textAnchor="end" fontFamily={grotesk} fontWeight={700} fontSize={40} fill={w.soft}>
          everyone we missed
        </text>
      </g>
      <text x={X0} y={BASE + 116} fontFamily={grotesk} fontWeight={600} fontSize={32} fill={w.dim}>
        1990
      </text>
      <text x={X1} y={BASE + 116} textAnchor="end" fontFamily={grotesk} fontWeight={600} fontSize={32} fill={w.dim}>
        today
      </text>
    </g>
  );
};

const TheClaim: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 0);
  return (
    <AbsoluteFill
      name="The claim"
      style={{ backgroundColor: w.base, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", paddingLeft: 84, paddingRight: 84 }}
    >
      <div
        style={{
          maxWidth: 800, backgroundColor: w.ink, color: w.base,
          fontFamily: grotesk, fontWeight: 700, fontSize: 78, lineHeight: 1.14,
          paddingTop: 40, paddingBottom: 40, paddingLeft: 46, paddingRight: 46,
          borderRadius: 52, borderBottomLeftRadius: 6,
          opacity: smooth(frame / 18),
          rotate: "-2deg",
          scale: `${0.8 + 0.2 * smooth(frame / 30)}`,
        }}
      >
        &ldquo;ADHD is overdiagnosed.&rdquo;
      </div>
    </AbsoluteFill>
  );
};

const TheCatchUp: React.FC = () => {
  const frame = useReelFrame();
  const w = wayFor(C, 1);
  return (
    <AbsoluteFill name="Catching up" style={{ backgroundColor: w.base }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Chart draw={smooth((frame - 26) / 90)} scene={1} gap={smooth((frame - 110) / 30)} />
      </svg>
      <Headline color={w.ink} size={92}>The number of people did not change.</Headline>
    </AbsoluteFill>
  );
};

const NotOver: React.FC = () => {
  const w = wayFor(C, 2);
  return (
    <AbsoluteFill name="Not over" style={{ backgroundColor: w.base }}>
      <Headline color={w.ink} size={104} top={420}>Finding people is not overdiagnosis.</Headline>
      <Sub color={w.soft} at={34} top={760} size={58}>
        We started looking at adults, and at women. That is catching up, not
        inventing.
      </Sub>
    </AbsoluteFill>
  );
};

export const C03Overdiagnosed: React.FC = () => (
  <AbsoluteFill name="C03 It's overdiagnosed" style={{ backgroundColor: wayFor(C, 0).base }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={112} name="The claim"><TheClaim /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={193} name="Catching up"><TheCatchUp /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="Not over"><NotOver /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code={C} line="If it was always you, it is worth checking." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
