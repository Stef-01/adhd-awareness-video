import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, hand } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * RS10 — what the watch saw. Series RS, the evidence desk.
 *
 * Two ways of measuring the same fortnight, side by side. On the left a paper
 * rating scale, filled in by hand, in one sitting, about a period the person is
 * being asked to remember. On the right, a continuous trace.
 *
 * SOURCE: Nature Outlook: ADHD, 21 January 2026 — new digital health tools and
 * remote-monitoring frameworks tracking wide-ranging real-world behavioural
 * change in adults following the initiation of ADHD medication.
 *
 * THE JOKE THE REEL DOES NOT MAKE OUT LOUD is in the payoff: the standard
 * outcome measure in this field asks people to remember the last two weeks, in
 * a condition characterised in part by problems with memory and time. The reel
 * lets that land rather than announcing it.
 *
 * DO NOT SAY that wearables can diagnose anything, or that this replaces
 * clinical assessment. It is an outcome measure in research, and the reel is
 * about measurement quality, not about buying a device.
 *
 * REVIEW BY: January 2028.
 */

const TRACE_AT = 150;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const drawn = Math.min(1, Math.max(0, (frame - TRACE_AT) / 90));

  // Deterministic and dense — a fortnight of something, sampled continuously.
  const pts = Array.from({ length: 120 }, (_, i) => {
    const x = 560 + i * 3.1;
    const t = i / 119;
    const y =
      1420 +
      Math.sin(i * 0.42) * 26 +
      Math.sin(i * 0.13) * 40 +
      Math.sin(i * 0.061) * 18 -
      t * 78;
    return `${x},${y}`;
  });
  const shown = pts.slice(0, Math.max(2, Math.floor(pts.length * drawn))).join(" ");

  return (
    <AbsoluteFill name="Two measurements" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The standard outcome measure. */}
        <g opacity={up}>
          <rect x={120} y={1080} width={390} height={620} rx={8} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1136} fontFamily={grotesk} fontWeight={600} fontSize={18} letterSpacing={3} fill={T.muted}>
            RATING SCALE
          </text>
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i}>
              <rect x={152} y={1176 + i * 54} width={250} height={8} rx={4} fill={T.line} />
              <circle cx={444} cy={1180 + i * 54} r={13} fill="none" stroke={T.line} strokeWidth={3} />
              <circle
                cx={444}
                cy={1180 + i * 54}
                r={7}
                fill={T.deep}
                opacity={smooth((frame - 60 - i * 12) / 16)}
              />
            </g>
          ))}
          <text x={152} y={1672} fontFamily={hand} fontWeight={700} fontSize={34} fill={T.deep} opacity={smooth((frame - 190) / 30)}>
            last 2 weeks?
          </text>
        </g>

        {/* What was actually happening. */}
        <g opacity={up}>
          <rect x={545} y={1080} width={415} height={620} rx={8} fill={T.ink} />
          <text x={578} y={1136} fontFamily={grotesk} fontWeight={600} fontSize={18} letterSpacing={3} fill={T.band}>
            CONTINUOUS TRACE
          </text>
          <polyline points={shown} fill="none" stroke={T.band} strokeWidth={4} strokeLinejoin="round" />
          <text x={578} y={1672} fontFamily={grotesk} fontWeight={500} fontSize={26} fill={T.axis} opacity={drawn}>
            same fortnight
          </text>
        </g>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          Almost every ADHD trial measures a questionnaire.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const FromMemory: React.FC = () => (
  <AbsoluteFill name="From memory" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Filled in by a person, in one sitting, about a fortnight they are being
        asked to remember.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        In a condition partly defined by problems with memory and time.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS10WhatTheWatchSaw: React.FC = () => (
  <AbsoluteFill name="RS10 What the watch saw" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Two measurements">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="From memory">
        <FromMemory />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS10"
          line="The first outcome measure that does not run on memory."
          signature="Nature, January 2026. It measures research outcomes. It does not diagnose anyone, and you do not need to buy anything."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
