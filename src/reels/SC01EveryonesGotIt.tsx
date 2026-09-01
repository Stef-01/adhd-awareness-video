import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { useReelFrame } from "./shared/tempo";

/**
 * SC01 — "everyone's got it these days." The first send cut.
 *
 * This is the reference implementation of docs/adhdme-performance-spec.md. It
 * exists to prove the S tier works before we cut fifteen more, and every rule
 * is visible in the code below.
 *
 *  S1 · the claim is fully legible at frame 0. No fade, no rise. It is simply
 *       already there when the reel starts.
 *  S2 · the strike begins at frame 18 — something moves inside the first
 *       0.6 seconds.
 *  S4 · six events in twelve seconds: claim, strike, line one, line two, the
 *       ratio, the send line. One roughly every two seconds.
 *  S5 · the whole payload is in the first five seconds. There is no back half
 *       to wait for, because a send cut has no back half.
 *  S6 · it loops. Everything after the claim fades out over the last 40
 *       frames, so frame 359 is frame 0 and the replay is seamless. Replay
 *       rate feeds the number one ranking signal and we have never once
 *       collected any.
 *  S7 · it names the recipient on screen.
 *  S8 · 360 frames — twelve seconds.
 *
 * NO END CARD, DELIBERATELY. The standard 190-frame end card would be more
 * than half of this reel. The brand mark is a single small line instead, and
 * the reel gives up the logo animation in exchange for being sendable.
 *
 * SOURCE, and it is the same as TR09's: Massuti et al., Neurosci Biobehav Rev
 * 2021, via Cortese, JAMA Network Open, 8 April 2026 (open access) — for every
 * one person receiving ADHD medication without a formal diagnosis, about three
 * diagnosed people who might benefit are not receiving it.
 *
 * DO NOT SAY that nobody is over-diagnosed. Z03 exists because both are true of
 * different people. This is a claim about which way the imbalance runs.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

export const SEND_CUT_FRAMES = 360;

const STRIKE_AT = 18;
const L1_AT = 46;
const L2_AT = 92;
const RATIO_AT = 150;
const SEND_AT = 240;
/**
 * Everything but the claim is gone by the last frame, so the loop is seamless.
 *
 * IN REEL FRAMES, NOT COMPOSITION FRAMES. useReelFrame multiplies by 1/0.7, so a
 * 360-frame composition runs 0..514 in the space these constants live in. The
 * first cut set this to 320 and the whole reel had faded out by composition
 * frame 250 — two-thirds of the way through — which is the single easiest
 * mistake to make in this codebase.
 */
const FADE_FROM = 455;
const FADE_OVER = 55;

export const SC01EveryonesGotIt: React.FC = () => {
  const frame = useReelFrame();
  const strike = interpolate(frame, [STRIKE_AT, STRIKE_AT + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  // One value closes the whole reel back to its own first frame.
  const out = 1 - smooth((frame - FADE_FROM) / FADE_OVER);

  return (
    <AbsoluteFill name="SC01 Everyone's got it" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* S1. Present at frame 0, at full opacity, not moving. */}
        <text x={90} y={520} fontFamily={grotesk} fontWeight={800} fontSize={86} letterSpacing={-3} fill={T.slate}>
          &ldquo;Everyone&rsquo;s got it
        </text>
        <text x={90} y={614} fontFamily={grotesk} fontWeight={800} fontSize={86} letterSpacing={-3} fill={T.slate}>
          these days.&rdquo;
        </text>
        <rect x={84} y={492} width={640 * strike} height={9} rx={4.5} fill={T.ember} />
        <rect x={84} y={586} width={420 * strike} height={9} rx={4.5} fill={T.ember} />

        <g opacity={out}>
          <text
            x={90}
            y={840}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={T.ink}
            opacity={smooth((frame - L1_AT) / 16)}
          >
            Prevalence hasn&rsquo;t moved.
          </text>
          <text
            x={90}
            y={940}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={T.ember}
            opacity={smooth((frame - L2_AT) / 16)}
          >
            Diagnosis has.
          </text>

          {/* The ratio, compressed to two lines. */}
          <g opacity={smooth((frame - RATIO_AT) / 22)}>
            <rect x={90} y={1080} width={900} height={300} rx={16} fill={T.ink} />
            <text x={130} y={1170} fontFamily={slab} fontWeight={700} fontSize={62} fill={T.band}>
              1
            </text>
            <text x={196} y={1170} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={T.paper}>
              medicated without a diagnosis
            </text>
            <text x={130} y={1290} fontFamily={slab} fontWeight={700} fontSize={62} fill={T.band}>
              3
            </text>
            <text x={196} y={1290} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={T.paper}>
              diagnosed, and not treated
            </text>
          </g>

          {/* S7. The reason this reel exists. */}
          <text
            x={90}
            y={1500}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={46}
            fill={T.bronze}
            opacity={smooth((frame - SEND_AT) / 20)}
          >
            Send this to whoever said it.
          </text>

          <text
            x={90}
            y={1600}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={27}
            fill={T.muted}
            opacity={smooth((frame - SEND_AT - 20) / 20)}
          >
            Massuti et al. 2021, via Cortese, JAMA Netw Open 2026 · adhdme.au
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
