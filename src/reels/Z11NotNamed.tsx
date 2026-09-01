import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Z11 — not named.
 *
 * VERIFIED 31 August 2026, against the department's own pages rather than a
 * secondary source. The slate marked this BLOCKING as the highest-value
 * unverified claim in the dossier; it is now checked, and the check changed
 * the reel.
 *
 * What is confirmed, from health.gov.au:
 *  · "Thriving Kids is for: children aged 8 and under with developmental delay
 *    and/or autism with low to moderate support needs" — About Thriving Kids,
 *    last updated 13 August 2026. Quoted verbatim below.
 *  · $2bn Commonwealth, $4bn all governments, five years from mid-2026.
 *  · Supports start October 2026, fully rolled out by January 2028.
 *  · The word ADHD does not appear on the landing page, the About page or the
 *    Supports we're planning page.
 *
 * WHAT THE CHECK ADDED, AND WHY THE REEL IS NOT AN ACCUSATION. Two things on
 * those same pages cut against reading the absence as exclusion, and leaving
 * them out would make this reel dishonest:
 *  · "Children will not need a diagnosis to get support through Thriving
 *    Kids."
 *  · The delivery detail repeatedly says *neurodevelopmental* — a GP tool for
 *    children "with suspected or confirmed neurodevelopmental delay", and
 *    helping primary care "identify and respond to neurodevelopmental
 *    differences, including autism".
 *
 * So: the word is genuinely absent, and absence is not exclusion. The reel
 * shows the search returning nothing and then says both of those things out
 * loud. We are asking the question, not asserting the answer — which is what
 * the slate wanted and what the evidence actually supports.
 */

const DOC = { x: 110, y: 1180, w: 860, h: 400 };
const TYPE_AT = 40;
const SWEEP_ONE = 110;
const SWEEP_TWO = 200;
/**
 * The result lands after the second sweep finishes, not before it starts. The
 * first cut resolved "0 matches" at frame 170 and then went on scanning, which
 * read as announcing the answer and searching afterwards.
 */
const RESULT_AT = 302;

/** Verbatim from the department's eligibility line. */
const LINE_ONE = "children aged 8 and under with";
const LINE_TWO = "developmental delay and/or autism";
const LINE_THREE = "with low to moderate support needs";

const Sweep: React.FC<{ at: number; over: number }> = ({ at, over }) => {
  const frame = useReelFrame();
  const p = (frame - at) / over;
  if (p <= 0 || p >= 1) return null;
  return (
    <rect
      x={DOC.x}
      y={DOC.y + p * DOC.h}
      width={DOC.w}
      height={6}
      fill={T.band}
      opacity={0.85}
    />
  );
};

const TheSearch: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);
  const typed = "ADHD".slice(0, Math.max(0, Math.min(4, Math.floor((frame - TYPE_AT) / 7))));
  const result = smooth((frame - RESULT_AT) / 20);

  return (
    <AbsoluteFill name="The search" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          {/* The search field, above the document it is about to fail on. */}
          <rect x={110} y={1040} width={620} height={92} rx={46} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={158} y={1100} fontFamily={slab} fontWeight={700} fontSize={44} fill={T.ink}>
            {typed}
          </text>

          <rect x={DOC.x} y={DOC.y} width={DOC.w} height={DOC.h} rx={8} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={158} y={1266} fontFamily={grotesk} fontWeight={600} fontSize={22} letterSpacing={4} fill={T.muted}>
            ELIGIBILITY
          </text>
          {[LINE_ONE, LINE_TWO, LINE_THREE].map((ln, i) => (
            <text
              key={ln}
              x={158}
              y={1348 + i * 62}
              fontFamily={slab}
              fontWeight={700}
              fontSize={42}
              fill={T.ink}
            >
              {ln}
            </text>
          ))}
        </g>

        {/* Once, then again, slower, as if double-checking. */}
        <Sweep at={SWEEP_ONE} over={54} />
        <Sweep at={SWEEP_TWO} over={96} />

        <text
          x={760}
          y={1100}
          fontFamily={grotesk}
          fontWeight={700}
          fontSize={40}
          fill={T.ember}
          opacity={result}
        >
          0 matches
        </text>
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={80}>
          There is a $2 billion program replacing part of the NDIS for kids.
        </Beat>
        <Sub at={86} color={T.bronze}>
          Read the eligibility. Then read it again, looking for one word.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

/**
 * The correction, and it is not optional. Absence of the word is not exclusion,
 * and the department's own pages say so twice.
 */
const NotTheSameThing: React.FC = () => (
  <AbsoluteFill name="Not the same thing" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={76}>
        Not named is not the same as not eligible.
      </Beat>
      <Sub at={50} color={T.band} size={50}>
        The same pages say no diagnosis is required, and elsewhere describe
        children with &ldquo;suspected or confirmed neurodevelopmental delay&rdquo;.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z11NotNamed: React.FC = () => (
  <AbsoluteFill name="Z11 Not named" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={290} name="The search">
        <TheSearch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={156} name="Not the same thing">
        <NotTheSameThing />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z11"
          line="So will a child with ADHD get in?"
          signature="We are asking, not asserting. If you know, tell us — supports start October 2026."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
