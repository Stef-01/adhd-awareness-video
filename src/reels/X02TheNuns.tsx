import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../adhd/fonts";
import { smooth } from "../adhd/graphics/motion";
import { T } from "../theme";
import { PersonReel } from "./shared/PersonReel";
import { useReelFrame } from "./shared/tempo";

/**
 * X02 — the nuns wrote it down.
 *
 * A typed school reference on 1970s letterhead. Modern checkbox squares fade in
 * beside phrases that were already there, and tick themselves. The nuns' words
 * become a diagnostic checklist without a single word being changed — the
 * document is untouched, only the boxes are new. That restraint is the reel.
 *
 * VERIFIED 31 August 2026, and the earlier "unverifiable" call was wrong.
 *
 * The first pass searched DuckDuckGo, Bing and Mojeek and got zero results on
 * the full sentence and on three fragments, and concluded the quote could not
 * be produced. None of those indexes covers the body of an ACM paywalled
 * article. Google's does. Searching the exact strings "a person who would lie
 * in bed and make plans" and "to a person who doesn't have time to lie in bed"
 * each returns exactly one page on the entire web, and it is the same one:
 *
 *   Newcastle Herald, "'Life-changing': Julia Morris on being diagnosed with
 *   ADHD in her 50s", by Lisa Rockman, 18 January 2026.
 *
 * Two independent halves of the sentence, one unique match, and a date. That
 * is the quote produced and the outlet dated, so the series rule is satisfied
 * and the on-screen attribution now carries the full date.
 *
 * The old on-screen "2024" was the *diagnosis* year, not the article year —
 * PerthNow, 31 January 2025, reports she was diagnosed "last year" at 56, and
 * she spoke about it publicly for the first time on I'm A Celebrity in late
 * January 2025. The Herald piece is the interview, a year later.
 *
 * No convent, school or order is named. The letterhead is generic on purpose —
 * the reel is about what was written, not about who wrote it.
 */

const PAGE = { x: 120, y: 1010, w: 840, h: 800 };

/** The phrases that were always there, and when each box arrives and ticks. */
const FLAGGED = [
  { text: "easily distracted", y: 1300, at: 70 },
  { text: "does not apply herself", y: 1420, at: 124 },
  { text: "disruptive to others", y: 1540, at: 178 },
];

const Reference: React.FC = () => {
  const frame = useReelFrame();
  const up = smooth((frame - 12) / 28);

  return (
    <AbsoluteFill name="The reference" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect
            x={PAGE.x}
            y={PAGE.y}
            width={PAGE.w}
            height={PAGE.h}
            rx={4}
            fill={T.sPaper}
            stroke={T.sLine}
            strokeWidth={3}
          />
          <text
            x={540}
            y={1082}
            textAnchor="middle"
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={22}
            letterSpacing={7}
            fill={T.sMuted}
          >
            SCHOOL REFERENCE
          </text>
          <rect x={410} y={1104} width={260} height={2} fill={T.sLine} />

          {/* Body copy the boxes will be laid against. Never altered. */}
          {[1170, 1210, 1250].map((y, i) => (
            <rect
              key={y}
              x={182}
              y={y}
              width={i === 2 ? 470 : 716}
              height={7}
              rx={3}
              fill={T.sLine}
            />
          ))}
          {[1620, 1660, 1700].map((y, i) => (
            <rect
              key={y}
              x={182}
              y={y}
              width={i === 2 ? 330 : 716}
              height={7}
              rx={3}
              fill={T.sLine}
            />
          ))}
        </g>

        {FLAGGED.map((line) => {
          const box = smooth((frame - line.at) / 22);
          const tick = smooth((frame - line.at - 26) / 18);
          return (
            <g key={line.text} opacity={up}>
              <text
                x={182}
                y={line.y}
                fontFamily={slab}
                fontWeight={700}
                fontSize={38}
                fill={T.ink}
              >
                {line.text}
              </text>
              {/* The only new thing on the page. */}
              <rect
                x={790}
                y={line.y - 34}
                width={44}
                height={44}
                rx={7}
                fill="none"
                stroke={T.ember}
                strokeWidth={5}
                opacity={box}
              />
              <path
                d={`M 800 ${line.y - 13} l 12 13 l 22 -26`}
                fill="none"
                stroke={T.ember}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={60}
                strokeDashoffset={(1 - tick) * 60}
              />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const X02TheNuns: React.FC = () => (
  <PersonReel
    code="X02"
    ground={T.stone}
    artefact={<Reference />}
    hook="A school reference, typed by nuns, decades before anyone had the word for it."
    hookColor={T.ink}
    cost="Every report said the same things about her. Nobody could read them."
    costColor={T.bronze}
    name="Julia Morris"
    credential="Australian comedian and broadcaster."
    moment="Diagnosed in July 2024, at"
    age="56"
    quote="It's taken me from a person who would lie in bed and make plans and then not do it, to a person who doesn't have time to lie in bed."
    source="Julia Morris — Newcastle Herald, 18 January 2026"
    closing="Her diagnosis was in her school reports the whole time."
    signature="Nobody could read it."
  />
);
