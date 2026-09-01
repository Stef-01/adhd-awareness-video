import { Easing, Interactive, interpolate } from "remotion";
import { grotesk } from "../../adhd/fonts";
import { useReelFrame } from "./tempo";

/**
 * The copy stack.
 *
 * Every overlap bug in this build came from the same habit: placing a headline
 * at an absolute `top`, guessing it would wrap to three lines, and putting the
 * next line at a `top` that assumed three. When it wrapped to four they
 * collided. D04, K05, V01, U05 and B02 all failed this way, and each was found
 * by rendering a frame and squinting at it.
 *
 * Absolute positioning is the bug. This is a flex column: the sub cannot land on
 * the beat because it is laid out after it, whatever the wrap does. Reach for
 * absolute placement only when a line genuinely has to sit somewhere specific,
 * and then expect `scripts/layout-audit.mjs` to check it.
 *
 *   <Copy>
 *     <Beat color={T.paper}>Halfway down, you stopped reading about them.</Beat>
 *     <Sub at={96} color={T.band}>Every answer was about you.</Sub>
 *   </Copy>
 */

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/** Where copy starts, and where the artefact zone begins beneath it. */
export const COPY_TOP = 246;
export const ARTEFACT_TOP = 1020;
export const GUTTER = 90;
export const COPY_WIDTH = 830;

const rise = (frame: number, at: number, over: number, px: number) => ({
  opacity: interpolate(frame, [at, at + over], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  }),
  translate: interpolate(frame, [at, at + over + 12], [`0px ${px}px`, "0px 0px"], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  }),
});

/**
 * The container. Lines flow downward with a fixed gap, so nothing can land on
 * anything else no matter how the text wraps.
 */
export const Copy: React.FC<{
  children: React.ReactNode;
  top?: number;
  gap?: number;
  width?: number;
}> = ({ children, top = COPY_TOP, gap = 30, width = COPY_WIDTH }) => (
  <div
    style={{
      position: "absolute",
      left: GUTTER,
      top,
      width,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap,
    }}
  >
    {children}
  </div>
);

/**
 * The hook. One per reel, and it should be the first thing on screen.
 *
 * `hard` makes it literally the first thing on screen: no fade, no rise, fully
 * legible at frame 0. Reels autoplay muted and the opening second is the only
 * one most viewers give you, so spending it on an 18-frame fade-in is spending
 * the most valuable moment of the reel on nothing. See docs/adhdme-performance-spec.md,
 * rule S1. It defaults to false so none of the built library shifts under us.
 */
export const Beat: React.FC<{
  children: React.ReactNode;
  color: string;
  at?: number;
  size?: number;
  hard?: boolean;
}> = ({ children, color, at = 0, size = 92, hard = false }) => {
  const frame = useReelFrame();
  const motion = hard ? { opacity: 1 } : rise(frame, at, 18, 26);
  return (
    <Interactive.Div
      name="Beat"
      style={{
        fontFamily: grotesk,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.0,
        letterSpacing: -3,
        color,
        ...motion,
      }}
    >
      {children}
    </Interactive.Div>
  );
};

/** The line that turns the reel. Louder than a Sub, quieter than the Beat. */
export const Turn: React.FC<{
  children: React.ReactNode;
  color: string;
  at?: number;
  size?: number;
}> = ({ children, color, at = 0, size = 62 }) => {
  const frame = useReelFrame();
  return (
    <Interactive.Div
      name="Turn"
      style={{
        fontFamily: grotesk,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.14,
        letterSpacing: -2,
        color,
        ...rise(frame, at, 24, 22),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

/** The quiet line. Explanation, attribution, the caveat. */
export const Sub: React.FC<{
  children: React.ReactNode;
  color: string;
  at?: number;
  size?: number;
}> = ({ children, color, at = 0, size = 50 }) => {
  const frame = useReelFrame();
  return (
    <Interactive.Div
      name="Sub"
      style={{
        fontFamily: grotesk,
        fontWeight: 500,
        fontSize: size,
        lineHeight: 1.26,
        color,
        ...rise(frame, at, 24, 20),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

/**
 * The payoff card — a scene that is only type, vertically centred, no artefact.
 * Used for the last beat of most reels, where absolute placement was never
 * needed in the first place.
 */
export const Payoff: React.FC<{
  children: React.ReactNode;
  gap?: number;
}> = ({ children, gap = 34 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-start",
      paddingLeft: GUTTER,
      paddingRight: GUTTER,
      gap,
    }}
  >
    {children}
  </div>
);
