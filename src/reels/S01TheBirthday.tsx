import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const IN = (frame: number, at: number, over = 20) =>
  interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

// Every field on both forms is identical except one.
const FIELDS = ["school", "year level", "suburb", "class teacher"];
const DIM_AT = 96;
const STAMP_AT = 150;

/** One school enrolment form. The only variable is the date of birth. */
const Form: React.FC<{ x: number; dob: string; dim: number; on: number }> = ({
  x,
  dob,
  dim,
  on,
}) => (
  <g transform={`translate(${x} 0)`} opacity={on}>
    <rect x={0} y={1010} width={396} height={620} rx={10} fill={T.paper} />
    <rect x={0} y={1010} width={396} height={64} rx={10} fill={T.bronze} />
    <text
      x={198}
      y={1053}
      textAnchor="middle"
      fontFamily={grotesk}
      fontWeight={700}
      fontSize={26}
      letterSpacing={1}
      fill={T.paper}
    >
      ENROLMENT
    </text>
    {FIELDS.map((f, i) => (
      <g key={f} opacity={1 - dim * 0.86}>
        <text
          x={30}
          y={1132 + i * 74}
          fontFamily={grotesk}
          fontWeight={600}
          fontSize={22}
          fill={T.muted}
        >
          {f}
        </text>
        <rect x={30} y={1146 + i * 74} width={336} height={16} rx={8} fill={T.line} />
      </g>
    ))}
    {/* The one field that differs, and the only one still lit at the end. */}
    <text
      x={30}
      y={1470}
      fontFamily={grotesk}
      fontWeight={600}
      fontSize={22}
      fill={T.bronze}
    >
      date of birth
    </text>
    <text
      x={30}
      y={1540}
      fontFamily={slab}
      fontWeight={700}
      fontSize={52}
      fill={T.ink}
    >
      {dob}
    </text>
  </g>
);

/**
 * S01 — the relative age effect.
 *
 * The brief's animation: two forms lock side by side, every field greys out
 * except the date of birth, and then a single stamp slams onto the August form
 * with a two-frame overshoot. One slam. Nothing else in the reel moves.
 */
const TwoForms: React.FC = () => {
  const frame = useReelFrame();
  const slideL = smooth(frame / 26);
  const slideR = smooth((frame - 8) / 26);
  const dim = smooth((frame - DIM_AT) / 30);
  // Overshoot: past the target, then settle. Two frames of overshoot, no more.
  const stamp = smooth((frame - STAMP_AT) / 9);
  const over = 1 + Math.max(0, 1 - Math.abs(frame - (STAMP_AT + 9)) / 5) * 0.16;

  return (
    <AbsoluteFill name="Two forms" style={{ backgroundColor: T.tint }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g transform={`translate(${-420 + slideL * 520} 0)`}>
          <Form x={0} dob="31 Aug" dim={dim} on={slideL} />
        </g>
        <g transform={`translate(${1080 - slideR * 520} 0)`}>
          <Form x={0} dob="1 Sept" dim={dim} on={slideR} />
        </g>

        {/* The stamp. It lands on one form and nothing else happens. */}
        <g
          transform={`translate(298 1330) rotate(-8) scale(${stamp * over})`}
          opacity={stamp}
        >
          <rect
            x={-168}
            y={-52}
            width={336}
            height={104}
            rx={10}
            fill="none"
            stroke={T.ember}
            strokeWidth={9}
          />
          <text
            x={0}
            y={16}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={800}
            fontSize={48}
            letterSpacing={3}
            fill={T.ember}
          >
            REFERRED
          </text>
        </g>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 250,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: T.ink,
          opacity: IN(frame, 0, 18),
          translate: interpolate(frame, [0, 30], ["0px 26px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
          }),
        }}
      >
        Two kids. Eleven months apart. Same classroom.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 700,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.16,
          color: T.ember,
          opacity: IN(frame, STAMP_AT + 16, 24),
        }}
      >
        One of them is a third more likely to be diagnosed.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** The size of it, and where the line actually sits. */
const TheNumbers: React.FC = () => {
  const frame = useReelFrame();
  const rows: [string, string][] = [
    ["born August", "85.1"],
    ["born September", "63.6"],
  ];
  return (
    <AbsoluteFill name="The numbers" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {rows.map(([label, n], i) => (
          <g key={label} opacity={smooth((frame - 20 - i * 26) / 24)}>
            <text
              x={130}
              y={1220 + i * 170}
              fontFamily={grotesk}
              fontWeight={600}
              fontSize={48}
              fill={i === 0 ? T.band : T.grey}
            >
              {label}
            </text>
            <text
              x={950}
              y={1220 + i * 170}
              textAnchor="end"
              fontFamily={slab}
              fontWeight={700}
              fontSize={112}
              fill={i === 0 ? T.paper : T.grey}
            >
              {n}
            </text>
          </g>
        ))}
        <text
          x={130}
          y={1520}
          fontFamily={grotesk}
          fontWeight={500}
          fontSize={34}
          fill={T.grey}
          opacity={smooth((frame - 80) / 26)}
        >
          diagnoses per 10,000 children
        </text>
      </svg>

      <Interactive.Div
        name="Beat"
        style={{
          position: "absolute",
          left: 90,
          top: 252,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 88,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.paper,
          opacity: IN(frame, 0, 18),
        }}
      >
        Seventeen of nineteen studies. Thirteen countries.
      </Interactive.Div>

      <Interactive.Div
        name="Sub"
        style={{
          position: "absolute",
          left: 90,
          top: 640,
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 500,
          fontSize: 48,
          lineHeight: 1.26,
          color: T.tint,
          opacity: IN(frame, 96, 26),
        }}
      >
        Fifteen million children. Even where almost nobody prescribes.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

/** What it actually means, which is not what people reach for. */
const NotFake: React.FC = () => {
  const frame = useReelFrame();
  return (
    <AbsoluteFill
      name="Not fake"
      style={{
        backgroundColor: T.stone,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 90,
        paddingRight: 90,
        gap: 34,
      }}
    >
      <Interactive.Div
        name="Setup"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 54,
          lineHeight: 1.18,
          color: T.muted,
          opacity: IN(frame, 0, 18),
        }}
      >
        This does not mean ADHD is not real.
      </Interactive.Div>

      <Interactive.Div
        name="Beat"
        style={{
          maxWidth: 830,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 88,
          lineHeight: 1.0,
          letterSpacing: -3,
          color: T.ink,
          opacity: IN(frame, 26, 20),
          scale: interpolate(frame, [26, 60], [0.94, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE,
            output: "perceptual-scale",
          }),
        }}
      >
        It means assessments should be normed to the month, not the school year.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const S01TheBirthday: React.FC = () => (
  <AbsoluteFill name="S01 Your birthday changes your odds" style={{ backgroundColor: T.tint }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={196} name="Two forms">
        <TwoForms />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={144} name="The numbers">
        <TheNumbers />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={126} name="Not fake">
        <NotFake />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={191} name="End card">
        <ReelEnd
          code="S01"
          line="If your child is the youngest in their year, say so in the room."
          signature="Comment the month yours was born in."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
