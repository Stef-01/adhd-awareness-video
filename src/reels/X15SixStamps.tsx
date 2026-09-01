import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X15 — six years of the wrong diagnosis.
 *
 * A clinical file with one word on the diagnosis line: depression. Six years
 * pass as date stamps landing on it, one per year, each heavier than the last.
 * The diagnosis line never changes through any of them. Then a second line is
 * added beneath the first — and the first is not crossed out.
 *
 * Six stamps of nothing, then one line. The depression was real and was treated;
 * nothing here says it was a mistake, only that it was not the whole picture.
 * That is why nothing is struck out.
 *
 * ⚠️ Age at diagnosis is not stated in the source, so the chassis takes no
 * `age` for this reel. Do not infer one from the six years.
 */

const FILE = { x: 130, y: 1010, w: 820, h: 800 };
const STAMPS = [56, 92, 128, 164, 200, 236];
const SECOND_AT = 282;

const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 29.3 + salt * 51.7) * 3319.41;
  return h - Math.floor(h);
};

const TheFile: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The file" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={FILE.x}
            y={FILE.y}
            width={FILE.w}
            height={FILE.h}
            rx={6}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />
          <text
            x={172}
            y={1076}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={22}
            letterSpacing={6}
            fill={T.muted}
          >
            CLINICAL FILE
          </text>

          <text x={172} y={1156} fontFamily={grotesk} fontWeight={600} fontSize={26} fill={T.muted}>
            Diagnosis
          </text>
          <text x={172} y={1226} fontFamily={slab} fontWeight={700} fontSize={54} fill={T.ink}>
            depression
          </text>
          <rect x={172} y={1248} width={736} height={3} rx={1.5} fill={T.line} />
        </g>

        {/* Six years. Each stamp lands heavier than the last, and none of them
            changes the line above. */}
        {STAMPS.map((at, i) => {
          const on = smooth((frame - at) / 12);
          if (on <= 0) return null;
          // A loose 3x2 grid with jitter. Purely random placement stacked the
          // stamps on each other and the years became unreadable.
          const x = 300 + (i % 3) * 240 + (rand(i, 1) - 0.5) * 54;
          const y = 1370 + Math.floor(i / 3) * 170 + (rand(i, 2) - 0.5) * 40;
          const tilt = -22 + rand(i, 3) * 44;
          return (
            <g
              key={at}
              opacity={on * (0.34 + i * 0.11)}
              // Rotate and scale about the stamp's own centre: move it to the
              // origin, transform, move it back. Anything else drifts.
              transform={`translate(${x} ${y}) rotate(${tilt}) scale(${1.14 - on * 0.14}) translate(${-x} ${-y})`}
            >
              <rect
                x={x - 96}
                y={y - 34}
                width={192}
                height={68}
                rx={8}
                fill="none"
                stroke={T.ember}
                strokeWidth={5}
              />
              <text
                x={x}
                y={y + 15}
                textAnchor="middle"
                fontFamily={slab}
                fontWeight={700}
                fontSize={42}
                fill={T.ember}
              >
                {2017 + i}
              </text>
            </g>
          );
        })}

        {/* The seventh stamp is a line, not a stamp. And nothing is struck. */}
        <g opacity={smooth((frame - SECOND_AT) / 26)}>
          <text x={172} y={1740} fontFamily={slab} fontWeight={700} fontSize={54} fill={T.ember}>
            ADHD
          </text>
          <rect x={172} y={1762} width={736} height={3} rx={1.5} fill={T.ember} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X15SixStamps: React.FC = () => (
  <PersonReel
    code="X15"
    ground={T.stone}
    artefact={<TheFile />}
    hook="A PhD student is diagnosed with depression."
    hookColor={T.ink}
    cost="&ldquo;Constant cycles of overwork and burnout which had driven me to chronic depression.&rdquo; Six more years pass."
    costColor={T.bronze}
    name="Tigist Tamir"
    credential="Cancer researcher at MIT."
    moment="&ldquo;It was only six years later, during my postdoc, that neurodiversity entered my vocabulary.&rdquo;"
    quote="I finally realized that my mental health challenges could be traced back to unaddressed ADHD."
    source="Tigist Tamir — eLife, 11 December 2023"
    closing="Treated for the wrong thing for six years, and nothing on the file was wrong."
    signature="It was just not all of it. This is the most common story among adult-diagnosed women."
  />
);
