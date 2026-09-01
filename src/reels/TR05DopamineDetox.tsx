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
 * TR05 — the detox that isn't. Series TR, the feed.
 *
 * Two words. One of them gets struck out and replaced; the other survives. The
 * practice underneath is reasonable and the name is nonsense, and separating
 * those two facts is the entire reel.
 *
 * "Dopamine detox" is already on slate 1's do-not-recommend list, and S09 is
 * the reel that establishes you are not detoxing from anything. This is the
 * standalone version for people arriving from the phrase itself.
 *
 * WHY THE PRACTICE SURVIVES THE EDIT. What people are actually doing when they
 * do this is reducing very high-salience stimulation for a period. That is a
 * coherent thing to try. It is not a detox, there is no accumulation, and
 * nothing is being flushed — dopamine is a signalling molecule your body makes
 * continuously, not a residue.
 *
 * DO NOT SAY that anyone doing it is stupid, and do not claim the practice
 * works for ADHD — we have no evidence that it does. The claim is narrower: the
 * mechanism story is wrong, and the behaviour is harmless.
 *
 * REVIEW BY: never, really. The chemistry is not going to change.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const STRIKE_AT = 110;
const REPLACE_AT = 190;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const strike = interpolate(frame, [STRIKE_AT, STRIKE_AT + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const rep = smooth((frame - REPLACE_AT) / 26);

  return (
    <AbsoluteFill name="Two words" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <text x={150} y={1180} fontFamily={slab} fontWeight={700} fontSize={86} fill={T.grey}>
            dopamine
          </text>
          <text x={150} y={1300} fontFamily={slab} fontWeight={700} fontSize={86} fill={T.ink}>
            detox
          </text>
        </g>

        {/* One word goes. The other stays, and it is the wrong one to keep. */}
        <rect x={144} y={1148} width={370 * strike} height={9} rx={4.5} fill={T.ember} />
        <rect x={144} y={1268} width={230 * strike} height={9} rx={4.5} fill={T.ember} />

        <g opacity={rep}>
          <rect x={150} y={1380} width={780} height={2} fill={T.line} />
          <text x={150} y={1450} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
            WHAT PEOPLE ACTUALLY MEAN
          </text>
          {["Less very high-stimulation input,", "for a while."].map((ln, i) => (
            <text key={ln} x={150} y={1524 + i * 56} fontFamily={slab} fontWeight={700} fontSize={48} fill={T.ink}>
              {ln}
            </text>
          ))}
          {["No accumulation. Nothing to flush.", "Your body makes it continuously."].map((ln, i) => (
            <text key={ln} x={150} y={1680 + i * 42} fontFamily={grotesk} fontWeight={500} fontSize={30} fill={T.slate}>
              {ln}
            </text>
          ))}
        </g>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={88}>
          You cannot detox from a chemical your body makes.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const KeepThePractice: React.FC = () => (
  <AbsoluteFill name="Keep the practice" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        The practice underneath is reasonable. The name is not.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        We have no evidence it helps ADHD specifically. We do know the mechanism
        story is wrong, and that it costs nothing to try.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR05DopamineDetox: React.FC = () => (
  <AbsoluteFill name="TR05 The detox that isn't" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={330} name="Two words">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Keep the practice">
        <KeepThePractice />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR05"
          line="Keep the practice. Drop the word."
          signature="On the do-not-recommend list, and S09 is the longer version of why you are not detoxing from anything."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
