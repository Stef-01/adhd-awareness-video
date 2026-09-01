import { AbsoluteFill } from "remotion";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X19 — he read the advertisements.
 *
 * A magazine, open, pages turning. Features, results, photographs — and then
 * the classifieds and the small ads at the back, at exactly the same unhurried
 * pace, with a finger tracking down a column of advertisements line by line.
 *
 * The pace never changes between the interesting pages and the boring ones.
 * That refusal to speed up is the animation, and it is the only thing the reel
 * has to get right: an editor's instinct would accelerate through the ads, and
 * accelerating would say the opposite of what he described.
 */

const MAG = { x: 120, y: 1120, w: 840, h: 580 };
const SPINE = MAG.x + MAG.w / 2;
/** One page every 40 reel frames, start to finish. It never varies. */
const PACE = 40;
const FROM = 34;
/** The classifieds start here. Same pace, different content. */
const ADS_FROM = 5;

const rand = (i: number, salt: number) => {
  const h = Math.sin(i * 13.9 + salt * 61.3) * 8821.07;
  return h - Math.floor(h);
};

/** One side of the spread. Feature pages early, small ads later. */
const Page: React.FC<{ x: number; index: number }> = ({ x, index }) => {
  const ads = index >= ADS_FROM;
  if (ads) {
    return (
      <g>
        {Array.from({ length: 2 }, (_, c) =>
          Array.from({ length: 13 }, (_, r) => (
            <rect
              key={`${c}-${r}`}
              x={x + 26 + c * 186}
              y={MAG.y + 48 + r * 36}
              width={90 + rand(index * 40 + c * 13 + r, 1) * 82}
              height={9}
              rx={4}
              fill={T.axis}
            />
          )),
        )}
      </g>
    );
  }
  return (
    <g>
      <rect x={x + 26} y={MAG.y + 44} width={356} height={210} rx={6} fill={T.axis} />
      {Array.from({ length: 7 }, (_, r) => (
        <rect
          key={r}
          x={x + 26}
          y={MAG.y + 290 + r * 32}
          width={r === 6 ? 210 : 356}
          height={10}
          rx={5}
          fill={T.line}
        />
      ))}
    </g>
  );
};

const Magazine: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  const t = Math.max(0, frame - FROM) / PACE;
  const spread = Math.floor(t);
  const flip = t - spread;
  const ads = spread >= ADS_FROM;

  return (
    <AbsoluteFill name="The magazine" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={MAG.x} y={MAG.y} width={MAG.w} height={MAG.h} rx={8} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <Page x={MAG.x} index={spread * 2} />
          <Page x={SPINE} index={spread * 2 + 1} />
          <line x1={SPINE} y1={MAG.y} x2={SPINE} y2={MAG.y + MAG.h} stroke={T.line} strokeWidth={3} />

          {/* The page mid-turn. Same speed on every single one. */}
          <path
            d={`M ${SPINE} ${MAG.y}
                L ${SPINE + (MAG.w / 2) * (1 - flip)} ${MAG.y - 12 * Math.sin(flip * Math.PI)}
                L ${SPINE + (MAG.w / 2) * (1 - flip)} ${MAG.y + MAG.h + 12 * Math.sin(flip * Math.PI)}
                L ${SPINE} ${MAG.y + MAG.h} Z`}
            fill={T.soft}
            stroke={T.line}
            strokeWidth={2}
          />

          {/* On the ad pages, a finger tracking down a column, line by line. */}
          {ads ? (
            <rect
              x={MAG.x + 6}
              y={MAG.y + 44 + ((t * 5) % 13) * 36}
              width={18}
              height={44}
              rx={9}
              fill={T.deep}
            />
          ) : null}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X19TheAdvertisements: React.FC = () => (
  <PersonReel
    code="X19"
    ground={T.tint}
    artefact={<Magazine />}
    hook="A boy reads every rowing magazine cover to cover each month. Including the ads."
    hookColor={T.ink}
    cost="His parents made school performance the price of being allowed to row."
    costColor={T.deep}
    name="Gearoid Towey"
    credential="Olympian and world champion rower."
    moment="Diagnosed as an adult, after the career was over."
    quote="I love the things about ADHD that make me who I am. It's the fearlessness."
    source="Gearoid Towey — ABC News, 29 November 2018"
    closing="Including the advertisements. That is the detail."
    signature="The pace never changed between the interesting pages and the boring ones."
  />
);
