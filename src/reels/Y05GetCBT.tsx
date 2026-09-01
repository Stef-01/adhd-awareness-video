import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, interpolate } from "remotion";
import { grotesk, hand } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Y05 — how to actually get CBT in Australia.
 *
 * One unbroken shot of a Mental Health Treatment Plan being filled in, top of
 * the page to the signature. The page scrolls up; the pen stays at roughly the
 * same height on screen the whole way down. No cuts, no other motion, and the
 * shot ends the moment the pen lifts.
 *
 * THE PAN IS LINEAR AND TIED TO THE WRITING, NOT EASED. Easing it would make
 * the page hurry and then dawdle, and the point of this shot is relentlessness:
 * a form actually getting finished, at the pace forms get finished. Because the
 * fields are evenly spaced and the pan is linear, the pen drifts a little
 * against the rows instead of sitting on a rail, which is what stops it looking
 * mechanical.
 *
 * THERE IS A PEN HERE AND NOT IN Y02 because the brief ends this reel on the
 * pen lifting. Without the object there is no lift and no ending — the shot
 * would just stop. It is a barrel and a nib, no hand, consistent with the rest
 * of the build.
 *
 * ⚕ Clinical sign-off before publishing.
 *
 * DO NOT SAY, from the slate: that CBT replaces medication. It has mostly been
 * tested in people who are already medicated, as an adjunct, and the end card
 * says so.
 *
 * THE PAGE IS CLIPPED TO THE ARTEFACT ZONE. It has to be: the pan carries the
 * top of the form 640px upward, and unclipped it slides straight through the
 * headline. The clip turns that into a window the page scrolls behind, which is
 * what a single-shot pan down a page actually looks like.
 *
 * FOR THE CAPTION: CBT for adult ADHD reliably improves symptoms and
 * functioning while repeatedly failing to move quality of life. Both
 * meta-analyses found that. Worth sitting with rather than hiding.
 */

const PAGE = { x: 120, y: 1060, w: 840 };
const ROW = 128;
const FIRST = 1210;

/**
 * The route, in the order a plan gets filled in. The last two lines are the
 * reel: ask for the referral, and name the protocol.
 */
const FIELDS = [
  { label: "APPOINTMENT", value: "standard GP consult" },
  { label: "PRESENTING CONCERN", value: "focus, initiation, avoidance" },
  { label: "PROVISIONAL", value: "adult ADHD" },
  { label: "PLAN TYPE", value: "Mental Health Treatment Plan" },
  { label: "REFERRAL TO", value: "psychologist — adult ADHD" },
  { label: "PROTOCOL REQUESTED", value: "Safren CBT / Solanto MCT" },
];

const WRITE_AT = 60;
const WRITE_OVER = 58;
const WRITE_GAP = 62;
const SIGN_AT = WRITE_AT + FIELDS.length * WRITE_GAP;
const SIGN_OVER = 70;
const LIFT_AT = SIGN_AT + SIGN_OVER;

/**
 * The paper runs 560 past the signature so its bottom edge never enters the
 * window. At +150 the page ran out mid-shot and you could see the stone under
 * it, which reads as the form ending rather than the shot ending.
 */
const SIGN_Y = FIRST + FIELDS.length * ROW + 66;
const PAN_MAX = SIGN_Y - 1400;

/** A signature, as a single unbroken scrawl. */
const SCRAWL =
  "M 176 40 C 208 -34 236 -30 240 22 C 244 74 214 84 226 40 C 238 -4 274 -26 300 24 C 318 60 300 82 296 52 C 292 22 330 -12 366 28 C 392 56 380 86 368 60 C 356 34 396 -6 432 30 L 470 62";
const SCRAWL_LEN = 900;

const ThePlan: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 10) / 22);
  const g = interpolate(frame, [WRITE_AT, LIFT_AT], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pan = g * PAN_MAX;

  // Where the nib is right now: the front edge of whatever is being written.
  // Sticky: the nib holds wherever it last was. Resetting to a default between
  // fields threw the pen back to the top of the page for the gaps.
  let nib = { x: PAGE.x + 60, y: FIRST + 62 };
  FIELDS.forEach((f, i) => {
    const p = Math.min(1, Math.max(0, (frame - WRITE_AT - i * WRITE_GAP) / WRITE_OVER));
    if (p > 0) nib = { x: PAGE.x + 60 + 640 * p, y: FIRST + i * ROW + 62 };
  });
  const sign = Math.min(1, Math.max(0, (frame - SIGN_AT) / SIGN_OVER));
  if (sign > 0 && sign < 1) nib = { x: PAGE.x + 100 + 400 * sign, y: SIGN_Y - 10 };
  const lift = smooth((frame - LIFT_AT) / 22);

  return (
    <AbsoluteFill name="The plan" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          {FIELDS.map((f, i) => {
            const p = Math.min(1, Math.max(0, (frame - WRITE_AT - i * WRITE_GAP) / WRITE_OVER));
            return (
              <clipPath key={f.label} id={`y05-f${i}`}>
                <rect x={PAGE.x} y={FIRST + i * ROW} width={60 + 680 * p} height={ROW} />
              </clipPath>
            );
          })}
        </defs>

        <clipPath id="y05-window">
          <rect x={0} y={1020} width={1080} height={900} />
        </clipPath>

        <g clipPath="url(#y05-window)">
        <g opacity={up} transform={`translate(0 ${-pan})`}>
          <rect x={PAGE.x} y={PAGE.y} width={PAGE.w} height={SIGN_Y - PAGE.y + 560} fill={T.paper} />
          <rect x={PAGE.x} y={PAGE.y} width={PAGE.w} height={8} fill={T.bronze} />
          <text
            x={PAGE.x + 60}
            y={PAGE.y + 92}
            fontFamily={grotesk}
            fontWeight={700}
            fontSize={40}
            fill={T.ink}
          >
            Mental Health Treatment Plan
          </text>

          {FIELDS.map((f, i) => (
            <g key={f.label}>
              <text
                x={PAGE.x + 60}
                y={FIRST + i * ROW}
                fontFamily={grotesk}
                fontWeight={600}
                fontSize={20}
                letterSpacing={4}
                fill={T.muted}
              >
                {f.label}
              </text>
              <rect x={PAGE.x + 60} y={FIRST + i * ROW + 78} width={720} height={3} fill={T.line} />
              <text
                x={PAGE.x + 60}
                y={FIRST + i * ROW + 62}
                clipPath={`url(#y05-f${i})`}
                fontFamily={hand}
                fontWeight={700}
                fontSize={46}
                fill={T.deep}
              >
                {f.value}
              </text>
            </g>
          ))}

          <rect x={PAGE.x + 60} y={SIGN_Y + 40} width={560} height={3} fill={T.line} />
          <text
            x={PAGE.x + 60}
            y={SIGN_Y + 82}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={20}
            letterSpacing={4}
            fill={T.muted}
          >
            SIGNED
          </text>
          <g transform={`translate(${PAGE.x + 60} ${SIGN_Y})`}>
            <path
              d={SCRAWL}
              fill="none"
              stroke={T.deep}
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray={SCRAWL_LEN}
              strokeDashoffset={SCRAWL_LEN * (1 - sign)}
            />
          </g>
        </g>

        {/* Barrel and nib. It leaves the page and the reel is over. */}
        <g
          opacity={up * (1 - lift * 0.85)}
          transform={`translate(${nib.x} ${nib.y - pan - lift * 130}) rotate(-36)`}
        >
          <rect x={-10} y={-186} width={20} height={172} rx={10} fill={T.ink} />
          <path d="M -10 -16 L 10 -16 L 0 12 Z" fill={T.ink} />
        </g>
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={80}>
          There is a talking therapy for adult ADHD, and Medicare will part-pay.
        </Beat>
        <Sub at={300} color={T.bronze}>
          Book a standard GP appointment. Ask for a Mental Health Treatment Plan.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

export const Y05GetCBT: React.FC = () => (
  <AbsoluteFill name="Y05 How to actually get CBT in Australia" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={380} name="The plan">
        <ThePlan />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Y05"
          line="Ask for a psychologist who works with adult ADHD."
          signature="Then say the words: Safren, or Solanto's Metacognitive Therapy. CBT is tested alongside medication, not instead of it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
