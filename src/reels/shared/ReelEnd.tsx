import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { grotesk } from "../../adhd/fonts";
import { Logo } from "../../adhd/graphics/Logo";
import { smooth } from "../../adhd/graphics/motion";
import { wayFor } from "./colorway";

// Standard reel end card.
//
// Positioning: ADHDme is a vetted list. Assessment and diagnosis are done by
// the listed clinicians, which is why the films' CTA reads "public good
// directory" and why nothing here claims to assess anyone. Note that some copy
// on adhdme.au itself is unreliable — the "ADHD care, start to finish, with
// one GP" line on the live site is not the real positioning. The slate is the
// source of truth for framing, not the site.
export const ReelEnd: React.FC<{
  line: string;
  code?: string;
  signature?: string;
  /**
   * Who to send this to. DM sends are the most heavily weighted distribution
   * signal there is — 3-5x a like — and naming the recipient is the cheapest
   * way to earn one. See docs/adhdme-performance-spec.md, rule S7.
   */
  send?: string;
}> = ({
  line,
  code = "",
  signature = "If this was you, you are not the only one.",
  send,
}) => {
  const frame = useCurrentFrame();
  const w = wayFor(code, 3);
  const jitter = Math.sin(frame * 0.24) * smooth(frame / 30);

  return (
    <AbsoluteFill
      name="End card"
      style={{
        backgroundColor: w.base,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        paddingLeft: 100,
        paddingRight: 100,
        gap: 40,
      }}
    >
      <Interactive.Div
        name="Closing line"
        style={{
          maxWidth: 900,
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: w.ink,
          opacity: interpolate(frame, [0, 18], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          translate: interpolate(frame, [0, 30], ["0px 30px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {line}
      </Interactive.Div>

      <Interactive.Div
        name="Signature"
        style={{
          maxWidth: 780,
          marginTop: -14,
          fontFamily: grotesk,
          fontWeight: 500,
          fontStyle: "italic",
          fontSize: 46,
          lineHeight: 1.28,
          color: w.accent,
          opacity: interpolate(frame, [14, 40], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        {signature}
      </Interactive.Div>

      {send ? (
        <Interactive.Div
          name="Send line"
          style={{
            maxWidth: 820,
            marginTop: 6,
            fontFamily: grotesk,
            fontWeight: 700,
            fontSize: 40,
            lineHeight: 1.2,
            color: w.ink,
            opacity: interpolate(frame, [26, 50], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {send}
        </Interactive.Div>
      ) : null}

      <Interactive.Div
        name="Resource pill"
        style={{
          backgroundColor: w.ink,
          color: w.base,
          fontFamily: grotesk,
          fontWeight: 700,
          fontSize: 62,
          paddingTop: 30,
          paddingBottom: 30,
          paddingLeft: 52,
          paddingRight: 52,
          borderRadius: 72,
          opacity: interpolate(frame, [34, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [34, 64], [0.86, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.46, 0.64, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        www.adhdme.au
      </Interactive.Div>

      <Interactive.Div
        name="Logo lockup"
        style={{
          display: "flex",
          marginTop: 20,
          opacity: interpolate(frame, [54, 74], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [54, 84], [0.86, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <Logo size={300} inkColor={w.ink} squareColor={w.accent} jitter={jitter} />
      </Interactive.Div>

    </AbsoluteFill>
  );
};
