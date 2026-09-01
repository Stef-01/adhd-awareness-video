import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { useReelFrame } from "./shared/tempo";

/**
 * SC04 — "4.1 million prescriptions." Send cut, Block C response set.
 *
 * The twelve-second version of RS03, for pasting under the headline itself.
 * Prescriptions is the number that gets quoted; patients is the number
 * underneath it, and the gap between them is a monthly repeat.
 *
 * SOURCE, inherited from RS03 and read there, not re-derived here: Australian
 * Financial Review, 11 April 2026, on PBS data — 4.1m scripts to 530,537
 * patients in 2023, against 3.2m to 413,753 in 2022.
 *
 * THE SECOND NUMBER PAIR IS NOT DECORATION. Without 413,753 -> 530,537 on
 * screen this reel says the rise is a counting artefact, and it is not. RS03
 * carries that correction in its payoff and this cut has to carry it too, in
 * the same breath, or it is a more misleading reel than the headline it is
 * answering.
 *
 * THE CLAIM IS NOT STRUCK OUT. 4.1 million prescriptions is a correct figure;
 * it is simply not a count of patients. The other cuts in this tier open on
 * something false and cross it out, and reusing that gesture here would be a
 * small lie in the service of a true point. It gets an underline instead.
 *
 * DO NOT round 530,537. The precision is the point — it is a count of people,
 * and rounding it makes it look like the same kind of estimate as the 4.1m.
 *
 * REVIEW BY: when the next PBS year lands, with RS03.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

export const SEND_CUT_FRAMES = 360;

const MARK_AT = 18;
const LINE_AT = 46;
const CARD_AT = 130;
const TURN_AT = 250;
const SEND_AT = 330;
/** Reel frames, not composition frames. See the note in SC01. */
const FADE_FROM = 455;
const FADE_OVER = 55;

export const SC04ScriptsNotPeople: React.FC = () => {
  const frame = useReelFrame();
  const mark = interpolate(frame, [MARK_AT, MARK_AT + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const out = 1 - smooth((frame - FADE_FROM) / FADE_OVER);

  return (
    <AbsoluteFill name="SC04 Scripts are not people" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text x={90} y={520} fontFamily={grotesk} fontWeight={800} fontSize={86} letterSpacing={-3} fill={T.slate}>
          &ldquo;4.1 million
        </text>
        <text x={90} y={614} fontFamily={grotesk} fontWeight={800} fontSize={86} letterSpacing={-3} fill={T.slate}>
          prescriptions.&rdquo;
        </text>
        {/* UNDERLINE, NOT A STRIKE. 4.1 million is a true number. Every other cut
            in this tier crosses out something false; drawing a line through a
            correct figure would make this reel the thing it is complaining
            about. The ember rule means "this is the number you were given",
            not "this number is wrong". */}
        <rect x={84} y={548} width={478 * mark} height={8} rx={4} fill={T.ember} />
        <rect x={84} y={642} width={624 * mark} height={8} rx={4} fill={T.ember} />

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
            530,537 people.
          </text>

          {/* The arithmetic, because asserting it is not the argument. */}
          <g opacity={smooth((frame - CARD_AT) / 22)}>
            <rect x={90} y={940} width={900} height={250} rx={16} fill={T.ink} />
            <text x={140} y={1046} fontFamily={slab} fontWeight={700} fontSize={62} fill={T.band}>
              about 8 each
            </text>
            <text x={140} y={1120} fontFamily={grotesk} fontWeight={500} fontSize={34} fill={T.axis}>
              a year. Which is a monthly repeat.
            </text>
          </g>

          {/* Not optional. See the header. */}
          <text
            x={90}
            y={1330}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={58}
            letterSpacing={-2}
            fill={T.ink}
            opacity={smooth((frame - TURN_AT) / 20)}
          >
            People did rise too.
          </text>
          <text
            x={90}
            y={1408}
            fontFamily={slab}
            fontWeight={700}
            fontSize={50}
            fill={T.ember}
            opacity={smooth((frame - TURN_AT - 22) / 20)}
          >
            413,753 &rarr; 530,537
          </text>

          <text
            x={90}
            y={1560}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={46}
            fill={T.bronze}
            opacity={smooth((frame - SEND_AT) / 20)}
          >
            Send this under the headline.
          </text>

          <text
            x={90}
            y={1650}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={27}
            fill={T.muted}
            opacity={smooth((frame - SEND_AT - 20) / 20)}
          >
            AFR 11 April 2026, on PBS data · adhdme.au
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
