import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * PC09 — we are not going to say Einstein. Series PC, on screen.
 *
 * Four famous names arrive in the format ADHD content always uses, and then a
 * rule is drawn through all four at once. Modelling the refusal is the content.
 *
 * WHY NAMING THEM IS NOT REPEATING THE CLAIM. Y13 refuses to print the 152%
 * figure even to debunk it, because a number detaches from its correction and
 * travels alone. A name struck through does not: the strike is the same object
 * as the name and cannot be screenshotted without it. The reel also never
 * asserts, at any point, that any of these people had anything — the copy is
 * about what can and cannot be established about the dead.
 *
 * THE FOUR REASONS ARE THE ARGUMENT: no clinical history, no informant, no
 * record of impairment, and no way for the claim to be wrong. That last one is
 * the real objection. A claim that nothing could disprove is not evidence about
 * a person, it is a compliment with a diagnosis attached.
 *
 * DO NOT SAY that these people definitely did not have ADHD either. That is the
 * same unfalsifiable move with the sign flipped. The position is that the
 * question cannot be answered, not that the answer is no.
 *
 * REVIEW BY: never. This one does not perish.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const NAMES = ["Einstein", "Mozart", "Da Vinci", "Churchill"];
const NAME_AT = 60;
const NAME_STEP = 34;
const STRIKE_AT = 210;

const REASONS = ["no clinical history", "no informant", "no record of impairment", "no way to be wrong"];

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const strike = interpolate(frame, [STRIKE_AT, STRIKE_AT + 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <AbsoluteFill name="Four names" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {NAMES.map((n, i) => {
          const y = 1120 + i * 96;
          const on = smooth((frame - NAME_AT - i * NAME_STEP) / 20);
          return (
            <g key={n}>
              <text x={150} y={y} fontFamily={slab} fontWeight={700} fontSize={68} fill={T.ink} opacity={on * (1 - strike * 0.55)}>
                {n}
              </text>
              {/* The strike is part of the same object as the name. */}
              <rect
                x={144}
                y={y - 22}
                width={(n.length * 34 + 10) * strike}
                height={7}
                rx={3.5}
                fill={T.ember}
              />
            </g>
          );
        })}

        <g opacity={smooth((frame - STRIKE_AT - 40) / 26)}>
          <rect x={150} y={1540} width={780} height={2} fill={T.line} />
          {REASONS.map((r, i) => (
            <text
              key={r}
              x={150}
              y={1600 + i * 52}
              fontFamily={grotesk}
              fontWeight={500}
              fontSize={33}
              fill={T.slate}
              opacity={smooth((frame - STRIKE_AT - 46 - i * 22) / 20)}
            >
              {r}
            </text>
          ))}
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          We are not going to tell you Einstein had it.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const CannotBeWrong: React.FC = () => (
  <AbsoluteFill name="Cannot be wrong" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={82}>
        A claim that nothing could disprove is not evidence about a person.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        We are not saying they did not have it either. We are saying nobody can
        know, and that pretending otherwise costs us the right to be believed
        about everything else.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC09NotEinstein: React.FC = () => (
  <AbsoluteFill name="PC09 We are not going to say Einstein" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={340} name="Four names">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={150} name="Cannot be wrong">
        <CannotBeWrong />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC09"
          line="You cannot diagnose the dead."
          signature="It is the oldest move in ADHD content and we are refusing it on camera, which is the only way a refusal counts."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
