import { AbsoluteFill } from "remotion";
import { grotesk } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X06 — all the drop-down tabs.
 *
 * Her own metaphor, taken literally: a screen crowded with open drop-down
 * menus, dozens of them, overlapping, none of them selected, none of them
 * closable. They multiply faster than they can be read until the screen is
 * illegible — then they all shut in a single frame and it holds empty.
 *
 * The slate puts the shutting on the close. It happens here at the end of beat
 * two instead, so the empty screen is what the hard cut to her name lands on,
 * and her closing line — "all the drop-down tabs have gone away" — pays it off
 * in beat five. Same relief, and the cut gets somewhere to land.
 *
 * ⚠️ THIS IS AuDHD. Diagnosed with ADHD and autism at 61. Do not collapse it
 * to ADHD alone anywhere in the copy or the caption.
 */

const MENUS = 46;
const OPEN_FROM = 26;
const SHUT_AT = 214;

const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 23.1 + salt * 47.9) * 6301.77;
  return h - Math.floor(h);
};

const LABELS = ["", "", "", ""];

const DropDowns: React.FC = () => {
  const frame = useReelFrame();
  // One frame. Everything at once. Not a fade.
  const shut = frame >= SHUT_AT;

  return (
    <AbsoluteFill name="Drop-downs" style={{ backgroundColor: T.sInk }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {shut
          ? null
          : Array.from({ length: MENUS }, (_, i) => {
              // Opening faster than they can be read.
              const at = OPEN_FROM + i * i * 0.075 + i * 1.6;
              const on = smooth((frame - at) / 8);
              if (on <= 0) return null;
              const x = 60 + rand(i, 1) * 780;
              const y = 1030 + rand(i, 2) * 620;
              const w = 150 + rand(i, 3) * 190;
              const rows = 3 + Math.floor(rand(i, 4) * 4);

              return (
                <g key={i} opacity={on}>
                  <rect x={x} y={y} width={w} height={44} rx={6} fill={T.panel} stroke={T.slate} strokeWidth={2} />
                  <rect x={x + 14} y={y + 18} width={w - 60} height={8} rx={4} fill={T.grey} />
                  <path
                    d={`M ${x + w - 30} ${y + 18} l 10 10 l 10 -10`}
                    stroke={T.grey}
                    strokeWidth={4}
                    fill="none"
                    strokeLinecap="round"
                  />
                  <rect x={x} y={y + 44} width={w} height={rows * 34 + 12} rx={6} fill={T.ink} stroke={T.slate} strokeWidth={2} />
                  {LABELS.slice(0, rows).map((_, r) => (
                    <rect
                      key={r}
                      x={x + 14}
                      y={y + 62 + r * 34}
                      width={(w - 46) * (0.5 + rand(i * 7 + r, 5) * 0.5)}
                      height={8}
                      rx={4}
                      fill={T.slate}
                    />
                  ))}
                </g>
              );
            })}
      </svg>

      {/* Nothing here after they shut. That silence is the animation. */}
      <div
        style={{
          position: "absolute",
          left: 90,
          bottom: 190,
          fontFamily: grotesk,
          fontWeight: 600,
          fontSize: 34,
          color: T.grey,
          opacity: shut ? smooth((frame - SHUT_AT - 20) / 26) : 0,
        }}
      >
        none of them selected. none of them closable.
      </div>
    </AbsoluteFill>
  );
};

export const X06DropDowns: React.FC = () => (
  <PersonReel
    code="X06"
    ground={T.sInk}
    artefact={<DropDowns />}
    hook="Forty years of playing warm, capable Australian women on television."
    hookColor={T.paper}
    cost="&ldquo;You put on a happy face and go, no no, it&rsquo;s fine. Inside you&rsquo;re saying urgh, and recoiling.&rdquo;"
    costColor={T.band}
    name="Rebecca Gibney"
    credential="Actor. Forty years on Australian and New Zealand television."
    moment="Diagnosed with ADHD and autism, at"
    age="61"
    quote="All the drop-down tabs have gone away."
    source="Rebecca Gibney — NZ Herald, 28 March 2026"
    closing="The oldest first diagnosis in this series."
    signature="&ldquo;If I&rsquo;d known this 40, 50 years ago, would I have gone through all the stuff that I went through?&rdquo;"
  />
);
