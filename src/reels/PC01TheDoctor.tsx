import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { Beat, Copy, Payoff, Sub } from "./shared/Copy";
import { ReelEnd } from "./shared/ReelEnd";
import { useReelFrame } from "./shared/tempo";

/**
 * PC01 — a doctor who is also a person. Series PC, on screen.
 *
 * A character card fills in. Competent: yes. Neurodivergent: yes. The episode
 * where one of those explains the other: and then nothing arrives, for four
 * seconds, and the reel moves on. The absence is the entire subject.
 *
 * SOURCE: Taylor Dearden plays Dr Mel King in The Pitt and has ADHD; she went
 * public about her diagnosis (USA Today, 22 August 2026; NBC Insider, 16 April
 * 2026). Hollywood Reporter, 19 August 2026, on the broader shift.
 *
 * NO CLIPS, NO STILLS, NO LIKENESS — Series PC rule, and the same rule Series X
 * runs on. Publicity images are rights-encumbered and a real person's face
 * beside a health service reads as endorsement. The card is set in our own type.
 *
 * THE EMPTY ROW HAS TO BE ALLOWED TO SIT THERE. Y13 learned this: an absence
 * that is cut away from quickly is not an absence, it is a pause. Four seconds
 * of nothing in the third row is the reel.
 *
 * DO NOT SAY that this is the first or the best depiction of anything — that is
 * a claim about a whole medium and we have not audited it. PC04 is the reel
 * that would need the audit.
 *
 * REVIEW BY: August 2027.
 */

const ROWS = [
  { label: "Competent at the job", value: "yes", at: 70 },
  { label: "Neurodivergent", value: "yes", at: 130 },
  { label: "The episode where one explains the other", value: "—", at: 210 },
];

const Artefact: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 26);

  return (
    <AbsoluteFill name="The character card" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={110} y={1030} width={860} height={620} rx={12} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text x={152} y={1090} fontFamily={grotesk} fontWeight={600} fontSize={19} letterSpacing={4} fill={T.muted}>
            CHARACTER
          </text>
          <text x={152} y={1160} fontFamily={slab} fontWeight={700} fontSize={54} fill={T.ink}>
            Dr Mel King
          </text>
          <text x={152} y={1206} fontFamily={grotesk} fontWeight={500} fontSize={28} fill={T.muted}>
            The Pitt
          </text>
          <rect x={152} y={1240} width={776} height={2} fill={T.line} />
        </g>

        {ROWS.map((r, i) => {
          const on = smooth((frame - r.at) / 22);
          const y = 1320 + i * 108;
          // The value on the last row arrives well after its label, and is a dash.
          const vOn = smooth((frame - r.at - (i === 2 ? 74 : 16)) / 22);
          return (
            <g key={r.label}>
              <text x={152} y={y} fontFamily={grotesk} fontWeight={500} fontSize={31} fill={T.slate} opacity={on}>
                {r.label}
              </text>
              <text
                x={928}
                y={y}
                textAnchor="end"
                fontFamily={slab}
                fontWeight={700}
                fontSize={40}
                fill={i === 2 ? T.grey : T.ember}
                opacity={vOn}
              >
                {r.value}
              </text>
              <rect x={152} y={y + 32} width={776} height={2} fill={T.line} opacity={on} />
            </g>
          );
        })}
      </svg>

      <Copy>
        <Beat hard color={T.ink} size={82}>
          A network medical drama put a neurodivergent doctor in the middle of
          it, and never made that the plot.
        </Beat>
      </Copy>
    </AbsoluteFill>
  );
};

const SheSaidSoHerself: React.FC = () => (
  <AbsoluteFill name="She said so herself" style={{ backgroundColor: T.ink }}>
    <Payoff>
      <Beat color={T.paper} size={80}>
        Taylor Dearden, who plays her, has ADHD and said so publicly.
      </Beat>
      <Sub at={52} color={T.band} size={52}>
        In August 2026, after the season had already aired.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

export const PC01TheDoctor: React.FC = () => (
  <AbsoluteFill name="PC01 A doctor who is also a person" style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={360} name="The character card">
        <Artefact />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={140} name="She said so herself">
        <SheSaidSoHerself />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={190} name="End card">
        <ReelEnd
          code="PC01"
          line="Competence and neurodivergence, with neither explaining the other."
          signature="USA Today, 22 August 2026. No clips and no stills — this series describes what it sees rather than reproducing it."
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
