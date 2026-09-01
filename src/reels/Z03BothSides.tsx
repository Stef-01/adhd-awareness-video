import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Adult } from "../adhd/graphics/Adult";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * Z03 — both sides are right, about different people.
 *
 * One continuous pull-back, ten seconds, no cuts. Nobody moves; the camera just
 * reveals more.
 *
 * WHY THE CAMERA STARTS ON ONE CROWD AND NOT TWO. The brief opens on "two
 * crowds facing each other across the frame" and then names the turn as "the
 * moment both crowds fit in frame" — which only means anything if they do not
 * fit at the start. So the shot opens tight on the over-diagnosis camp, at the
 * steep end of the curve, with the line climbing off the bottom of frame. The
 * under-diagnosis camp is off-screen the whole time, standing exactly where it
 * ends up, and slides into view at about 70% of the pull-back because the
 * camera widened — not because anyone walked.
 *
 * A uniform scale preserves angles, so the line's slope at the tight framing is
 * the same slope it has at the wide one. What changes is how much of it you can
 * see. That is the entire argument of the reel expressed as camera work.
 *
 * DO NOT SAY, from the slate: that psychiatrists are gatekeepers protecting
 * turf. It is inaccurate and it will get us fact-checked. Neither camp is drawn
 * as the villain — same figure, same size, two accents of equal weight in the
 * palette, and the curve is drawn in ink so it outranks both of them.
 */

/**
 * The camera gets its own curve. The house ease is a hard ease-out — nearly
 * half the pull-back landed in the first second and the remaining nine seconds
 * were a crawl, which is not a continuous move, it is a zoom followed by a
 * hold. This one is close to linear through the middle with a settle at each
 * end, so the ten seconds are actually spent travelling.
 */
const CAM = Easing.bezier(0.5, 0, 0.3, 1);

/** The chart, in world coordinates. 2004–05 at i=0, 2023–24 at i=19. */
const X0 = 140;
const X1 = 950;
const BASE = 1790;
const PER = 640 / 24;
const N = 20;

const FIG = 1.15;

const px = (i: number) => X0 + (i * (X1 - X0)) / (N - 1);
const py = (v: number) => BASE - v * PER;

/**
 * AIHW, medications dispensed per 1,000 people. 2 to 8 across fourteen years,
 * then 8 to 22 across five. The exponent only shapes the interior of the first
 * stretch; both endpoints and the join at i=14 are the published figures.
 */
const value = (i: number) =>
  i <= 14 ? 2 + 6 * Math.pow(i / 14, 1.35) : 8 + (14 * (i - 14)) / 5;

const groundAt = (x: number) => {
  const i = ((x - X0) * (N - 1)) / (X1 - X0);
  return py(value(Math.max(0, Math.min(N - 1, i))));
};

/**
 * Where a figure's boots go. Standing on the value directly under the figure's
 * centre skewers it on a steep slope — half the boot span sits above the line
 * and half below, and the line shows through between the legs. Taking the
 * downhill boot's ground instead puts the whole figure on top of the line, with
 * only the uphill boot buried in it, which is how standing on a hill looks.
 */
const BOOT = 20 * FIG;
const standAt = (x: number) => Math.max(groundAt(x - BOOT), groundAt(x + BOOT));

const CURVE = Array.from({ length: N }, (_, i) => `${px(i)},${py(value(i))}`).join(" ");

/** Where each camp stands. They never move. */
const LEFT_AT = px(1.7);
const RIGHT_AT = px(17.3);
/** Wide enough that the raised arms clear the neighbour. At 48 only the outermost
 *  figure in each crowd was visibly gesturing; the rest were arms behind a wall. */
const PITCH = 58;
const HEADS = [-1.5, -0.5, 0.5, 1.5];

/**
 * The camera. `translate(TO) scale(k) translate(-focal)` puts the focal point
 * at TO on screen, so the whole thing collapses to the identity transform the
 * instant k reaches 1 and the focal point reaches TO — which is why the shot
 * can land exactly on the composed frame with no correction at the end.
 */
const TO = { x: 540, y: 1450 };
/**
 * K0 is set by the crowd, not by taste: at 2.5 the camp stood 1,158px tall on
 * screen and the lower figures fell out of the bottom of the frame. 2.1 puts
 * the whole camp — lowest boot to highest head — inside the ~1,050px of frame
 * left under the headline, and FROM.y centres it in that band.
 */
const K0 = 2.1;
const FROM = { x: RIGHT_AT, y: 1293 };
const PULL_FROM = 40;
const PULL_TO = 460;
const LABELS_AT = 380;

const Crowd: React.FC<{ at: number; color: string; lean: number; toward: 1 | -1 }> = ({
  at,
  color,
  lean,
  toward,
}) => {
  const frame = useReelFrame();
  return (
    <g>
      {HEADS.map((o, i) => {
        const x = at + o * PITCH;
        // Arms never settle. Nobody in either crowd is finished talking.
        const jab = 118 + Math.sin(frame * 0.11 + i * 1.7) * 26;
        return (
          <g
            key={o}
            transform={`translate(${x} ${standAt(x) - 72 * FIG}) scale(${FIG})`}
          >
            <Adult
              color={color}
              lean={lean}
              armL={toward < 0 ? jab : 16}
              armR={toward < 0 ? -16 : -jab}
              legL={7}
              legR={-7}
              headTilt={toward * -4}
            />
          </g>
        );
      })}
    </g>
  );
};

const TheArgument: React.FC = () => {
  const frame = useReelFrame();
  const e = interpolate(frame, [PULL_FROM, PULL_TO], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CAM,
  });
  const k = K0 + (1 - K0) * e;
  const fx = FROM.x + (TO.x - FROM.x) * e;
  const fy = FROM.y + (TO.y - FROM.y) * e;
  const labels = smooth((frame - LABELS_AT) / 46);

  return (
    <AbsoluteFill name="The argument" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(${TO.x} ${TO.y}) scale(${k}) translate(${-fx} ${-fy})`}>
          <rect x={X0} y={BASE} width={X1 - X0} height={4} rx={2} fill={T.axis} />

          {/* Two rules, so the empty upper plot reads as chart rather than as
              dead space with a stray caption in it. */}
          <g opacity={labels}>
            {[10, 20].map((v) => (
              <rect key={v} x={X0} y={py(v)} width={X1 - X0} height={2} fill={T.line} />
            ))}
          </g>

          <polyline points={CURVE} fill="none" stroke={T.ink} strokeWidth={8} strokeLinejoin="round" />

          {/* Two accents of equal weight. Neither camp is the hot one. */}
          <Crowd at={LEFT_AT} color={T.blue} lean={7} toward={1} />
          <Crowd at={RIGHT_AT} color={T.ember} lean={-7} toward={-1} />

          <g opacity={labels}>
            <text
              x={LEFT_AT}
              y={BASE + 62}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={30}
              fill={T.slate}
            >
              2004&ndash;05
            </text>
            <text
              x={RIGHT_AT}
              y={BASE + 62}
              textAnchor="middle"
              fontFamily={grotesk}
              fontWeight={700}
              fontSize={30}
              fill={T.slate}
            >
              2023&ndash;24
            </text>
            {[10, 20].map((v) => (
              <text
                key={v}
                x={X0}
                y={py(v) - 14}
                fontFamily={grotesk}
                fontWeight={500}
                fontSize={26}
                fill={T.muted}
              >
                {v}
              </text>
            ))}
            <text
              x={X0}
              y={py(23.6)}
              fontFamily={grotesk}
              fontWeight={500}
              fontSize={26}
              fill={T.muted}
            >
              dispensings per 1,000 people
            </text>
          </g>
        </g>
      </svg>

      <Copy>
        <Beat color={T.ink} size={88}>
          Over-diagnosed or under-diagnosed? Yes.
        </Beat>
        <Sub at={300} color={T.deep}>
          2 per 1,000 to 8 across fourteen years. Then 8 to 22 across five.
        </Sub>
      </Copy>
    </AbsoluteFill>
  );
};

const SameCurve: React.FC = () => (
  <AbsoluteFill name="Same curve" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Under-18s are approaching prevalence. Adults are still below it.
      </Beat>
      <Sub at={52} color={T.band} size={54}>
        One committee. One report. September 2023.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const Z03BothSides: React.FC = () => (
  <AbsoluteFill name="Z03 Both sides are right" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={360} name="The argument">
        <TheArgument />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="Same curve">
        <SameCurve />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="Z03"
          line="Both sides are right, about different people."
          signature="814,500 Australians are estimated to have it. About 592,000 were dispensed medicine for it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
