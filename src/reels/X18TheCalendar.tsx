import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X18 — she rebuilt the calendar in public.
 *
 * A mayor's week, wall to wall, back to back, no gaps. Then every block
 * contracts to thirty minutes, one at a time, and white space opens between
 * them — and into three of those gaps a single word drops: rest.
 *
 * Nothing is deleted. Things just get shorter. That distinction is the whole
 * reason this is the most actionable reel in the series: she did not cancel
 * her job, she changed the shape of it, in public, and told everyone why.
 *
 * ⚠️ ALCOHOL USE DISORDER. Her framing is co-occurrence, not excuse — "for
 * many people who have ADHD, alcohol use disorder is also part of that" — and
 * the caption must keep it exactly that way and carry the support line
 * (National Alcohol and Other Drug Hotline 1800 250 015).
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const DAYS = 5;
const COL_W = 150;
const COL_GAP = 12;
const X0 = 140;
const Y0 = 1080;
const PER_DAY = 4;
const TALL = 175;
const SHORT = 90;
const GAP = 28;
/** Which gaps get the word. Deterministic. */
const RESTS: [number, number][] = [
  [0, 2],
  [2, 1],
  [4, 3],
];

const TheWeek: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 26);

  return (
    <AbsoluteFill name="The week" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {Array.from({ length: DAYS }, (_, d) => {
          const x = X0 + d * (COL_W + COL_GAP);
          return (
            <g key={d} opacity={up}>
              <text
                x={x + COL_W / 2}
                y={Y0 - 24}
                textAnchor="middle"
                fontFamily={grotesk}
                fontWeight={700}
                fontSize={26}
                fill={T.muted}
              >
                {["MON", "TUE", "WED", "THU", "FRI"][d]}
              </text>

              {Array.from({ length: PER_DAY }, (_, b) => {
                // One block at a time, left to right, top to bottom.
                const at = 60 + (d * PER_DAY + b) * 9;
                const t = smooth((frame - at) / 26);
                const h = interpolate(t, [0, 1], [TALL, SHORT], { easing: EASE });
                const pitch = interpolate(t, [0, 1], [TALL, SHORT + GAP], { easing: EASE });
                const y = Y0 + b * pitch;

                return (
                  <rect
                    key={b}
                    x={x}
                    y={y}
                    width={COL_W}
                    height={h}
                    rx={8}
                    fill={T.bronze}
                    opacity={0.85}
                  />
                );
              })}

              {/* Into three of the gaps that just opened. */}
              {RESTS.filter(([dd]) => dd === d).map(([, b]) => {
                const at = 60 + (d * PER_DAY + b) * 9;
                const t = smooth((frame - at) / 26);
                const pitch = interpolate(t, [0, 1], [TALL, SHORT + GAP], { easing: EASE });
                return (
                  <text
                    key={b}
                    x={x + COL_W / 2}
                    y={Y0 + b * pitch + SHORT + 22}
                    textAnchor="middle"
                    fontFamily={grotesk}
                    fontStyle="italic"
                    fontWeight={600}
                    fontSize={26}
                    fill={T.ember}
                    opacity={smooth((frame - at - 40) / 22)}
                  >
                    rest
                  </text>
                );
              })}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const X18TheCalendar: React.FC = () => (
  <PersonReel
    code="X18"
    ground={T.stone}
    artefact={<TheWeek />}
    hook="A mayor publicly admits a drinking problem. The following April, in therapy, she finds out why the year had been so hard."
    hookColor={T.ink}
    cost="&ldquo;For many people who have ADHD, alcohol use disorder is also part of that.&rdquo;"
    costColor={T.bronze}
    name="Tory Whanau"
    credential="Mayor of Wellington."
    moment="Diagnosed with ADHD and significant autistic traits, at around"
    age="40"
    quote="I've basically gone 40 years without this diagnosis."
    source="Tory Whanau — NZ Herald, 6 June 2024"
    closing="She capped every meeting at thirty minutes and told everyone why."
    signature="Nothing was cancelled. Things just got shorter."
  />
);
