import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X09 — she says it is not a superpower.
 *
 * The word SUPERPOWER, set enormous, rendered the way the wellness internet
 * renders it. Then one clean stroke through it, left to right — and the stroke
 * keeps going past the end of the word and off the frame. Nothing replaces it.
 * The screen holds the struck-out word. A refusal, animated.
 *
 * ⚠️ NO AGE ON SCREEN. An aggregator claims she was diagnosed at 16; the ABC,
 * which is the primary source here, does not. The chassis takes no `age` for
 * this reel and beat four carries only what she said.
 *
 * Pair scheduling note from the slate: run this a week apart from X10, not
 * against it. Both accounts are true and neither cancels the other.
 */

const WORD_Y = 1420;
const STRIKE_AT = 150;

const Superpower: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 16) / 28);
  // Past the end of the word, and off the frame. It does not stop at the word.
  const struck = smooth((frame - STRIKE_AT) / 40);

  return (
    <AbsoluteFill name="Superpower" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <text
          x={540}
          y={WORD_Y}
          textAnchor="middle"
          fontFamily={grotesk}
          fontWeight={800}
          fontSize={126}
          letterSpacing={-4}
          fill={T.band}
          opacity={up}
        >
          SUPERPOWER
        </text>
        <rect
          x={40}
          y={WORD_Y - 44}
          width={struck * 1120}
          height={14}
          rx={7}
          fill={T.paper}
        />
      </svg>
    </AbsoluteFill>
  );
};

export const X09Superpower: React.FC = () => (
  <PersonReel
    code="X09"
    ground={T.ink}
    artefact={<Superpower />}
    hook="&ldquo;I&rsquo;ve just always thought that my brain has betrayed me, that it&rsquo;s gotten in my way.&rdquo;"
    hookColor={T.paper}
    cost="Nobody noticed. It was the 90s, and there was no awareness of neurodiversity then."
    costColor={T.band}
    name="Celeste Barber"
    credential="Australian comedian and writer."
    moment="On the ABC, she refused the word this whole genre is built on."
    quote="People say it's a superpower, and I just don't feel like that. I find that I'm kind of the opposite to that."
    source="Celeste Barber — ABC News, 3 February 2025"
    closing="Diagnosis did not close the wound."
    signature="A series where it always works out is not credible and does not help anyone still in the middle of it."
  />
);
