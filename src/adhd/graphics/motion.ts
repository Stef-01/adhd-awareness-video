// Shared easing for the procedural (non-keyframed) figure motion.

// Eases a 0..1 ramp at both ends so nothing starts or stops abruptly.
export const smooth = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};

// Fades a looping 0..1 progress in at the start and out at the end, so the
// wrap point is never visible as a pop.
export const loopFade = (t: number, edge = 0.12) =>
  smooth(t / edge) * smooth((1 - t) / edge);
