import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { useReelFrame } from "./shared/tempo";

/**
 * SC02 — "you'd have known as a kid." Send cut, Block C response set.
 *
 * The twelve-second version of RS02, built to be pasted directly under the
 * comment it answers. Same sourcing, same turn, none of the build-up: RS02
 * spends its first six seconds earning the number, and a response cut has no
 * six seconds to spend.
 *
 * Follows docs/adhdme-performance-spec.md exactly, as SC01 does — claim legible
 * at frame 0, five events, whole payload inside five seconds, loops, names its
 * recipient, no end card.
 *
 * SOURCE, inherited from RS02 and read in full there, not re-derived here:
 * extending the age-of-onset criterion from 7 to 12 was associated with
 * estimated prevalence moving from 7.38% to 10.84% — Vande Voort et al.,
 * JAACAP 2014, via Cortese, JAMA Network Open, 8 April 2026 (open access).
 * The later-onset group "did not differ from those with an earlier onset in
 * terms of symptom severity or patterns of psychiatric comorbidity".
 *
 * THE TURN IS THE POINT AND IT IS NOT OPTIONAL. Without it this reel says
 * "your diagnosis is a definitional artefact", which is the opposite of what
 * the paper found and the exact thing the original comment was implying. If a
 * future edit needs to lose a beat, lose the percentages, not the turn.
 *
 * DO NOT SAY that the criterion change explains the rise. Cortese's word is
 * "among". RS02 carries that qualification in full; this cut earns the right
 * to omit it only by making no claim about the rise at all.
 *
 * REVIEW BY: August 2027, with RS02.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

export const SEND_CUT_FRAMES = 360;

const STRIKE_AT = 18;
const LINE_AT = 46;
const CARD_AT = 130;
const TURN_AT = 250;
const SEND_AT = 330;
/** Reel frames, not composition frames. See the note in SC01. */
const FADE_FROM = 455;
const FADE_OVER = 55;

export const SC02TheyMovedTheAge: React.FC = () => {
  const frame = useReelFrame();
  const strike = interpolate(frame, [STRIKE_AT, STRIKE_AT + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const out = 1 - smooth((frame - FADE_FROM) / FADE_OVER);

  return (
    <AbsoluteFill name="SC02 They moved the age" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Present at frame 0, full opacity, not moving. */}
        <text x={90} y={520} fontFamily={grotesk} fontWeight={800} fontSize={86} letterSpacing={-3} fill={T.slate}>
          &ldquo;You&rsquo;d have known
        </text>
        <text x={90} y={614} fontFamily={grotesk} fontWeight={800} fontSize={86} letterSpacing={-3} fill={T.slate}>
          as a kid.&rdquo;
        </text>
        <rect x={84} y={492} width={620 * strike} height={9} rx={4.5} fill={T.ember} />
        <rect x={84} y={586} width={380 * strike} height={9} rx={4.5} fill={T.ember} />

        <g opacity={out}>
          <text
            x={90}
            y={840}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={T.ink}
            opacity={smooth((frame - LINE_AT) / 16)}
          >
            They moved the age
          </text>
          <text
            x={90}
            y={932}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={T.ember}
            opacity={smooth((frame - LINE_AT - 26) / 16)}
          >
            from 7 to 12.
          </text>

          {/* What that one edit did to the estimate. */}
          <g opacity={smooth((frame - CARD_AT) / 22)}>
            <rect x={90} y={1060} width={900} height={230} rx={16} fill={T.ink} />
            <text x={140} y={1178} fontFamily={slab} fontWeight={700} fontSize={72} fill={T.grey}>
              7.38%
            </text>
            <text x={430} y={1172} fontFamily={grotesk} fontWeight={700} fontSize={56} fill={T.axis}>
              &rarr;
            </text>
            <text x={530} y={1178} fontFamily={slab} fontWeight={700} fontSize={72} fill={T.band}>
              10.84%
            </text>
            <text x={140} y={1240} fontFamily={grotesk} fontWeight={500} fontSize={30} fill={T.axis}>
              estimated prevalence, same children, one criterion
            </text>
          </g>

          {/* The turn. Not optional — see the header. */}
          <text
            x={90}
            y={1420}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={62}
            letterSpacing={-2}
            fill={T.ink}
            opacity={smooth((frame - TURN_AT) / 20)}
          >
            The ones it found were
          </text>
          <text
            x={90}
            y={1498}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={62}
            letterSpacing={-2}
            fill={T.ink}
            opacity={smooth((frame - TURN_AT - 22) / 20)}
          >
            just as unwell.
          </text>

          <text
            x={90}
            y={1640}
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
            y={1730}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={27}
            fill={T.muted}
            opacity={smooth((frame - SEND_AT - 20) / 20)}
          >
            Vande Voort et al. 2014, via Cortese, JAMA Netw Open 2026 · adhdme.au
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
