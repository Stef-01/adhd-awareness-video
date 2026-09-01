import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X13 — lost cause.
 *
 * Four words in a teacher's hand, one under the other, accumulating like a
 * verdict. Then they **do not disappear.** A fifth line is written underneath
 * in a completely different hand — his title — and all five stay on the page.
 *
 * Nothing is erased. That is the honest version of this story and it is the
 * whole reason the animation is an accumulation rather than a replacement: the
 * labels did not stop being true of how he was described, they just stopped
 * being the only thing on the page.
 */

const PAGE = { x: 140, y: 1030, w: 800, h: 790 };
const LABELS = ["lazy", "unmotivated", "disruptive", "lost cause"];
const FIFTH_AT = 226;

/** Written on, not faded in — the clip sweeps along the reading direction. */
const Written: React.FC<{
  id: string;
  x: number;
  y: number;
  text: string;
  at: number;
  size: number;
  fill: string;
  family: string;
  italic?: boolean;
  span?: number;
}> = ({ id, x, y, text, at, size, fill, family, italic, span = 620 }) => {
  const frame = useReelFrame();
  const swept = smooth((frame - at) / 30) * span;
  return (
    <g>
      <clipPath id={id}>
        <rect x={x - 10} y={y - size} width={swept} height={size * 1.8} />
      </clipPath>
      <text
        clipPath={`url(#${id})`}
        x={x}
        y={y}
        fontFamily={family}
        fontStyle={italic ? "italic" : "normal"}
        fontWeight={italic ? 500 : 700}
        fontSize={size}
        fill={fill}
      >
        {text}
      </text>
    </g>
  );
};

const TheReport: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The report" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={PAGE.x}
            y={PAGE.y}
            width={PAGE.w}
            height={PAGE.h}
            rx={4}
            fill={T.sPaper}
            stroke={T.sLine}
            strokeWidth={3}
          />
          <text
            x={180}
            y={1096}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={22}
            letterSpacing={6}
            fill={T.sMuted}
          >
            GRADE 2 · REPORT
          </text>
          <rect x={180} y={1120} width={720} height={2} fill={T.sLine} />
        </g>

        {/* One every two seconds, in the same hand, accumulating. */}
        {LABELS.map((label, i) => (
          <Written
            key={label}
            id={`x13-l${i}`}
            x={200}
            y={1230 + i * 96}
            text={label}
            at={54 + i * 40}
            size={58}
            fill={T.deep}
            family={grotesk}
            italic
          />
        ))}

        {/* A completely different hand. Nothing above it is erased. */}
        <g opacity={up}>
          <rect
            x={200}
            y={1640}
            width={640}
            height={3}
            rx={1.5}
            fill={T.ember}
            opacity={smooth((frame - FIFTH_AT + 10) / 20)}
          />
        </g>
        <Written
          id="x13-fifth"
          x={200}
          y={1716}
          text="Professor, Harvard Medical School"
          at={FIFTH_AT}
          size={44}
          fill={T.ember}
          family={slab}
          span={700}
        />
      </svg>
    </AbsoluteFill>
  );
};

export const X13LostCause: React.FC = () => (
  <PersonReel
    code="X13"
    ground={T.stone}
    artefact={<TheReport />}
    hook="Four words collected before he was eight. Lazy. Unmotivated. Disruptive. Lost cause."
    hookColor={T.ink}
    cost="&ldquo;By second grade, I had collected a series of labels.&rdquo;"
    costColor={T.bronze}
    name="Jeff Karp"
    credential="Professor at Harvard Medical School and MIT."
    moment="At eight, he decided something unusual — that he was the coder of his own brain. He was"
    age="8"
    quote="For years, I viewed my ADHD as a deficit. Now, I recognize it as a source of strength."
    source="Jeff Karp — STAT News, 12 November 2024"
    closing="Nothing on that report was ever crossed out."
    signature="A fifth line just got written underneath it."
  />
);
