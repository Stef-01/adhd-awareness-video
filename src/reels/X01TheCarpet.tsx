import { AbsoluteFill } from "remotion";
import { slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X01 — the carpet. The best cold open in the series; the slate opens on it.
 *
 * One scorch mark spreads through institutional carpet, fibre by fibre, and
 * then keeps spreading until it resolves into the number 300. No flame, no
 * smoke, nothing else in the reel moves. A stain becoming a statistic.
 *
 * Everything here is Heath Shaw's own public account. Nothing claims he
 * endorses anything, and nothing is said about his treatment beyond what he
 * has said himself.
 */

const fleck = (i: number, salt: number) => {
  const h = Math.sin(i * 41.3 + salt * 7.7) * 9631.17;
  return h - Math.floor(h);
};

const Carpet: React.FC = () => {
  const frame = useReelFrame();
  // Slow, irreversible, and the only thing happening.
  const spread = smooth((frame - 30) / 150);
  const becomes = smooth((frame - 206) / 44);

  return (
    <AbsoluteFill name="The carpet" style={{ backgroundColor: "#756888" }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* The weave, close enough to see. */}
        {Array.from({ length: 1100 }, (_, i) => (
          <rect
            key={i}
            x={fleck(i, 1) * 1080}
            y={960 + fleck(i, 2) * 960}
            width={5 + fleck(i, 3) * 11}
            height={4 + fleck(i, 4) * 6}
            rx={2}
            fill={fleck(i, 5) < 0.5 ? T.slate : T.grey}
            opacity={0.45 + fleck(i, 6) * 0.45}
          />
        ))}

        {/* The scorch. Blobs, so it eats the weave rather than sitting on it.
            Sized to actually fill the lower frame — the first pass read as a
            handful of dots rather than a stain spreading through carpet. */}
        <g opacity={1 - becomes}>
          {Array.from({ length: 34 }, (_, i) => {
            const a = fleck(i, 11) * Math.PI * 2;
            const d = fleck(i, 12) * 400 * spread;
            return (
              <circle
                key={i}
                cx={540 + Math.cos(a) * d}
                cy={1450 + Math.sin(a) * d * 0.6}
                r={(46 + fleck(i, 13) * 104) * spread}
                fill={T.scrim}
                opacity={0.92}
              />
            );
          })}
        </g>

        {/* The same stain, resolved. */}
        <text
          x={540}
          y={1580}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={420}
          fill={T.scrim}
          opacity={becomes}
        >
          300
        </text>
      </svg>
    </AbsoluteFill>
  );
};

export const X01TheCarpet: React.FC = () => (
  <PersonReel
    code="X01"
    ground="#756888"
    artefact={<Carpet />}
    hook="A boy sprays deodorant on his shoe and sets it alight. The classroom carpet catches."
    hookColor={T.paper}
    cost="He threw erasers across the room too, and could not explain any of it."
    costColor={T.stone}
    name="Heath Shaw"
    credential="300-plus games of AFL, for Collingwood and Greater Western Sydney."
    moment="Diagnosed after the school ran out of patience."
    age="Year 8"
    quote="When I was younger, ADHD wasn't talked about as much. I wanted to share my stories."
    source="Heath Shaw — ABC News, 2018"
    closing="He could not tell you why he did it. That is the part that matters."
    signature="If that was you, it was never a character flaw."
  />
);
