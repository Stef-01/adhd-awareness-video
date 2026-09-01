import { grotesk, slab } from "../fonts";

// The ADHDme. lockup, rebuilt as live type so the scattered letters can fidget.
// `size` is the font-size of the "me" wordmark; the whole lockup is ~1.6x that
// wide and ~1.2x that tall.
export const Logo: React.FC<{
  size: number;
  inkColor: string;
  squareColor: string;
  jitter?: number;
  letterReveal?: number;
}> = ({ size, inkColor, squareColor, jitter = 0, letterReveal = 1 }) => {
  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "flex-end",
        paddingTop: size * 0.5,
      }}
    >
      <div
        style={{
          fontFamily: grotesk,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 0.72,
          letterSpacing: size * -0.025,
          color: inkColor,
        }}
      >
        me
      </div>
      <div
        style={{
          width: size * 0.159,
          height: size * 0.159,
          marginLeft: size * 0.075,
          backgroundColor: squareColor,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: size * 0.02,
          top: size * 0.235,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: size * 0.24,
          lineHeight: 1,
          color: inkColor,
          rotate: `${-15 + jitter * 6}deg`,
          opacity: letterReveal,
        }}
      >
        A
      </div>
      <div
        style={{
          position: "absolute",
          left: size * 0.41,
          top: size * 0.375,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: size * 0.24,
          lineHeight: 1,
          color: inkColor,
          rotate: `${-19 - jitter * 8}deg`,
          opacity: letterReveal,
        }}
      >
        D
      </div>
      <div
        style={{
          position: "absolute",
          left: size * 0.89,
          top: size * 0.225,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: size * 0.24,
          lineHeight: 1,
          color: inkColor,
          rotate: `${8 + jitter * 7}deg`,
          opacity: letterReveal,
        }}
      >
        H
      </div>
      <div
        style={{
          position: "absolute",
          left: size * 1.31,
          top: size * 0.355,
          fontFamily: slab,
          fontWeight: 700,
          fontSize: size * 0.24,
          lineHeight: 1,
          color: inkColor,
          rotate: `${22 - jitter * 9}deg`,
          opacity: letterReveal,
        }}
      >
        D
      </div>
    </div>
  );
};
