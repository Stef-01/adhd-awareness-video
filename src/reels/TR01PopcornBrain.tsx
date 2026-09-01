import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * TR01 — popcorn brain is not ADHD. Series TR, the feed.
 *
 * Two bars on one lifetime. The lower one starts at birth and never stops. The
 * upper one starts the day you got a smartphone. They describe different
 * things and the internet has spent two years merging them.
 *
 * ATTRIBUTION, resolved from the primary source on 31 August 2026: the term is
 * David M. Levy's, and the University of Washington Information School's own
 * news page carries it on 9 August 2011 — "UW iSchool researcher David Levy
 * says too much time in front of digital devices could lead to 'popcorn
 * brain'". A widely-shared post attributes it to Wisconsin. It is Washington,
 * and the reel says Washington.
 *
 * NBC News, 22 July 2026, states the distinction plainly: popcorn brain is
 * jumping between tasks under heavy digital load, and it is different from
 * ADHD. We are agreeing with a mainstream outlet here, not correcting one.
 *
 * THE TEST IS THE PAYOFF. "If it stops when you put the phone down, it was the
 * phone." That is a genuinely useful discriminator for a viewer and it costs
 * nothing to run. It is also not a diagnostic instrument and the reel does not
 * pretend otherwise.
 *
 * DO NOT SAY that popcorn brain is fake, or that people who describe it are
 * imagining things. It is a real description of a real modern experience. It is
 * just not this one.
 *
 * REVIEW BY: August 2027.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const X0 = 150;
const X1 = 940;
const PHONE_AT = 0.62;

const GROW_A = 90;
const GROW_B = 200;

const TheTimeline: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const a = interpolate(frame, [GROW_A, GROW_A + 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const b = interpolate(frame, [GROW_B, GROW_B + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const phoneX = X0 + (X1 - X0) * PHONE_AT;

  return (
    <AbsoluteFill name="The timeline" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <text x={X0} y={1080} fontFamily={grotesk} fontWeight={600} fontSize={20} letterSpacing={4} fill={T.muted}>
            ONE LIFETIME
          </text>
          <rect x={X0} y={1560} width={X1 - X0} height={3} fill={T.line} />
          <text x={X0} y={1606} fontFamily={grotesk} fontWeight={500} fontSize={26} fill={T.grey}>
            born
          </text>
          <text x={phoneX} y={1606} textAnchor="middle" fontFamily={grotesk} fontWeight={500} fontSize={26} fill={T.grey}>
            first smartphone
          </text>
        </g>

        {/* Starts at the beginning and does not stop. */}
        <g opacity={up}>
          <rect x={X0} y={1420} width={(X1 - X0) * a} height={54} rx={27} fill={T.ember} />
          <text x={X0} y={1400} fontFamily={grotesk} fontWeight={700} fontSize={34} fill={T.ember} opacity={a}>
            ADHD
          </text>
        </g>

        {/* Starts where the phone does. */}
        <g opacity={up}>
          <rect
            x={phoneX}
            y={1250}
            width={(X1 - phoneX) * b}
            height={54}
            rx={27}
            fill={T.slate}
          />
          <text x={phoneX} y={1230} fontFamily={grotesk} fontWeight={700} fontSize={34} fill={T.slate} opacity={b}>
            popcorn brain
          </text>
          <rect x={phoneX - 2} y={1250} width={4} height={310} fill={T.axis} opacity={b} />
        </g>

        <text
          x={X0}
          y={1720}
          fontFamily={grotesk}
          fontWeight={500}
          fontSize={28}
          fill={T.muted}
          opacity={smooth((frame - GROW_B - 70) / 30)}
        >
          David M. Levy, University of Washington, 2011
        </text>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={92}>
          Popcorn brain is not ADHD.
        </Beat>
        <Sub at={300} color={T.bronze}>
          One is what screens do to anyone. The other started before you had a
          phone.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const PutItDown: React.FC = () => (
  <AbsoluteFill name="Put it down" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        If it stops when you put the phone down, it was the phone.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        That is not a diagnostic test. It is just a question worth asking before
        you reach for the other word.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR01PopcornBrain: React.FC = () => (
  <AbsoluteFill name="TR01 Popcorn brain is not ADHD" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="The timeline">
        <TheTimeline />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Put it down">
        <PutItDown />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR01"
          line="The term is fifteen years old and was never about ADHD."
          signature="Coined 2011, before short-form video existed. NBC News said the same thing in July 2026. Neither one is a moral failing."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
