// The ADHDme. logo: ADHD over "me", with the butterfly. The paths are the site's
// (assets/brand/logo.svg in Stef-01/revamped-adhd.me), so change them there first.
// `size` keeps the old lockup's scale: the logo is 1.7x that wide and 0.89x that tall,
// with a little room above it.
// `jitter` flutters the butterfly; `letterReveal` fades in "ADHD".
export const Logo: React.FC<{
  size: number;
  inkColor: string;
  squareColor: string;
  jitter?: number;
  letterReveal?: number;
}> = ({ size, inkColor, squareColor, jitter = 0, letterReveal = 1 }) => {
  return (
    <svg viewBox="0 0 191 100" width={size * 1.7} height={size * 0.89} style={{ marginTop: size * 0.2, overflow: "visible" }}>
      <path
        fill={inkColor}
        fillRule="evenodd"
        opacity={letterReveal}
        transform="translate(8 4)"
        d="M0 21L9 0H13L22 21H17L15 16H7L5 21ZM8 12H14L11 5ZM29 0H37C52 0 52 21 37 21H29ZM33 4V17H37C46 17 46 4 37 4ZM56 0H60V8H70V0H74V21H70V12H60V21H56ZM83 0H91C106 0 106 21 91 21H83ZM87 4V17H91C100 17 100 4 91 4Z"
      />
      <g fill={inkColor} transform="translate(2 36)">
        <path d="M0 54 11 17Q16 5 7 11Q2 12 8 6C17 -3 39 -4 34 17C44 -4 73 -6 68 17C79 -6 109 -5 101 17L93 42C91 51 98 50 104 38L106 42C101 61 74 66 71 51C69 44 78 25 80 16C82 6 68 11 62 31L54 56Q53 59 50 59H36Q33 59 35 53L46 16C48 6 34 11 28 31L20 56Q19 59 16 59H3Q-1 59 0 54Z" />
        <path
          fillRule="evenodd"
          transform="translate(104 0)"
          d="M23 32C21 55 42 52 51 37Q54 34 53 40C47 62 2 70 0 43C-2 21 17 0 37 0C69 0 60 33 23 32ZM24 26C44 24 47 1 38 5Q29 9 24 26Z"
        />
      </g>
      <path
        fill={squareColor}
        fillRule="evenodd"
        transform={`translate(170 25) rotate(${jitter * 7}) scale(3.0556) translate(-7.22 -7.66) rotate(-24 8 8) translate(8 0) scale(${1 - Math.abs(jitter) * 0.12} 1) translate(-8 0)`}
        d="M8 7.45C6.94 4.42 4 2.57 3.02 4.19 2.02 5.73 3.57 8.21 6.05 8.74 2.54 11.47 6.42 14.95 8 10.02 9.58 14.95 13.46 11.47 9.95 8.74 12.43 8.21 13.98 5.73 12.98 4.19 12 2.57 9.06 4.42 8 7.45Z"
      />
    </svg>
  );
};
