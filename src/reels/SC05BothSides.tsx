import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { useReelFrame } from "./shared/tempo";

/**
 * SC05 — "it's overdiagnosed." Send cut, Block C response set.
 *
 * The twelve-second version of Z03, and the only cut in this tier that does not
 * strike its opening claim.
 *
 * WHY THERE IS NO STRIKE. Every other send cut opens on something wrong and
 * crosses it out. This one opens on something that is true, and the reel would
 * be dishonest if it drew a line through it. So the second claim simply arrives
 * underneath the first, in the same weight and the same colour, and neither is
 * marked as the loser. That arrival is also what satisfies S2 — something moves
 * before frame 20 without anything being contradicted.
 *
 * It is the hardest of these to make sendable, because it refuses to hand the
 * viewer a win. What makes it forwardable is that it is correct whichever camp
 * you are in, so both camps can send it at each other.
 *
 * SOURCES, inherited from Z03 and read there:
 *   Deloitte Access Economics, 2019 — an estimated 814,500 Australians have
 *   ADHD. AIHW, ADHD medications dispensed, data to 2023-24 — just under
 *   600,000 patients. Drug Utilisation Sub-Committee, September 2023, quoted in
 *   the government response — medicine use in under-18s is approaching
 *   prevalence, while adult prescribing remains below prevalence estimates.
 *
 * THE TWO GROUPS ARE THE WHOLE REEL. "Both are true" on its own is a shrug.
 * The DUSC split is what turns it into a claim you can check.
 *
 * DO NOT SAY that psychiatrists are gatekeepers protecting turf, and do not
 * draw either camp as the villain. Z03 carries that instruction and so does
 * this.
 *
 * REVIEW BY: when the next AIHW release lands, with Z03.
 */

export const SEND_CUT_FRAMES = 360;

const SECOND_AT = 18;
const BOTH_AT = 66;
const CARD_AT = 140;
const SEND_AT = 320;
/** Reel frames, not composition frames. See the note in SC01. */
const FADE_FROM = 455;
const FADE_OVER = 55;

export const SC05BothSides: React.FC = () => {
  const frame = useReelFrame();
  const out = 1 - smooth((frame - FADE_FROM) / FADE_OVER);

  return (
    <AbsoluteFill name="SC05 Both sides" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Legible at frame 0, and never crossed out. */}
        <text x={90} y={520} fontFamily={grotesk} fontWeight={800} fontSize={80} letterSpacing={-3} fill={T.slate}>
          &ldquo;It&rsquo;s overdiagnosed.&rdquo;
        </text>
        {/* Same weight, same colour. Neither one loses. */}
        <text
          x={90}
          y={624}
          fontFamily={grotesk}
          fontWeight={800}
          fontSize={80}
          letterSpacing={-3}
          fill={T.slate}
          opacity={smooth((frame - SECOND_AT) / 20)}
        >
          &ldquo;It&rsquo;s underdiagnosed.&rdquo;
        </text>

        <g opacity={out}>
          <text
            x={90}
            y={800}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={T.ember}
            opacity={smooth((frame - BOTH_AT) / 16)}
          >
            Both. Different people.
          </text>

          {/* The split that makes it checkable. */}
          <g opacity={smooth((frame - CARD_AT) / 22)}>
            <rect x={90} y={900} width={900} height={462} rx={16} fill={T.ink} />
            <text x={140} y={984} fontFamily={grotesk} fontWeight={700} fontSize={30} letterSpacing={3} fill={T.grey}>
              UNDER 18
            </text>
            <text x={140} y={1050} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={T.paper}>
              use approaching prevalence
            </text>
            <rect x={140} y={1096} width={800} height={2} fill={T.slate} />
            <text x={140} y={1166} fontFamily={grotesk} fontWeight={700} fontSize={30} letterSpacing={3} fill={T.grey}>
              ADULTS
            </text>
            <text x={140} y={1232} fontFamily={grotesk} fontWeight={500} fontSize={38} fill={T.band}>
              prescribing still below it
            </text>
            {/* Whole population, not the adults row. It needs its own rule or it
                reads as a footnote to the line above it. */}
            <rect x={140} y={1272} width={800} height={2} fill={T.slate} />
            <text x={140} y={1330} fontFamily={slab} fontWeight={700} fontSize={28} fill={T.axis}>
              814,500 estimated · just under 600,000 dispensed
            </text>
          </g>

          <text
            x={90}
            y={1470}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={46}
            fill={T.bronze}
            opacity={smooth((frame - SEND_AT) / 20)}
          >
            Send this to both of them.
          </text>

          <text
            x={90}
            y={1560}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={27}
            fill={T.muted}
            opacity={smooth((frame - SEND_AT - 20) / 20)}
          >
            Deloitte 2019 · AIHW to 2023-24 · DUSC Sept 2023 · adhdme.au
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
