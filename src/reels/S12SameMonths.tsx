import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * S12 — same people, different months. T1 association, T2 cause.
 *
 * Device: single-shot. One continuous rightward scrub across two years of one
 * person's calendar. Months tint as they cross a fixed playhead; event marks
 * drop and stick. The clustering does all the work and there is no cut
 * anywhere — the accumulation is the turn, which is why this one cannot be
 * assembled out of scenes.
 *
 * ⚕ DO NOT SAY: "ADHD meds prevent crime." Every study behind this reel is
 * within-individual — the same people compared to themselves — and the copy
 * says so on screen, not just in the caption. Nothing here claims causation.
 */

// Small blocks on purpose. A first cut used 150px months and showed six of
// them at a time, which made the shot a row of amber slabs — the clustering
// only reads if you can see a year of it at once.
const MONTHS = 24;
const PITCH = 70;
const BLOCK_W = 60;
const TRACK_Y = 1230;
const BLOCK_H = 150;
const START_X = 120;
const PLAYHEAD = 540;

/** Two years of one person's life. true = a medicated month. */
const MEDICATED = [
  false, false, false, false, false, false,
  true, true, true, true, true, true, true, true, true,
  false, false, false,
  true, true, true, true, true, true,
];

const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 33.7 + salt * 19.1) * 5417.31;
  return h - Math.floor(h);
};

/** Events per month. Deterministic, and heavier in the untinted months. */
const eventsIn = (m: number) => (MEDICATED[m] ? (rand(m, 1) < 0.24 ? 1 : 0) : 2 + Math.floor(rand(m, 2) * 2));

const TheCalendar: React.FC = () => {
  const frame = useReelFrame();

  // One scrub, one speed, all the way to the end.
  const scrub = interpolate(frame, [30, 600], [0, MONTHS * PITCH - 840], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.68, 1),
  });

  return (
    <AbsoluteFill name="The calendar" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(${-scrub} 0)`}>
          {Array.from({ length: MONTHS }, (_, m) => {
            const x = START_X + m * PITCH;
            // A block tints once it has crossed the playhead, and stays tinted.
            const crossed = x - scrub < PLAYHEAD ? 1 : 0;
            const marks = eventsIn(m);

            return (
              <g key={m}>
                <rect
                  x={x}
                  y={TRACK_Y}
                  width={BLOCK_W}
                  height={BLOCK_H}
                  rx={10}
                  fill={MEDICATED[m] ? T.band : T.sInk}
                  stroke={T.slate}
                  strokeWidth={2}
                  // Months that have not reached the playhead yet sit back at
                  // a third, so "not yet" never reads as "unmedicated".
                  opacity={crossed ? 1 : 0.32}
                />
                {Array.from({ length: marks }, (_, k) => {
                  // Marks drop from above as their month crosses, then stick —
                  // stacked upward off the track so a run of them is a visible
                  // column rather than a wider block.
                  const at = (PLAYHEAD - (x - scrub)) / 26 - k * 0.5;
                  const dropped = Math.max(0, Math.min(1, at));
                  if (dropped <= 0) return null;
                  const rest = TRACK_Y - 28 - k * 32;
                  return (
                    <circle
                      key={k}
                      cx={x + BLOCK_W / 2}
                      cy={rest - (1 - dropped) * 90}
                      r={11}
                      fill={T.ember}
                      opacity={dropped}
                    />
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* The playhead. The only fixed thing in the shot. */}
        <rect x={PLAYHEAD} y={TRACK_Y - 120} width={4} height={BLOCK_H + 170} fill={T.grey} opacity={0.5} />

        <g opacity={smooth((frame - 40) / 26)}>
          <rect x={130} y={1470} width={34} height={20} rx={6} fill={T.band} />
          <text x={178} y={1488} fontFamily={grotesk} fontWeight={600} fontSize={28} fill={T.paper}>
            medicated months
          </text>
          <rect x={130} y={1520} width={34} height={20} rx={6} fill={T.sInk} stroke={T.slate} strokeWidth={2} />
          <text x={178} y={1538} fontFamily={grotesk} fontWeight={600} fontSize={28} fill={T.grey}>
            unmedicated months
          </text>
        </g>

        <Mug x={996} y={1866} color={T.slate} scale={0.58} />
      </svg>

      <Copy>
        <Beat color={T.paper}>Same driver. Same car. Different months.</Beat>
        <Sub at={380} color={T.band}>
          Not different people. The same person, in different months of their
          own life.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

export const S12SameMonths: React.FC = () => (
  <AbsoluteFill name="S12 Same people, different months" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={440} name="The calendar">
        <TheCalendar />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={195} name="End card">
        <ReelEnd
          code="S12"
          line="They compared two million people to themselves."
          signature="Within-individual, not randomised. It removes genes and upbringing — not everything."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
