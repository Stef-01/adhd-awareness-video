import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const ITEMS = [
  "late fees, again",
  "lost bonds and deposits",
  "the job that didn't last",
  "appointments never booked",
  "friendships that drifted",
];

const Receipt: React.FC<{ rows: number; total: number }> = ({ rows, total }) => {
  const h = 250 + rows * 108 + total * 190;
  return (
    <g>
      <rect x={230} y={860} width={620} height={h} fill="#FBFAF7" />
      <text x={540} y={950} textAnchor="middle" fontFamily={slab} fontWeight={700} fontSize={44} fill="#191A17">
        UNDIAGNOSED
      </text>
      <rect x={274} y={992} width={532} height={5} fill="#C3C2B7" />
      {ITEMS.map((label, i) => {
        const on = Math.min(1, Math.max(0, rows - i));
        return (
          <g key={label} opacity={on}>
            <text x={274} y={1080 + i * 108} fontFamily={grotesk} fontWeight={600} fontSize={38} fill="#191A17">
              {label}
            </text>
            <rect x={274} y={1104 + i * 108} width={532} height={3} fill="#E9D6B4" />
          </g>
        );
      })}
      <g opacity={total}>
        <rect x={274} y={1596} width={532} height={6} fill="#191A17" />
        <text x={274} y={1682} fontFamily={grotesk} fontWeight={800} fontSize={54} fill="#191A17">
          TOTAL
        </text>
        <text x={806} y={1690} textAnchor="end" fontFamily={grotesk} fontWeight={800} fontSize={72} fill="#B0632C">
          years
        </text>
      </g>
    </g>
  );
};

const Printing: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="Printing" style={{ backgroundColor: "#191A17" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Receipt rows={smooth((frame - 24) / 120) * 5} total={0} />
      </svg>
      <Interactive.Div
        name="Hook"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 108, lineHeight: 0.98,
          letterSpacing: -4, color: "#FBFAF7",
          opacity: interpolate(frame, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 28], ["0px 28px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Undiagnosed ADHD is not free.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const TheTotal: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill name="The total" style={{ backgroundColor: "#E9D6B4" }}>
      <svg viewBox="-135 20 1350 2400" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <Receipt rows={5} total={smooth((frame - 30) / 40)} />
      </svg>
      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute", left: 90, top: 250, maxWidth: 780,
          fontFamily: grotesk, fontWeight: 800, fontSize: 100, lineHeight: 0.99,
          letterSpacing: -4, color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        You have been paying this for years.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const NeverItemised: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Never itemised"
      style={{
        backgroundColor: "#B0632C", display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start", paddingLeft: 90, paddingRight: 90, gap: 44,
      }}
    >
      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 800, fontSize: 116,
          lineHeight: 0.96, letterSpacing: -5, color: "#191A17",
          opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          scale: interpolate(frame, [0, 34], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1), output: "perceptual-scale" }),
        }}
      >
        Nobody ever itemised it.
      </Interactive.Div>
      <Interactive.Div
        name="Sub"
        style={{
          maxWidth: 780, fontFamily: grotesk, fontWeight: 500, fontSize: 56,
          lineHeight: 1.26, color: "#FBFAF7",
          opacity: interpolate(frame, [30, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
          translate: interpolate(frame, [30, 62], ["0px 26px", "0px 0px"], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Getting assessed has a cost. So does not getting assessed.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const L04Receipt: React.FC = () => (
  <AbsoluteFill name="L04 The bill you already pay" style={{ backgroundColor: "#191A17" }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={140} name="Printing"><Printing /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={129} name="The total"><TheTotal /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={113} name="Never itemised"><NeverItemised /></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: 6 })} />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd code="L04" line="The list is free. Start there." />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
