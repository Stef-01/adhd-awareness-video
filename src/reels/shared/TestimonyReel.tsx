import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill } from "remotion";
import { grotesk, slab } from "../../adhd/fonts";
import { smooth } from "../../adhd/graphics/motion";
import { T } from "../../theme";
import { Beat, Payoff, Sub } from "./Copy";
import { ReelEnd } from "./ReelEnd";
import { useReelFrame } from "./tempo";

/**
 * The Series PT chassis — parliamentary testimony.
 *
 * Every reel is one submission to the Senate Community Affairs References
 * Committee inquiry into assessment and support services for people with ADHD.
 * Tabled November 2023, after 700 submissions and three public hearings.
 *
 * The series device is the mirror of Series X. There the name is withheld and
 * then revealed; here **there is no name to reveal, and the last beat is the
 * scale instead** — seven hundred marks, one of them lit, and the one that is
 * lit is the one you just read. Nobody in this series is a celebrity. That is
 * the entire point: these are the submissions the committee actually received.
 *
 * WHY THIS SERIES IS SAFER THAN X, AND WHERE IT IS NOT.
 * These submissions are anonymous and already published by the Parliament, so
 * there is no likeness, no named individual and no endorsement reading to
 * manage. What does carry over is the quote rule, absolutely: every `quote`
 * passed in is verbatim from Chapter 2 of the report. Sentences are used whole
 * or not at all — no stitching, no tidying, no paraphrase.
 *
 * CITED 31 August 2026. Every quote in the series has been matched to the
 * report's own footnote list and now carries its submission number on screen.
 * The scale is confirmed from the report landing page too: 700 submissions,
 * three public hearings.
 *
 * ONE OF THEM IS NOT A SUBMISSION, which is why `litMark` exists. Chapter 2
 * prints its lived-experience quotes in blocks introduced as "extracts from
 * various submissions", but footnote 6 of that block cites Committee Hansard —
 * a witness at the 29 June 2023 hearing, not a submitter. The report
 * contradicts itself; we do not get to pick the reading that suits the device.
 * PT03 therefore turns the lit mark off and states the scale plainly instead of
 * claiming the quote is one of the seven hundred.
 */

/**
 * 250 + 130 + 150 + 186, less the two transitions. The attribution runs into
 * the scale on a hard cut, so there are only two. Keep this in step with the
 * constants below — an earlier value of 604 was simply wrong and silently
 * truncated the end card off the back of every reel in the series.
 */
export const TESTIMONY_REEL_FRAMES = 704;

const QUOTE = 250;
const WHO = 130;
const SCALE = 150;
const END = 186;

const SUBMISSIONS = 700;
const COLS = 30;
const MARK = 26;

/** Beat 1. The submission, and nothing else on the page. */
const TheSubmission: React.FC<{ quote: string }> = ({ quote }) => {
  const frame = useReelFrame();
  const up = smooth((frame - 14) / 30);

  return (
    <AbsoluteFill name="The submission" style={{ backgroundColor: T.stone }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <g opacity={up}>
          <rect x={90} y={300} width={900} height={1320} rx={6} fill={T.paper} stroke={T.line} strokeWidth={3} />
          <text
            x={140}
            y={382}
            fontFamily={grotesk}
            fontWeight={600}
            fontSize={22}
            letterSpacing={5}
            fill={T.muted}
          >
            SUBMISSION
          </text>
          <rect x={140} y={404} width={800} height={2} fill={T.line} />
        </g>
      </svg>

      {/*
        The quote and the rest of the submission are one flex column, so the
        ruled lines are laid out *after* the quote however it wraps. The first
        cut put the lines at a fixed y and the longest submission ran straight
        through them — the same absolute-position bug the reels' own Copy stack
        exists to prevent.

        Size and line count step down with quote length so the whole block
        still clears the bottom of the page.
      */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 470,
          width: 800,
          display: "flex",
          flexDirection: "column",
          gap: 34,
        }}
      >
        <div
          style={{
            fontFamily: slab,
            fontWeight: 700,
            fontSize: quote.length > 150 ? 48 : quote.length > 90 ? 56 : 64,
            lineHeight: 1.24,
            color: T.ink,
            opacity: smooth((frame - 30) / 34),
          }}
        >
          &ldquo;{quote}&rdquo;
        </div>

        {/* These people did not write one sentence. The page should not look
            like they did. */}
        <div style={{ display: "flex", flexDirection: "column", gap: 25 }}>
          {Array.from(
            { length: quote.length > 150 ? 4 : quote.length > 90 ? 8 : 12 },
            (_, r) => (
              <div
                key={r}
                style={{
                  height: 9,
                  borderRadius: 4,
                  width: r % 4 === 3 ? 470 : 800,
                  backgroundColor: T.line,
                  opacity: smooth((frame - 64 - r * 4) / 26),
                }}
              />
            ),
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Beat 2. Who, to whom, when — and no name, because there isn't one. */
const Attribution: React.FC<{ source: string }> = ({ source }) => (
  <AbsoluteFill name="Attribution" style={{ backgroundColor: T.ink }}>
    <Payoff gap={26}>
      <Beat color={T.band} size={62}>
        {source}
      </Beat>
      <Sub at={22} color={T.paper} size={44}>
        Tabled November 2023.
      </Sub>
    </Payoff>
  </AbsoluteFill>
);

/** Beat 3. One of seven hundred — and the lit one is the one you just read. */
const OneOfSevenHundred: React.FC<{ beat: string; litMark: boolean }> = ({ beat, litMark }) => {
  const frame = useReelFrame();
  const shown = Math.max(0, Math.min(SUBMISSIONS, Math.floor((frame - 20) * 9)));
  const lit = litMark ? smooth((frame - 132) / 26) : 0;
  /** Deterministic, and nowhere near the middle. */
  const MINE = 418;

  return (
    <AbsoluteFill name="One of seven hundred" style={{ backgroundColor: T.ink }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {Array.from({ length: shown }, (_, i) => (
          <rect
            key={i}
            x={140 + (i % COLS) * MARK}
            y={980 + Math.floor(i / COLS) * MARK}
            width={11}
            height={11}
            rx={3}
            fill={litMark && i === MINE ? T.band : T.slate}
            opacity={litMark && i === MINE ? Math.max(0.5, lit) : 0.55 - lit * 0.25}
          />
        ))}
        {/* The one you just read, once everything else has stepped back. */}
        <circle
          cx={140 + (MINE % COLS) * MARK + 7}
          cy={980 + Math.floor(MINE / COLS) * MARK + 7}
          r={30}
          fill="none"
          stroke={T.band}
          strokeWidth={5}
          opacity={lit}
        />
      </svg>

      <Payoff gap={22}>
        <Beat color={T.paper} size={beat.length > 24 ? 68 : 84}>
          {beat}
        </Beat>
        <Sub at={140} color={T.band} size={46}>
          The committee held three public hearings and reported in November
          2023.
        </Sub>
      </Payoff>
    </AbsoluteFill>
  );
};

export const TestimonyReel: React.FC<{
  code: string;
  /** Verbatim. Whole sentences from the report, or not at all. */
  quote: string;
  source: string;
  closing: string;
  signature: string;
  /** Beat 3's headline. Override only where "one of seven hundred" is not true. */
  scaleBeat?: string;
  /** Whether beat 3 lights the reader's own mark. False for hearing evidence. */
  litMark?: boolean;
}> = ({
  code,
  quote,
  source,
  closing,
  signature,
  scaleBeat = "One of seven hundred.",
  litMark = true,
}) => (
  <AbsoluteFill name={`${code} testimony`} style={{ backgroundColor: T.stone }}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={QUOTE} name="The submission">
        <TheSubmission quote={quote} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={WHO} name="Attribution">
        <Attribution source={source} />
      </TransitionSeries.Sequence>
      {/* Hard cut. The scale should arrive without ceremony. */}
      <TransitionSeries.Sequence durationInFrames={SCALE} name="One of seven hundred">
        <OneOfSevenHundred beat={scaleBeat} litMark={litMark} />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 6 })}
      />
      <TransitionSeries.Sequence durationInFrames={END} name="End card">
        <ReelEnd code={code} line={closing} signature={signature} />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>
);
