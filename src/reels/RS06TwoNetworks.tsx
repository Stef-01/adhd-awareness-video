import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * RS06 — two networks, out of step. Series RS, the evidence desk.
 *
 * SOURCE: Nature Outlook: ADHD, 21 January 2026 — functional connectivity work
 * showing an imbalanced interplay between higher-order and lower-order brain
 * networks in people with ADHD.
 *
 * DO NOT SAY that this is a scan you can get, a test, or a diagnosis. It is a
 * group-level average and it cannot tell any individual anything. S04 is the
 * reel about the last biomarker that evaporated, and RS06 exists partly to stop
 * this one going the same way in the retelling.
 */

const ROWS = [
  { t: "Higher-order networks", s: "planning, control, holding a goal" },
  { t: "Lower-order networks", s: "sensation, movement, immediate response" },
  { t: "The finding", s: "the balance between them, not either one" },
  { t: "What it is not", s: "a scan, a test, or a diagnosis" },
];

const AT = 70;
const STEP = 54;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="Two networks" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={618} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1092} fontFamily={slab} fontWeight={700} fontSize={42} fill={T.ink}>
            Functional connectivity
          </text>
          <text x={152} y={1134} fontFamily={grotesk} fontWeight={500} fontSize={25} fill={T.muted}>
            Nature Outlook: ADHD, January 2026
          </text>
          <rect x={152} y={1164} width={776} height={2} fill={T.line} />
        </g>

        {ROWS.map((r, i) => {
          const on = smooth((frame - AT - i * STEP) / 24);
          const y = 1240 + i * 112;
          return (
            <g key={r.t} opacity={on}>
              <rect x={152} y={y - 26} width={14} height={14} rx={4} fill={T.ember} />
              <text x={196} y={y} fontFamily={grotesk} fontWeight={700} fontSize={36} fill={T.ink}>
                {r.t}
              </text>
              <text x={196} y={y + 42} fontFamily={grotesk} fontWeight={500} fontSize={27} fill={T.slate}>
                {r.s}
              </text>
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={84}>
          Two brain networks that are supposed to take turns.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const Turn: React.FC = () => (
  <AbsoluteFill name="A group average" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        A group average is not a test.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        It describes a difference between populations. It cannot tell one person anything, and anyone offering you a scan is not offering you this.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS06TwoNetworks: React.FC = () => (
  <AbsoluteFill name="RS06 reel" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="Artefact">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="A group average">
        <Turn />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS06"
          line="The balance is the finding, not either network."
          signature="Nature, January 2026. And see S04 for what happens to biomarkers that get ahead of their evidence."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
