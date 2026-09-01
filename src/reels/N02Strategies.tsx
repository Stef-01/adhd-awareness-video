import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * N02 — strategies, not just a script.
 *
 * Device: inventory. A prescription pad, and beside it an empty space exactly
 * the same size. The four things that fill it are set at the same size and the
 * same weight as the line on the pad, and they sit on the same baseline as it.
 *
 * That equality is the whole animation. Health content always renders the
 * script as the real intervention and the rest as a bullet list underneath;
 * this one gives the other four the same visual authority, and by the fourth
 * the pad has stopped dominating the frame.
 *
 * No drug name appears anywhere — naming one would be clinical direction, and
 * this reel does not have that licence. The pad simply says "medication".
 */

const PAD = { x: 120, y: 1080, w: 400, h: 620 };
const OTHER = { x: 560, y: 1080, w: 400, h: 620 };
/** Every one of the five sits on this baseline grid, at this size. */
const ITEM_SIZE = 34;
const FIRST_ROW = 1256;
const ROW = 130;

const OPTIONS = ["environment", "structure", "adjustments at work", "sleep"];
const LANDS = [132, 170, 208, 246];

const TheEqualFive: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 18) / 26);
  // Once the fourth has landed, the pad's border steps back to the same weight
  // as the space beside it. Nothing dims; they simply end up equal.
  const equalised = smooth((frame - LANDS[3] - 18) / 34);
  const filled = smooth((frame - LANDS[0] + 10) / 26);

  return (
    <AbsoluteFill name="The equal five" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={PAD.x}
            y={PAD.y}
            width={PAD.w}
            height={PAD.h}
            rx={16}
            fill={T.paper}
            stroke={T.ink}
            strokeWidth={7 - equalised * 4}
          />
          <text x={152} y={1176} fontFamily={slab} fontWeight={700} fontSize={62} fill={T.ink}>
            Rx
          </text>
          <rect x={152} y={1330} width={336} height={4} rx={2} fill={T.line} />
          <rect x={152} y={1400} width={336} height={4} rx={2} fill={T.line} />
          <rect x={152} y={1470} width={240} height={4} rx={2} fill={T.line} />

          <rect
            x={OTHER.x}
            y={OTHER.y}
            width={OTHER.w}
            height={OTHER.h}
            rx={16}
            fill={T.paper}
            fillOpacity={filled}
            stroke={T.ink}
            strokeWidth={3}
            strokeDasharray={filled > 0.6 ? "0" : "14 12"}
          />
        </g>

        <text
          x={152}
          y={FIRST_ROW}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={ITEM_SIZE}
          fill={T.ink}
          opacity={smooth((frame - 72) / 24)}
        >
          medication
        </text>

        {OPTIONS.map((option, i) => {
          const on = smooth((frame - LANDS[i]) / 20);
          return (
            <text
              key={option}
              x={592}
              y={FIRST_ROW + i * ROW}
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={ITEM_SIZE}
              fill={T.ink}
              opacity={on}
              transform={`translate(0 ${(1 - on) * -18})`}
            >
              {option}
            </text>
          );
        })}

        <Mug x={992} y={1856} color={T.axis} scale={0.6} />
      </svg>

      <Copy>
        <Beat color={T.ink}>Medication is one option. It was never the only one.</Beat>
        <Sub at={272} color={T.bronze}>
          A good clinician works through all of it with you.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const HalfTheJob: React.FC = () => (
  <AbsoluteFill name="Half the job" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink} size={84}>
        Anyone who only reaches for the prescription pad is doing half the job.
      </Beat>
      <Sub at={52} color={T.paper} size={54}>
        The Australian guideline recommends both together, not as alternatives.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const N02Strategies: React.FC = () => (
  <AbsoluteFill name="N02 Strategies, not just a script" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={264} name="The equal five">
        <TheEqualFive />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={142} name="Half the job">
        <HalfTheJob />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="N02"
          line="Five things, on the same footing."
          signature="If your appointment was ten minutes and a script, that was half of it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
