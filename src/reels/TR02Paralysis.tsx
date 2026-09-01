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
 * TR02 — "ADHD paralysis". Series TR, the feed.
 *
 * The phrase, large. Then it is replaced, in place, by the term the literature
 * actually uses. Not deleted — replaced, because the popular phrase is naming
 * something real and the reel's job is to hand over the word that finds help.
 *
 * SOURCE for the framing: Refresh Psychiatry, 25 March 2026, on "ADHD
 * paralysis" as the clearest illustration of social media's double edge — it
 * names something the diagnostic criteria describe badly, and it also travels
 * as a self-diagnosis shortcut.
 *
 * THE USEFUL PAYLOAD is the search term. Somebody who types "ADHD paralysis"
 * finds other people describing it; somebody who types "task initiation" finds
 * the interventions. That is a genuine, small, practical gift and it is the
 * only reason this reel is worth twenty seconds.
 *
 * DO NOT SAY that the phrase is wrong, silly, or made up by the internet as if
 * that settled anything. Vocabulary that spreads usually spreads because it
 * fits an experience nothing else was naming.
 *
 * REVIEW BY: August 2027.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const SWAP_AT = 150;

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const swap = interpolate(frame, [SWAP_AT, SWAP_AT + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <AbsoluteFill name="The phrase" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <clipPath id="tr02-w">
            <rect x={110} y={1120} width={860} height={200} />
          </clipPath>
        </defs>

        <g opacity={up}>
          <text x={150} y={1090} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
            WHAT THE FEED CALLS IT
          </text>
        </g>

        <g clipPath="url(#tr02-w)" opacity={up}>
          <text x={150} y={1240 + swap * 200} fontFamily={slab} fontWeight={700} fontSize={78} fill={T.ink}>
            ADHD paralysis
          </text>
          <text x={150} y={1240 - 200 + swap * 200} fontFamily={slab} fontWeight={700} fontSize={78} fill={T.ember}>
            initiation failure
          </text>
        </g>

        <g opacity={smooth((frame - SWAP_AT - 30) / 26)}>
          <text x={150} y={1390} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
            WHAT THE LITERATURE CALLS IT
          </text>
          <rect x={150} y={1430} width={780} height={2} fill={T.line} />
          {[
            "An executive function problem: the gap",
            "between knowing what to do and starting.",
          ].map((ln, i) => (
            <text key={ln} x={150} y={1500 + i * 46} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.slate}>
              {ln}
            </text>
          ))}
        </g>

        <g opacity={smooth((frame - SWAP_AT - 130) / 30)}>
          <rect x={150} y={1620} width={780} height={130} rx={12} fill={T.ink} />
          {["Search the second one. That is where", "anything written about it lives."].map((ln, i) => (
            <text key={ln} x={182} y={1672 + i * 42} fontFamily={grotesk} fontWeight={600} fontSize={31} fill={T.band}>
              {ln}
            </text>
          ))}
        </g>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={88}>
          &ldquo;ADHD paralysis&rdquo; is not a clinical term.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const StillReal: React.FC = () => (
  <AbsoluteFill name="Still real" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        It is also describing something completely real.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        Vocabulary spreads when it fits an experience nothing else was naming.
        That is worth respecting, not correcting.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const TR02Paralysis: React.FC = () => (
  <AbsoluteFill name="TR02 ADHD paralysis" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={350} name="The phrase">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Still real">
        <StillReal />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="TR02"
          line="A bad name for a real thing still beats no name."
          signature="But the search term that finds you something to try is task initiation."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
