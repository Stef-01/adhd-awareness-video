import { AbsoluteFill, Easing, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X17 — she had to leave the country.
 *
 * A boarding pass. Nothing else. It slides in, it is stamped, and then a
 * diagnosis line — the kind on a medical letter — writes itself *across* it,
 * overlaying the two documents into one. Geography and diagnosis on the same
 * piece of paper.
 *
 * For an Australian audience facing long waits and expensive assessments,
 * geography-as-destiny is the point of the reel, and it is why the artefact is
 * a travel document rather than a clinic.
 *
 * ⚠️ No age is stated in the source. The chassis takes no `age` here.
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const PASS = { x: 110, y: 1230, w: 860, h: 380 };
const STAMP_AT = 120;
const LINE_AT = 196;

const BoardingPass: React.FC = () => {
  const frame = useReelFrame();

  const slide = interpolate(frame, [16, 62], [-980, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const stamp = smooth((frame - STAMP_AT) / 14);
  const written = smooth((frame - LINE_AT) / 40);

  return (
    <AbsoluteFill name="The boarding pass" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(${slide} 0)`}>
          <rect
            x={PASS.x}
            y={PASS.y}
            width={PASS.w}
            height={PASS.h}
            rx={12}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />
          {/* The stub, and the perforation between. */}
          <line
            x1={PASS.x + 620}
            y1={PASS.y}
            x2={PASS.x + 620}
            y2={PASS.y + PASS.h}
            stroke={T.line}
            strokeWidth={3}
            strokeDasharray="12 12"
          />

          <text x={PASS.x + 40} y={PASS.y + 66} fontFamily={grotesk} fontWeight={600} fontSize={22} letterSpacing={5} fill={T.muted}>
            BOARDING PASS
          </text>
          <text x={PASS.x + 40} y={PASS.y + 176} fontFamily={slab} fontWeight={700} fontSize={82} fill={T.ink}>
            LHR
          </text>
          <text x={PASS.x + 250} y={PASS.y + 176} fontFamily={slab} fontWeight={700} fontSize={82} fill={T.slate}>
            →
          </text>
          <text x={PASS.x + 350} y={PASS.y + 176} fontFamily={slab} fontWeight={700} fontSize={82} fill={T.ink}>
            LAX
          </text>
          {[0, 1].map((r) => (
            <rect key={r} x={PASS.x + 40} y={PASS.y + 238 + r * 34} width={r ? 300 : 460} height={8} rx={4} fill={T.line} />
          ))}
          <rect x={PASS.x + 660} y={PASS.y + 90} width={160} height={12} rx={6} fill={T.line} />
          <rect x={PASS.x + 660} y={PASS.y + 130} width={110} height={12} rx={6} fill={T.line} />
        </g>

        {/* Stamped. */}
        <g
          opacity={stamp}
          transform={`translate(760 1420) rotate(-14) scale(${1.3 - stamp * 0.3}) translate(-760 -1420)`}
        >
          <circle cx={760} cy={1420} r={92} fill="none" stroke={T.ember} strokeWidth={7} />
          <text
            x={760}
            y={1436}
            textAnchor="middle"
            fontFamily={slab}
            fontWeight={700}
            fontSize={40}
            fill={T.ember}
          >
            USA
          </text>
        </g>

        {/* The medical letter, written straight across the travel document. */}
        <g>
          <clipPath id="x17-line">
            <rect x={130} y={1500} width={written * 840} height={100} />
          </clipPath>
          <text
            clipPath="url(#x17-line)"
            x={150}
            y={1572}
            fontFamily={slab}
            fontWeight={700}
            fontSize={56}
            fill={T.deep}
          >
            Diagnosis: ADHD
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X17TheBoardingPass: React.FC = () => (
  <PersonReel
    code="X17"
    ground={T.tint}
    artefact={<BoardingPass />}
    hook="&ldquo;I went to see someone and they said, have you ever thought about this? And I said, well, yes I have.&rdquo;"
    hookColor={T.ink}
    cost="She had known for years. A family history she recognised immediately, and nobody to raise it with."
    costColor={T.deep}
    name="Lily Allen"
    credential="Musician and broadcaster."
    moment="She was only diagnosed because she happened to be living somewhere else."
    quote="It's only because I'm here in America where they take these things slightly more seriously than they do in England."
    source="Lily Allen — The Times via NME, 1 April 2023"
    closing="Geography decided when she found out."
    signature="For anyone facing a twelve-month wait, that is not a foreign problem."
  />
);
