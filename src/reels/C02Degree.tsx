import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { Mug } from "./shared/Spice";
import { useReelFrame } from "./shared/tempo";

/**
 * C02 — "You got a degree, so you can't have ADHD."
 *
 * The brief's rule for this one: the certificate is never altered. Everything
 * that happens, happens in the mount around it. So the artefact is built once
 * and held, and the only motion in the reel is handwriting arriving in the
 * margins until there is more margin than parchment.
 *
 * Device: counter. The turn is the moment the handwriting outweighs the print.
 */

// The frame is 150..930, the mount 176..904, the certificate 280..800 — four
// even 104px margins, which are the whole point of the shot.
//
// Those numbers are written out as literal attributes on the rects below
// rather than spread from a constant: scripts/layout-audit.mjs reads x and
// width straight off the JSX, so a spread makes the certificate invisible to
// it and the title ends up measured against whichever decorative rule happens
// to sit under it.

/**
 * A margin note, written on rather than faded in.
 *
 * The clip rect is declared inside the rotated group, so it lives in the same
 * local space as the text — which is what lets the vertical notes in the left
 * and right margins sweep along their own reading direction instead of along
 * the canvas.
 */
const Note: React.FC<{
  id: string;
  x: number;
  y: number;
  text: string;
  at: number;
  size?: number;
  rotate?: number;
  span?: number;
  over?: number;
}> = ({ id, x, y, text, at, size = 34, rotate = 0, span = 640, over = 34 }) => {
  const frame = useReelFrame();
  const swept = smooth((frame - at) / over) * span;

  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <clipPath id={id}>
        <rect x={x - 10} y={y - size} width={swept} height={size * 1.8} />
      </clipPath>
      <text
        clipPath={`url(#${id})`}
        x={x}
        y={y}
        fontFamily={grotesk}
        fontStyle="italic"
        fontWeight={500}
        fontSize={size}
        fill={T.bronze}
      >
        {text}
      </text>
    </g>
  );
};

/** The certificate itself. Built once, never touched again. */
const Certificate: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 8) / 30);

  return (
    <g opacity={up} transform={`translate(0 ${(1 - up) * 26})`}>
      <rect x={150} y={1076} width={780} height={650} rx={8} fill={T.ink} />
      <rect x={176} y={1102} width={728} height={598} fill={T.paper} />
      <rect
        x={280}
        y={1206}
        width={520}
        height={390}
        fill={T.soft}
        stroke={T.line}
        strokeWidth={2}
      />

      <text
        x={540}
        y={1272}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={600}
        fontSize={24}
        letterSpacing={7}
        fill={T.muted}
      >
        THE UNIVERSITY
      </text>
      <text
        x={540}
        y={1352}
        textAnchor="middle"
        fontFamily={slab}
        fontWeight={700}
        fontSize={46}
        fill={T.ink}
      >
        Bachelor of Arts
      </text>
      <text
        x={540}
        y={1400}
        textAnchor="middle"
        fontFamily={grotesk}
        fontWeight={500}
        fontSize={26}
        fill={T.muted}
      >
        with Honours
      </text>

      <rect x={390} y={1436} width={300} height={4} rx={2} fill={T.line} />
      <rect x={430} y={1458} width={220} height={4} rx={2} fill={T.line} />

      {/* Seal and signature — the whole apparatus of achievement. */}
      <circle cx={366} cy={1524} r={30} fill={T.mid} />
      <path d="M 352 1548 L 352 1580 L 366 1568 L 380 1580 L 380 1548 Z" fill={T.mid} />
      <path
        d="M 590 1534 c 22 -20 36 12 56 -4 c 18 -14 30 10 48 -6"
        stroke={T.slate}
        strokeWidth={4}
        strokeLinecap="round"
        fill="none"
      />
      <rect x={578} y={1556} width={148} height={3} rx={1.5} fill={T.line} />
    </g>
  );
};

/**
 * Scene one. Hook, certificate, and the margins filling up.
 *
 * Four written notes, then five quick ones — the quick pass is what tips the
 * balance from "a few annotations" to "more margin than parchment", which is
 * the turn.
 */
const TheMargins: React.FC = () => (
  <AbsoluteFill name="The margins" style={{ backgroundColor: T.tint }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <Certificate />

      {/* The four the brief names. Written, in order, one clause at a time.
          Every note is placed to stay inside its own 104px margin: the two
          rotated ones run along the margin, and none of the horizontal ones
          reaches the mount edge at x=904. */}
      <Note id="c02-n1" x={190} y={1162} text="three all-nighters" at={62} />
      <Note id="c02-n2" x={862} y={1130} text="one panic attack" at={104} size={30} rotate={90} span={480} />
      <Note
        id="c02-n3"
        x={190}
        y={1652}
        text="didn't graduate with my cohort"
        at={148}
        over={40}
      />
      <Note id="c02-n4" x={222} y={1596} text="nobody knew" at={196} size={30} rotate={-90} span={420} />

      {/* Then the rest arrive faster than you can read them. */}
      <Note id="c02-n5" x={190} y={1192} text="deferred twice" at={244} size={24} over={16} />
      <Note id="c02-n6" x={400} y={1192} text="asked for an extension" at={262} size={24} over={16} />
      <Note id="c02-n7" x={190} y={1692} text="slept through the exam" at={280} size={24} over={16} />
      <Note id="c02-n8" x={600} y={1692} text="still tired" at={296} size={24} over={14} />
      <Note id="c02-n9" x={872} y={1424} text="never told anyone" at={312} size={24} rotate={90} span={240} over={16} />

      <Mug x={982} y={1852} color={T.deep} scale={0.7} />
    </svg>

    <Copy>
      <Beat color={T.ink}>&ldquo;You got a degree, so you can&rsquo;t have ADHD.&rdquo;</Beat>
      <Sub at={200} color={T.deep}>
        You got it in three all-nighters and a panic attack.
      </Sub>
    </Copy>
  </AbsoluteFill>
);

/** Scene two. The count, stated. */
const MoreMargin: React.FC = () => (
  <AbsoluteFill name="More margin" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper}>By the end there is more margin than certificate.</Beat>
      <Sub at={44} color={T.band}>
        Nobody frames that part.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const C02Degree: React.FC = () => (
  <AbsoluteFill name="C02 You went to uni" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={244} name="The margins">
        <TheMargins />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={122} name="More margin">
        <MoreMargin />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={185} name="End card">
        <ReelEnd
          code="C02"
          line="Getting there is not evidence you were fine."
          signature="It is evidence of what it cost. That is the part an assessment asks about."
          send="Send this to whoever says the degree proves you were fine."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
