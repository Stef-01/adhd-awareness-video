import { AbsoluteFill, Easing, interpolate } from "remotion";
import { slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X04 — she asked the government for money.
 *
 * The only reel on the slate that runs in reverse, and it earns it: this is a
 * story about a woman going back for her younger self, so the reel goes back
 * too. It opens on the National Press Club lectern — the most formal object in
 * the whole series, and here it is the *first* thing you see rather than the
 * last — and travels backwards through the years.
 *
 * It arrives, in the coda, on a ten-year-old's classroom chair. Empty. No
 * copy over it, no line, nothing. The child she was grieving is the last frame
 * and she is not in it.
 *
 * The beats still run forward — you cannot withhold a name until beat three if
 * beat three has already happened — but the *image* runs backwards throughout.
 */

const EASE = Easing.bezier(0.33, 0, 0.4, 1);
const FLOOR = 1780;

/** The years, counting down rather than up. */
const FROM_YEAR = 2023;
const TO_YEAR = 1993;

const Lectern: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  // Backwards, the whole way.
  const year = Math.round(
    interpolate(frame, [60, 290], [FROM_YEAR, TO_YEAR], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE,
    }),
  );
  // The lectern recedes as the years come off it.
  const away = smooth((frame - 60) / 240);
  const s = 1 - away * 0.45;

  return (
    <AbsoluteFill name="The lectern" style={{ backgroundColor: T.blueDeep }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g
          opacity={up}
          transform={`translate(540 ${FLOOR}) scale(${s}) translate(-540 ${-FLOOR})`}
        >
          {/* Lectern. Empty, with a microphone. */}
          <path
            d={`M 420 1300 L 660 1300 L 700 ${FLOOR} L 380 ${FLOOR} Z`}
            fill={T.bluePanel}
            stroke={T.blueMist}
            strokeWidth={4}
          />
          <rect x={396} y={1276} width={288} height={30} rx={8} fill={T.blueMist} />
          <path
            d="M 540 1276 q 0 -70 66 -96"
            stroke={T.blueMist}
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
          />
          <circle cx={612} cy={1174} r={17} fill={T.tint} />
        </g>

        {/* The year, running the wrong way. */}
        <text
          x={540}
          y={1120}
          textAnchor="middle"
          fontFamily={slab}
          fontWeight={700}
          fontSize={148}
          fill={T.tint}
          opacity={smooth((frame - 56) / 24)}
        >
          {year}
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/** The last frame. A ten-year-old's chair, empty, and nothing said over it. */
const TheChair: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 34);
  return (
    <AbsoluteFill name="The chair" style={{ backgroundColor: T.blueDeep }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={470} y={880} width={22} height={420} rx={11} fill={T.blueMist} />
          <rect x={470} y={880} width={150} height={20} rx={10} fill={T.blueMist} />
          <rect x={470} y={950} width={150} height={20} rx={10} fill={T.blueMist} />
          <rect x={430} y={1180} width={230} height={26} rx={12} fill={T.blueMist} />
          <rect x={444} y={1206} width={18} height={300} rx={9} fill={T.blueMist} />
          <rect x={628} y={1206} width={18} height={300} rx={9} fill={T.blueMist} />
          <rect x={470} y={1206} width={18} height={300} rx={9} fill={T.blueMist} />
          <rect x={300} y={1506} width={480} height={7} rx={3} fill={T.blueInk} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X04TheLectern: React.FC = () => (
  <PersonReel
    code="X04"
    ground={T.blueDeep}
    artefact={<Lectern />}
    hook="A woman grieves a specific child. The child is herself."
    hookColor={T.paper}
    cost="&ldquo;My undiagnosed ADHD caused not only emotional pain. It kept me from reaching my potential.&rdquo;"
    costColor={T.tint}
    name="Em Rusciano"
    credential="She took her diagnosis to the National Press Club."
    moment="Diagnosed, and she cried with relief, at"
    age="42"
    quote="I was lucky I got picked up, and lucky that I'm medicated, and lucky that I do have the resources."
    source="Em Rusciano — SBS News, 26 September 2023"
    coda={<TheChair />}
    closing="That precocious, curious, chaotic ten-year-old who desperately wanted to get things right."
    signature="She did not just disclose. She legislated at it."
  />
);
