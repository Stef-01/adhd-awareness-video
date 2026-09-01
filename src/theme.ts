/**
 * ADHDme. brand tokens — measured from https://www.adhdme.au/ on 30 Aug 2026.
 *
 * Every value below was read off the live stylesheet
 * (`/_next/static/css/5400f26ffe5092b5.css`, authored custom properties) or off
 * the inline hero artwork, not eyeballed from a screenshot. The CSS variable it
 * came from is named next to each one. Derived values are marked `derived` and
 * exist only where the site has no token at that step of the ramp.
 *
 * This replaces the old three-hex campaign palette
 * (yellow #F2C718 / ink #1A1A1A / orange #E8492A).
 */

export const T = {
  // Surfaces --------------------------------------------------------------
  paper: "#FBFAF7", // --paper      page ground
  soft: "#F7EFE3", // --accent-soft warm wash
  tint: "#E9D6B4", // --accent-tint warm sand — the campaign's light ground
  stone: "#EEECE5", // --stone
  line: "#DFDDD6", // --line        hairline

  // Ink -------------------------------------------------------------------
  ink: "#191A17", // --ink / --ground
  sInk: "#1F221C", // --s-ink       panel one step off ink
  panel: "#24251F", // derived       raised panel on ink
  scrim: "#100C09", // hero scrim    the blackest black on the site

  // Warm ramp -------------------------------------------------------------
  glow: "#F2A659", // --hero-glow
  band: "#E0A458", // --on-band     amber that carries text on dark ground
  mid: "#B98436", // --accent-mid
  orange: "#DB772F", // --hero-orange-deep
  ember: "#B0632C", // hero art, middle hill — the campaign's hot ground
  bronze: "#8A5A16", // --accent      the brand's action colour
  deep: "#6D3F1F", // hero art, back hill

  // Neutrals --------------------------------------------------------------
  axis: "#C3C2B7", // --chart-axis
  grey: "#898781", // --chart-tick
  muted: "#696B65", // --muted
  slate: "#52514E", // --chart-end-label

  // The secondary theme's neutrals ------------------------------------------
  // adhdme.au also has an `--s-*` set. Its neutrals are useful; its claret and
  // rose accents (--s-accent #8B263E, --s-accent-soft #F3E2E6) were tried as
  // colourways on 30 Aug 2026 and rejected — the pink read badly against the
  // rest of the system. Deliberately not re-exported, so nobody reaches for
  // them again by accident.
  sPaper: "#F7F3EA", // --s-paper       (sInk is declared with the other inks above)
  sMuted: "#63665D", // --s-muted
  sLine: "#E0DDD2", // --s-line

  // Cool ---------------------------------------------------------------------
  // The site's hero artwork has blue hills at #6F89C3 / #5C78B6. Taken literally
  // they were wrong here: chroma 90 against a palette whose warm tones sit at 53
  // (tint) fought everything, and the cornflower landed at 1.03 against ember —
  // a flat cut between two grounds. These are the same hue pulled toward petrol
  // and desaturated to chroma 40, which sits with the bronzes and, as a bonus,
  // clears AA-body for light type instead of only AA-large.
  blue: "#6E8E96", // lighter partner — an accent on the dark ground (4.97 on ink)
  blueDeep: "#3E5A66", // the cool ground. paper 7.04 · tint 5.16 · band 3.36
  blueInk: "#23383F", // recessed detail — unlit indicators, things not yet on
  blueMist: "#8FA8B0", // the quiet tone on a blue ground (2.94)
  bluePanel: "#334E59", // raised panel (1.20)

  // Green ---------------------------------------------------------------------
  // Added 1 Sep 2026 for the pattern-card device (docs/adhdme-reel-slate-4.md).
  // The recon's highest-sending post pairs a red "what this looks like" panel
  // with a green "what helps" panel, and we had no green at all.
  //
  // Derived the same way the blues were: pulled off pure green toward sage and
  // held to a low chroma so it sits with the bronzes instead of shouting over
  // them. A saturated green next to ember would read as a traffic light, which
  // is the one thing these panels must not look like — the ✗ panel is not a
  // warning, it is a description.
  //
  // The two washes are only ~1.1 against stone, which is deliberate and is why
  // PatternCard strokes them. They separate by hue, not by luminance, exactly as
  // the panels in the recon do against white.
  sage: "#8FA88C", // light green for the dark ground (6.78 on ink)
  sageDeep: "#4E6650", // the green that carries text on a light ground
  sageWash: "#DCE8D8", // the ✓ panel ground (sageDeep on it, 4.96)
  emberWash: "#F3DFD0", // the ✗ panel ground (deep on it, 6.84)
} as const;

/**
 * Contrast, measured (WCAG 2.1) — the pairs the reels actually rely on.
 * Reel type is 44–100px, so AA-large (3.0) is the operative floor; captions
 * and disclaimers are held to AA-body (4.5).
 *
 *   ink   on tint    12.3    paper on ink      16.8    tint  on ink   12.3
 *   deep  on tint     6.2    band  on ink       8.6    grey  on ink    4.9
 *   bronze on tint    4.1    ember on ink       3.9    paper on ember  4.3
 *   ember on tint     3.2    soft  on ember     3.9    ink   on ember  3.9
 */
