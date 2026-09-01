import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Z08 — three thousand children, one state.
 *
 * Device: cold-open. Not a bar and not a chart: three thousand individual
 * marks, one per child, appearing at a steady rate while a counter climbs with
 * them. It takes twelve seconds to reach 3,000, which is most of the reel.
 *
 * The duration is the point. You have to sit there while it counts, and the
 * marks run off the bottom of the frame before the counter runs out of
 * children — so the last thing you see is the number still going up with
 * nowhere left to put anybody.
 *
 * Tasmanian parliamentary standing committee inquiry into ADHD assessment and
 * treatment services, reported August 2026. Whoever owns this reel owns
 * watching for the Tasmanian Government response to the 31 recommendations —
 * it is still to come and it will land inside the campaign window.
 */

const TOTAL = 3000;
const COLS = 41;
const STEP = 22;
const X0 = 92;
const Y0 = 1012;
const FROM = 40;
/** 3,000 across twelve seconds on screen. */
const PER_FRAME = 5.9;

const TheQueue: React.FC = () => {
  const frame = useReelFrame();
  const shown = Math.max(0, Math.min(TOTAL, Math.floor((frame - FROM) * PER_FRAME)));

  return (
    <AbsoluteFill name="The queue" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* One mark per child. They reach the bottom edge long before the
            counter reaches three thousand, and they keep going anyway. */}
        {Array.from({ length: shown }, (_, i) => (
          <rect
            key={i}
            x={X0 + (i % COLS) * STEP}
            y={Y0 + Math.floor(i / COLS) * STEP}
            width={11}
            height={11}
            rx={3}
            fill={T.band}
            opacity={0.9}
          />
        ))}

        <text
          x={988}
          y={962}
          textAnchor="end"
          fontFamily={slab}
          fontWeight={700}
          fontSize={104}
          fill={T.paper}
          opacity={smooth((frame - FROM) / 20)}
        >
          {shown.toLocaleString("en-AU")}
        </text>
      </svg>

      <Copy>
        <Beat color={T.paper} size={84}>
          A parliamentary inquiry reported three weeks ago. Almost nobody
          covered it.
        </Beat>
        <Sub at={420} color={T.band}>
          Three thousand Tasmanian children are on a waiting list right now.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const WhatItFound: React.FC = () => (
  <AbsoluteFill name="What it found" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink} size={80}>
        250 pages. Over 100 findings. 31 recommendations.
      </Beat>
      <Sub at={52} color={T.paper} size={54}>
        Public paediatrician waits of six months to a year for children. Over
        two years for adults.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z08ThreeThousand: React.FC = () => (
  <AbsoluteFill name="Z08 Three thousand children" style={{ backgroundColor: T.ink }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={390} name="The queue">
        <TheQueue />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="What it found">
        <WhatItFound />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z08"
          line="One state. One waiting list. Barely any coverage."
          signature="The government response to those 31 recommendations is still to come."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
