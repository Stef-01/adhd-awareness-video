import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { grotesk } from "../../adhd/fonts";
import { SPEED } from "./tempo";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

/** Reel headline. `at` is in authored (pre-speed-up) frames. */
export const Headline: React.FC<{
  children: React.ReactNode;
  color: string;
  at?: number;
  top?: number;
  size?: number;
  out?: number;
}> = ({ children, color, at = 0, top = 250, size = 100, out }) => {
  const frame = useCurrentFrame() * SPEED;
  return (
    <Interactive.Div
      name="Headline"
      style={{
        position: "absolute",
        left: 90,
        top,
        maxWidth: 780,
        fontFamily: grotesk,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 0.99,
        letterSpacing: -4,
        color,
        opacity: out
          ? interpolate(frame, [at, at + 18, out, out + 20], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: [EASE, Easing.linear, EASE],
            })
          : interpolate(frame, [at, at + 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE,
            }),
        translate: interpolate(frame, [at, at + 30], ["0px 28px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE,
        }),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

/** Supporting line under a headline. */
export const Sub: React.FC<{
  children: React.ReactNode;
  color: string;
  at?: number;
  top?: number;
  size?: number;
}> = ({ children, color, at = 40, top = 600, size = 54 }) => {
  const frame = useCurrentFrame() * SPEED;
  return (
    <Interactive.Div
      name="Sub"
      style={{
        position: "absolute",
        left: 90,
        top,
        maxWidth: 780,
        fontFamily: grotesk,
        fontWeight: 500,
        fontSize: size,
        lineHeight: 1.26,
        color,
        opacity: interpolate(frame, [at, at + 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE,
        }),
        translate: interpolate(frame, [at, at + 34], ["0px 24px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE,
        }),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

/**
 * The intimate aside. Lighter, smaller, italic — the line a person would only
 * half-say. Use it for the private feeling, never for the argument.
 */
export const Whisper: React.FC<{
  children: React.ReactNode;
  color: string;
  at?: number;
  top?: number;
  size?: number;
}> = ({ children, color, at = 60, top = 760, size = 50 }) => {
  const frame = useCurrentFrame() * SPEED;
  return (
    <Interactive.Div
      name="Whisper"
      style={{
        position: "absolute",
        left: 90,
        top,
        maxWidth: 760,
        fontFamily: grotesk,
        fontWeight: 400,
        fontStyle: "italic",
        fontSize: size,
        lineHeight: 1.34,
        color,
        opacity: interpolate(frame, [at, at + 34], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE,
        }),
      }}
    >
      {children}
    </Interactive.Div>
  );
};
