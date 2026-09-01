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
 * Z12 — the years nobody talks about. The most careful reel on the slate.
 *
 * ⚕ NOT IN THE PUBLISH MANIFEST, AND MUST NOT BE ADDED TO IT until a clinician
 * has read it. The slate gates this at build time and it has been built anyway,
 * for one reason: the entire safety mechanism of this reel is that the years
 * and the word "modifiable" are never on screen without each other, and a
 * script cannot demonstrate that. A rendered reel can. Keeping it out of
 * `scripts/publish.mjs` means it cannot reach the deliverable folder without
 * someone adding a line on purpose. Script and review questions are in
 * `docs/clinician-review-pack.md`.
 *
 * ONE `up` VALUE DRIVES BOTH PANELS. Not two that happen to match — one, used
 * twice. The brief requires that neither panel is ever on screen without the
 * other for a single frame, and the only way to guarantee that is to make
 * desynchronising them impossible rather than merely unlikely. Do not split
 * this into two opacities, however tempting it is to stagger them.
 *
 * THE INTERVAL WIDENS. It starts as a point estimate and resolves outward into
 * the full published range, and it does that because the confidence intervals
 * are genuinely wide. Every instinct in data presentation is to narrow toward a
 * single confident number. Doing the opposite is the turn, and it is the honest
 * shape of this evidence.
 *
 * DO NOT SAY, and this is absolute: "ADHD takes nine years off your life." Not
 * in the reel, not in the caption, not in a reply. The phrase on screen is
 * always "apparent reduction in life expectancy", it is always a range and
 * never a number, and it never appears without "modifiable" beside it.
 *
 * SOURCES. O'Nions et al., British Journal of Psychiatry, 2025 — matched
 * cohort, 30,029 UK adults with diagnosed ADHD against 300,390 matched
 * controls. Li et al., JAMA, 2024 — 148,578 people, target trial emulation.
 *
 * THE CAPTION MUST CARRY, as conditions of the reel existing: that the sample
 * is *diagnosed* adults in UK primary care and so skews toward more severe and
 * comorbid presentations; that the intervals are wide, which is why we give a
 * range; that the journal published at least five commentaries in response,
 * including an Australian one; that this is information, not a prognosis; and
 * Lifeline 13 11 14. Moderate the comments actively and pin the support line
 * before it goes live.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/** Years across the panel. */
const AX0 = 210;
/**
 * 760, not 930. The range label sits just past the band's right end, so a full
 * 12-year axis pushed "6.5–11 yrs" off the panel and almost off the frame.
 */
const AX1 = 760;
const SPAN = 12;
const x = (v: number) => AX0 + (v / SPAN) * (AX1 - AX0);

const BANDS = [
  { label: "MEN", y: 1176, lo: 4.5, hi: 9 },
  { label: "WOMEN", y: 1256, lo: 6.5, hi: 11 },
];

const WIDEN_AT = 120;
const WIDEN_OVER = 180;

const TheDiptych: React.FC = () => {
  const frame = useReelFrame();
  /**
   * One value, used by both panels. See the note above — this is the thing that
   * makes it impossible for either half to appear without the other.
   */
  const up = smooth((frame - 20) / 20);
  const w = interpolate(frame, [WIDEN_AT, WIDEN_AT + WIDEN_OVER], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <AbsoluteFill name="The diptych" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Panel one — the years. */}
        <g opacity={up}>
          <rect x={110} y={1040} width={860} height={300} rx={14} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={150} y={1096} fontFamily={grotesk} fontWeight={600} fontSize={20} letterSpacing={4} fill={T.muted}>
            APPARENT REDUCTION IN LIFE EXPECTANCY
          </text>

          {BANDS.map((b) => {
            const mid = (b.lo + b.hi) / 2;
            const lo = mid + (b.lo - mid) * w;
            const hi = mid + (b.hi - mid) * w;
            return (
              <g key={b.label}>
                <text x={150} y={b.y + 8} fontFamily={grotesk} fontWeight={700} fontSize={22} letterSpacing={2} fill={T.slate}>
                  {b.label}
                </text>
                <rect x={x(lo)} y={b.y - 15} width={Math.max(6, x(hi) - x(lo))} height={30} rx={15} fill={T.ember} />
                <text
                  x={x(hi) + 18}
                  y={b.y + 9}
                  fontFamily={slab}
                  fontWeight={700}
                  fontSize={30}
                  fill={T.ink}
                  opacity={w}
                >
                  {b.lo}–{b.hi} yrs
                </text>
              </g>
            );
          })}

          <rect x={AX0} y={1300} width={AX1 - AX0} height={2} fill={T.line} />
          <text x={150} y={1322} fontFamily={grotesk} fontWeight={500} fontSize={19} fill={T.grey}>
            30,029 UK adults with diagnosed ADHD, against 300,390 matched controls.
          </text>
        </g>

        {/* Panel two — and it is up at the same instant, on the same value. */}
        <g opacity={up}>
          <rect x={110} y={1380} width={860} height={420} rx={14} fill={T.ink} />
          <text x={150} y={1470} fontFamily={slab} fontWeight={700} fontSize={72} fill={T.band}>
            MODIFIABLE
          </text>
          {[
            "The authors attribute it to modifiable risk factors",
            "and unmet support and treatment needs — not to",
            "ADHD being inherently lethal.",
          ].map((ln, i) => (
            <text key={ln} x={150} y={1530 + i * 38} fontFamily={grotesk} fontWeight={500} fontSize={29} fill={T.paper}>
              {ln}
            </text>
          ))}
          <rect x={150} y={1662} width={780} height={2} fill={T.slate} />
          <text x={150} y={1722} fontFamily={slab} fontWeight={700} fontSize={44} fill={T.band}>
            21% lower all-cause mortality
          </text>
          <text x={150} y={1764} fontFamily={grotesk} fontWeight={500} fontSize={27} fill={T.axis}>
            associated with starting medication. 148,578 people.
          </text>
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={76}>
          There&rsquo;s a number attached to untreated ADHD, and it isn&rsquo;t
          comfortable.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const TheArgument: React.FC = () => (
  <AbsoluteFill name="The argument" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={84}>
        That is the argument for treatment.
      </Beat>
      <Sub at={52} color={T.band} size={54}>
        And it is the actual answer to &ldquo;superpower&rdquo;.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z12TheYears: React.FC = () => (
  <AbsoluteFill name="Z12 The years nobody talks about" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={400} name="The diptych">
        <TheDiptych />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="The argument">
        <TheArgument />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z12"
          line="The causes are modifiable. That is the part that matters."
          signature="This is information, not a prognosis. If you are struggling right now, Lifeline is 13 11 14."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
