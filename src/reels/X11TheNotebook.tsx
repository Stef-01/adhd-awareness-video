import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X11 — because she could not afford a laptop.
 *
 * Two objects, one stacked on the other, the cheap one on top. The notebook
 * fills — page after page, handwriting accumulating, turning faster than
 * anyone could actually write — and the laptop underneath never opens.
 *
 * The point of the image is that the coping strategy was an accident of being
 * broke, not a technique anyone chose. So the laptop stays shut and stays in
 * frame: it is not replaced, it is just not usable.
 */

const BOOK = { x: 250, y: 1180, w: 580, h: 420 };

const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 19.7 + salt * 31.1) * 4211.83;
  return h - Math.floor(h);
};

const Notebook: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  // Pages turn faster and faster. Phase is accumulated rather than scaled, so
  // the rate only ever increases and the flip never jumps backwards.
  const t = Math.max(0, frame - 40);
  const phase = 0.012 * t + 0.00006 * t * t;
  const page = Math.floor(phase);
  const flip = phase - page;

  return (
    <AbsoluteFill name="The notebook" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          {/* The laptop. Closed, cracked, and it never opens. */}
          <rect x={200} y={1560} width={680} height={54} rx={12} fill={T.ink} />
          <rect x={216} y={1548} width={648} height={16} rx={8} fill={T.slate} />
          <path
            d="M 430 1560 l 26 -14 l -10 20 l 30 -10"
            stroke={T.grey}
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
          />

          {/* The notebook, resting on top of it. */}
          <rect x={BOOK.x} y={BOOK.y} width={BOOK.w} height={BOOK.h} rx={10} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <rect x={BOOK.x} y={BOOK.y} width={26} height={BOOK.h} rx={10} fill={T.bronze} />

          {/* Handwriting on the current page. Different every page. */}
          {Array.from({ length: 11 }, (_, r) => (
            <rect
              key={r}
              x={BOOK.x + 54}
              y={BOOK.y + 42 + r * 32}
              width={140 + rand(page * 11 + r, 1) * 340}
              height={7}
              rx={3}
              fill={T.slate}
              opacity={0.75}
            />
          ))}

          {/* The page mid-turn, lifting off the right edge. */}
          <path
            d={`M ${BOOK.x + BOOK.w} ${BOOK.y}
                L ${BOOK.x + BOOK.w - BOOK.w * flip} ${BOOK.y - 14 * Math.sin(flip * Math.PI)}
                L ${BOOK.x + BOOK.w - BOOK.w * flip} ${BOOK.y + BOOK.h + 14 * Math.sin(flip * Math.PI)}
                L ${BOOK.x + BOOK.w} ${BOOK.y + BOOK.h} Z`}
            fill={T.soft}
            stroke={T.line}
            strokeWidth={2}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X11TheNotebook: React.FC = () => (
  <PersonReel
    code="X11"
    ground={T.tint}
    artefact={<Notebook />}
    hook="A student starts writing absolutely everything down."
    hookColor={T.ink}
    cost="Not as a technique. She could not afford to replace a broken laptop. For years it was called depression."
    costColor={T.deep}
    name="Chlöe Swarbrick"
    credential="Member of Parliament, Aotearoa New Zealand."
    moment="Diagnosed as an adult, at around"
    age="28"
    quote="Had I been diagnosed 20 years earlier, I might have saved an entire schooling of confusion."
    source="Chlöe Swarbrick — NZ Herald, 17 September 2022"
    closing="Her best coping strategy was an accident of being broke."
    signature="She also still forgets to collect her script semi-regularly."
  />
);
