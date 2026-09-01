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
 * PC06 — what the sceptics get right. Series PC, on screen.
 *
 * ⚕ Second reader before publishing. Not because anything here is clinically
 * risky, but because it is the single most reputationally load-bearing reel on
 * either slate and it should not go out on one person's judgement.
 *
 * Four concessions, ticked one at a time, before a word of defence. Then the
 * turn. The order is the entire design: an audience that has watched you agree
 * with them four times will hear the fifth thing you say, and an audience that
 * has watched you disagree immediately will not.
 *
 * Every concession is real and none of them is hedged:
 *   · private assessment has commercial incentives
 *   · assessment quality genuinely varies between assessors
 *   · self-report questionnaires are easy to pass
 *   · there is no biological test
 *
 * The last two come straight from Cortese, JAMA Network Open, 8 April 2026,
 * which grants exactly these points — no objective biomarkers with adequate
 * sensitivity and specificity, diagnosis therefore clinical and open to
 * variability, symptoms non-specific and easy to misread.
 *
 * THE TURN IS NOT A REBUTTAL OF THOSE FOUR. It is that none of them bears on
 * whether the condition is real. DSM-5 field trials found the reliability of
 * ADHD diagnoses, properly made, "ranked among the highest of the
 * childhood-onset disorders" (Freedman et al., Am J Psychiatry 2013, cited in
 * Cortese 2026). The problem is training and variability between assessors, not
 * the construct.
 *
 * DO NOT SAY, and this is the reel's whole discipline: nothing about anyone's
 * motives. No "grifter", no "denier", no "bad faith". The moment this reel
 * characterises a person instead of an argument it stops working, and the
 * people it was built to reach stop watching.
 *
 * REVIEW BY: August 2027.
 */

const TICK_AT = 70;
const TICK_STEP = 78;

const CONCESSIONS = [
  ["Private assessment has", "commercial incentives."],
  ["Assessment quality genuinely", "varies between assessors."],
  ["Self-report questionnaires", "are easy to pass."],
  ["There is no biological test."],
];

const ROW = 1130;
const ROW_STEP = 165;

const Tick: React.FC<{ y: number; on: number }> = ({ y, on }) => (
  <g opacity={on}>
    <circle cx={186} cy={y} r={26} fill={T.ember} />
    <path
      d={`M ${174} ${y} L ${183} ${y + 10} L ${199} ${y - 10}`}
      stroke={T.paper}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </g>
);

const FourThings: React.FC = () => {
  const frame = useReelFrame();

  return (
    <AbsoluteFill name="Four things" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {CONCESSIONS.map((lines, i) => {
          const at = TICK_AT + i * TICK_STEP;
          const on = smooth((frame - at) / 22);
          const y = ROW + i * ROW_STEP;
          return (
            <g key={i}>
              <Tick y={y - 14} on={on} />
              {lines.map((ln, j) => (
                <text
                  key={ln}
                  x={244}
                  y={y + j * 50}
                  fontFamily={grotesk}
                  fontWeight={600}
                  fontSize={42}
                  fill={T.ink}
                  opacity={on}
                >
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          Four things the sceptics are right about.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const NoneOfThat: React.FC = () => (
  <AbsoluteFill name="None of that" style={{ backgroundColor: T.ember }}>
    <Payoff>
      <Beat color={T.ink} size={80}>
        None of that is evidence the condition is not real.
      </Beat>
      <Sub at={52} color={T.paper} size={52}>
        Properly made, ADHD diagnoses ranked among the most reliable of the
        childhood-onset disorders in the DSM-5 field trials.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC06WhatScepticsGetRight: React.FC = () => (
  <AbsoluteFill name="PC06 What the sceptics get right" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="Four things">
        <FourThings />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="None of that">
        <NoneOfThat />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC06"
          line="The people harmed most by bad assessment are the people who have it."
          signature="Freedman et al. 2013 and Cortese, JAMA Network Open, April 2026. The problem is training and variability, not the construct."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
