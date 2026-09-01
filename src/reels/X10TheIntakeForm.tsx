import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X10 — she would not give it back.
 *
 * A medical intake form with the reason for visit written at the top:
 * **anxiety**. The form fills in normally, field by field. Then, at the
 * diagnosis line, a second condition is written that was never the reason for
 * the appointment — and the word at the top does not disappear.
 *
 * Both stay. The form ends up describing more than the person came in for,
 * which is exactly what happened. Nothing is crossed out and nothing is
 * corrected, because nothing was wrong with the first line.
 *
 * The honest counterweight to X09 — she says she would not be the footballer
 * she is without it, and X09 refuses the word "superpower". Both are her own
 * account, both are true, and neither cancels the other.
 */

const FORM = { x: 130, y: 1020, w: 820, h: 800 };
const ROWS = [
  { label: "Name", at: 46 },
  { label: "Age", at: 74 },
  { label: "Referred by", at: 102 },
  { label: "Presenting concern", at: 130, value: "anxiety" },
];
const SECOND_AT = 214;

const IntakeForm: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The intake form" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={FORM.x}
            y={FORM.y}
            width={FORM.w}
            height={FORM.h}
            rx={8}
            fill={T.paper}
            stroke={T.line}
            strokeWidth={3}
          />
          <text
            x={170}
            y={1086}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={24}
            letterSpacing={5}
            fill={T.muted}
          >
            PATIENT INTAKE
          </text>
        </g>

        {ROWS.map((row, i) => {
          const on = smooth((frame - row.at) / 20);
          const y = 1170 + i * 96;
          return (
            <g key={row.label} opacity={up}>
              <text x={170} y={y} fontFamily={grotesk} fontWeight={600} fontSize={26} fill={T.muted}>
                {row.label}
              </text>
              <rect x={170} y={y + 40} width={720} height={3} rx={1.5} fill={T.line} />
              {row.value ? (
                <text
                  x={170}
                  y={y + 32}
                  fontFamily={slab}
                  fontWeight={700}
                  fontSize={44}
                  fill={T.ink}
                  opacity={on}
                >
                  {row.value}
                </text>
              ) : (
                <rect
                  x={170}
                  y={y + 14}
                  width={on * (240 + i * 90)}
                  height={9}
                  rx={4}
                  fill={T.slate}
                />
              )}
            </g>
          );
        })}

        {/* The diagnosis line. What arrives here was never the reason. */}
        <g opacity={up}>
          <text x={170} y={1600} fontFamily={grotesk} fontWeight={600} fontSize={26} fill={T.muted}>
            Diagnosis
          </text>
          <rect x={170} y={1640} width={720} height={3} rx={1.5} fill={T.line} />
          <text
            x={170}
            y={1632}
            fontFamily={slab}
            fontWeight={700}
            fontSize={44}
            fill={T.ember}
            opacity={smooth((frame - SECOND_AT) / 24)}
          >
            ADHD
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const X10TheIntakeForm: React.FC = () => (
  <PersonReel
    code="X10"
    ground={T.stone}
    artefact={<IntakeForm />}
    hook="A professional footballer goes looking for help with anxiety."
    hookColor={T.ink}
    cost="&ldquo;I did not have any idea that I would be considered someone with a neurodivergent brain.&rdquo;"
    costColor={T.bronze}
    name="Emma O'Driscoll"
    credential="AFLW, Fremantle."
    moment="Diagnosed as an adult professional athlete, after going in for something else."
    quote="1,000 per cent I would not be the footballer I am without ADHD."
    source="Emma O'Driscoll — ABC News, 22 March 2025"
    closing="She went in for anxiety and came out with something she would not give back."
    signature="She has also said her time management still is very poor. It did not fix everything."
  />
);
