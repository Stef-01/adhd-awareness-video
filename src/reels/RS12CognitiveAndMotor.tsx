import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * RS12 — cognitive, and motor. Series RS, the evidence desk.
 *
 * An inventory that behaves itself for four items and then keeps going. The
 * first four are the ones everybody expects. The last three are the surprise,
 * and they arrive in a different colour under a heading nobody was waiting for.
 *
 * SOURCE: Lund University, 7 May 2026 — research in adults with ADHD
 * indicating a greater number of cognitive *and motor* symptoms than the
 * criteria describe, with medication effects varying by profile.
 *
 * THE LIST DOES NOT STOP WHERE YOU EXPECT. That is the whole device, so the
 * motor block has to arrive after a real pause — long enough that the viewer
 * has decided the list is finished.
 *
 * DO NOT SAY that motor signs are diagnostic, or that anyone can check
 * themselves for them. This is a group-level finding about what the criteria
 * under-describe in adults, not a checklist.
 *
 * REVIEW BY: August 2027, or when the Lund work is published in full and the
 * effect sizes are available.
 */

const COGNITIVE = ["working memory", "sustained attention", "task switching", "planning"];
const MOTOR = ["fine motor control", "balance and coordination", "movement timing"];

const C_AT = 60;
const M_HEAD_AT = 210;
const M_AT = 250;
const STEP = 30;

const Row: React.FC<{ x: number; y: number; text: string; on: number; color: string }> = ({
  x,
  y,
  text,
  on,
  color,
}) => (
  <g opacity={on}>
    <rect x={x} y={y - 20} width={20} height={20} rx={5} fill={color} />
    <text x={x + 42} y={y} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={T.ink}>
      {text}
    </text>
  </g>
);

const Artefact: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="The inventory" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text
          x={150}
          y={1070}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={20}
          letterSpacing={4}
          fill={T.muted}
          opacity={smooth((frame - 30) / 20)}
        >
          WHAT THE CRITERIA DESCRIBE
        </text>
        {COGNITIVE.map((c, i) => (
          <Row
            key={c}
            x={150}
            y={1140 + i * 66}
            text={c}
            color={T.slate}
            on={smooth((frame - C_AT - i * STEP) / 20)}
          />
        ))}

        {/* And then it keeps going. */}
        <text
          x={150}
          y={1470}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={20}
          letterSpacing={4}
          fill={T.ember}
          opacity={smooth((frame - M_HEAD_AT) / 20)}
        >
          AND WHAT THEY DO NOT
        </text>
        {MOTOR.map((m, i) => (
          <Row
            key={m}
            x={150}
            y={1540 + i * 66}
            text={m}
            color={T.ember}
            on={smooth((frame - M_AT - i * STEP) / 20)}
          />
        ))}

        <text
          x={150}
          y={1780}
          fontFamily={grotesk}
          fontWeight={500}
          fontSize={28}
          fill={T.muted}
          opacity={smooth((frame - M_AT - 110) / 30)}
        >
          Lund University, 7 May 2026
        </text>
      </svg>

      <Copy>
        <Beat color={T.ink} size={84}>
          Adults with ADHD show more motor symptoms than the criteria describe.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const ByProfile: React.FC = () => (
  <AbsoluteFill name="By profile" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        And medication effects varied by profile.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Which is an argument for describing the profile, not just handing over
        the label.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const RS12CognitiveAndMotor: React.FC = () => (
  <AbsoluteFill name="RS12 Cognitive, and motor" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="The inventory">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="By profile">
        <ByProfile />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="RS12"
          line="The criteria were written watching children fail to sit still."
          signature="The motor half in adults is the part nobody looks for. Not a checklist — a group-level finding."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
