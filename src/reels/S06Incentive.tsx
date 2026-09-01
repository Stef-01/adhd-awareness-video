import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * S06 — the deficit that disappeared when it mattered. Evidence grade T2.
 *
 * Device: swap. Two live traces, the right one visibly noisier. One word
 * changes — low to high — and over the next second the right trace settles to
 * match the left. Nothing else on screen moves at any point in the reel.
 *
 * The restraint is the whole design. If anything else animates, the word stops
 * being the cause of what you just watched.
 *
 * DO NOT SAY, from the slate: "the ADHD brain can't switch off". Liddle's
 * experiment says otherwise — it is a raised threshold, not an inability, and
 * that distinction is the reel.
 */

const PANEL = { y: 1200, w: 410, h: 400 };
const LEFT = 110;
const RIGHT = 560;
const SWAP = 180;

/** Deterministic two-tone wobble, so the traces are stable per render. */
const wobble = (i: number, t: number) =>
  Math.sin(i * 0.7 + t * 0.22) * 0.62 + Math.sin(i * 1.9 + t * 0.37) * 0.38;

const Trace: React.FC<{ x: number; amp: number; label: string }> = ({ x, amp, label }) => {
  const frame = useReelFrame();
  const mid = PANEL.y + PANEL.h / 2;
  // Inset 14px each side: at full width the round linecaps sat outside the
  // panel border and the trace read as escaping its own readout.
  const step = 8;
  const inset = 14;
  const points: string[] = [];
  for (let i = inset; i <= PANEL.w - inset; i += step) {
    points.push(`${x + i},${mid + wobble(i / step, frame) * amp}`);
  }

  return (
    <g>
      <rect
        x={x}
        y={PANEL.y}
        width={PANEL.w}
        height={PANEL.h}
        rx={14}
        fill={T.sInk}
        stroke={T.slate}
        strokeWidth={3}
      />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={T.band}
        strokeWidth={5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <text
        x={x + PANEL.w / 2}
        y={PANEL.y + PANEL.h + 56}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={700}
        fontSize={36}
        fill={T.paper}
      >
        {label}
      </text>
    </g>
  );
};

const TheTraces: React.FC = () => {
  const frame = useReelFrame();

  // The one thing that changes, and the one consequence of it changing.
  const noisy = interpolate(frame, [SWAP + 3, SWAP + 27], [95, 42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const low = 1 - smooth((frame - SWAP) / 3);
  const high = smooth((frame - SWAP) / 3);

  return (
    <AbsoluteFill name="The traces" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g>
          <text
            x={540}
            y={1148}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={54}
            fill={T.paper}
            opacity={low}
          >
            low incentive
          </text>
          <text
            x={540}
            y={1148}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={54}
            fill={T.band}
            opacity={high}
          >
            high incentive
          </text>
        </g>

        <Trace x={LEFT} amp={40} label="control" />
        <Trace x={RIGHT} amp={noisy} label="ADHD" />

        <Mug x={100} y={1866} color={T.slate} scale={0.58} />
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          Their brains failed the task. Then the task got interesting.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const RaisedThreshold: React.FC = () => (
  <AbsoluteFill name="Raised threshold" style={{ backgroundColor: T.stone }}>
    <Payoff>
      <Beat color={T.ink}>It is not an inability to switch off.</Beat>
      <Sub at={48} color={T.bronze} size={56}>
        It is a raised threshold for something to count as worth switching off
        for. Same children, same scanner, same afternoon.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const S06Incentive: React.FC = () => (
  <AbsoluteFill name="S06 The deficit that disappeared" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={266} name="The traces">
        <TheTraces />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={146} name="Raised threshold">
        <RaisedThreshold />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="S06"
          line="The difference vanished once the incentive was high enough."
          signature="Which is the honest question: so why can I not just make everything interesting?"
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
