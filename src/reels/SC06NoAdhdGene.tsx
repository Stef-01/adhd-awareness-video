import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { useReelFrame } from "./shared/tempo";

/**
 * SC06 — "they found the ADHD gene." Send cut, Block C response set.
 *
 * The twelve-second version of RS05. This one does strike its claim out, and is
 * entitled to: unlike SC04's 4.1 million and SC05's "it's overdiagnosed", there
 * is no reading on which "the ADHD gene" is a true statement.
 *
 * SOURCE, inherited from RS05 and read there: Nature Outlook: ADHD, 21 January
 * 2026 — rare genetic variants conferring high risk and pointing at fundamental
 * disruptions in neuronal biology, alongside the long-established highly
 * polygenic picture.
 *
 * BOTH PANELS OR NEITHER. The polygenic picture on its own invites "so it is
 * barely genetic at all"; the rare-variant finding on its own invites "so they
 * did find it". The reel is only honest with both on screen at once, which is
 * also RS05's entire composition.
 *
 * THE DOTS ARE NOT DATA. Generated from an index — Math.random is unavailable
 * here and would change the reel on every render anyway. They are a picture of
 * "many small", and nothing about the arrangement means anything.
 *
 * DO NOT SAY that a genetic finding makes anything fixed or untreatable.
 * Heritability is not destiny. This reel makes no prognostic claim at all and
 * must not acquire one — there is no room in twelve seconds to qualify it.
 *
 * REVIEW BY: January 2028, with RS05.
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

/** Deterministic scatter. An index, never Math.random. */
const DOTS = Array.from({ length: 168 }, (_, i) => ({
  x: 138 + ((i * 37) % 15) * 24,
  y: 1040 + Math.floor(((i * 37) % 165) / 15) * 22,
}));

export const SC06NoAdhdGene: React.FC = () => {
  const frame = useReelFrame();
  const strike = interpolate(frame, [STRIKE_AT, STRIKE_AT + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const out = 1 - smooth((frame - FADE_FROM) / FADE_OVER);

  return (
    <AbsoluteFill name="SC06 No ADHD gene" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text x={90} y={500} fontFamily={grotesk} fontWeight={800} fontSize={86} letterSpacing={-3} fill={T.slate}>
          &ldquo;They found the
        </text>
        <text x={90} y={594} fontFamily={grotesk} fontWeight={800} fontSize={86} letterSpacing={-3} fill={T.slate}>
          ADHD gene.&rdquo;
        </text>
        <rect x={84} y={472} width={600 * strike} height={9} rx={4.5} fill={T.ember} />
        <rect x={84} y={566} width={520 * strike} height={9} rx={4.5} fill={T.ember} />

        <g opacity={out}>
          <text
            x={90}
            y={800}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={72}
            letterSpacing={-3}
            fill={T.ink}
            opacity={smooth((frame - LINE_AT) / 16)}
          >
            There is no such thing.
          </text>

          {/* Both architectures, at once. Either alone is misleading. */}
          <g opacity={smooth((frame - CARD_AT) / 22)}>
            <rect x={90} y={900} width={430} height={420} rx={16} fill={T.ink} />
            <text x={126} y={972} fontFamily={grotesk} fontWeight={700} fontSize={28} letterSpacing={2} fill={T.grey}>
              HUNDREDS
            </text>
            {DOTS.map((d) => (
              <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r={4} fill={T.axis} />
            ))}
            <text x={126} y={1300} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.paper}>
              of tiny effects
            </text>

            <rect x={560} y={900} width={430} height={420} rx={16} fill={T.ink} />
            <text x={596} y={972} fontFamily={grotesk} fontWeight={700} fontSize={28} letterSpacing={2} fill={T.grey}>
              A FEW
            </text>
            <circle cx={666} cy={1080} r={38} fill={T.band} />
            <circle cx={790} cy={1080} r={38} fill={T.band} />
            <circle cx={666} cy={1176} r={38} fill={T.band} />
            <circle cx={790} cy={1176} r={38} fill={T.band} />
            <text x={596} y={1300} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.paper}>
              rare, high risk
            </text>
          </g>

          <text
            x={90}
            y={1420}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={58}
            letterSpacing={-2}
            fill={T.ink}
            opacity={smooth((frame - TURN_AT) / 20)}
          >
            Both are true. Neither
          </text>
          <text
            x={90}
            y={1490}
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={58}
            letterSpacing={-2}
            fill={T.ink}
            opacity={smooth((frame - TURN_AT - 20) / 20)}
          >
            is &ldquo;the gene&rdquo;.
          </text>

          <text
            x={90}
            y={1610}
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
            y={1700}
            fontFamily={grotesk}
            fontWeight={500}
            fontSize={27}
            fill={T.muted}
            opacity={smooth((frame - SEND_AT - 20) / 20)}
          >
            Nature Outlook: ADHD, 21 January 2026 · adhdme.au
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
