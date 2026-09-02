// Renders compositions and files them onto the Desktop with consistent names.
//   node scripts/publish.mjs            -> render anything missing
//   node scripts/publish.mjs --all      -> re-render everything
//   node scripts/publish.mjs A01 B04    -> render just these codes
import { execSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  statSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";

// Renders land on the Desktop by default, which is where they have always gone.
// macOS can revoke that at any time though — the Desktop is TCC-protected, and
// when access lapses Remotion fails with a bare EPERM on its final rename, which
// looks like a renderer bug and is not one. Override the destination rather than
// fight it:
//   ADHDME_OUT=out/library node scripts/publish.mjs
const DEST = process.env.ADHDME_OUT
  ? resolve(process.env.ADHDME_OUT)
  : join(homedir(), "Desktop", "ADHDme-video");
const SERIES = {
  A: "recognition",
  B: "reframe",
  C: "myth-busting",
  D: "the-missed-ones",
  E: "how-it-works",
  F: "parents",
  G: "after-diagnosis",
  O: "work-and-money",
  P: "school-and-study",
  Q: "body-and-health",
  T: "parenting",
  U: "identity",
  R: "formats",
  W: "the-wheel",
  H: "culture",
  I: "wellbeing",
  J: "emotional-labour",
  K: "relationships",
  L: "equity",
  M: "audhd",
  N: "take-charge",
  V: "australian-access",
  S: "the-science",
  X: "said-it-out-loud",
  Y: "the-edge",
  Z: "right-now",
  // Two-character codes, looked up before the single-letter ones. A-Z were
  // all spoken for by the time this series existed.
  PT: "parliamentary-testimony",
  // Slate 2 — see docs/adhdme-reel-slate-2.md. Perishable by design; every
  // reel in these three carries a review-by date in its doc comment.
  RS: "the-evidence-desk",
  PC: "on-screen",
  TR: "the-feed",
  // Send cuts — 8-12s, built for DM shares. See docs/adhdme-performance-spec.md.
  SC: "send-cuts",
  // Slate 4 — see docs/adhdme-reel-slate-4.md.
  AD: "advocacy",
  CM: "in-common",
  LE: "lived-evidence",
  SV: "the-submissions",
  RF: "the-reform",
  // Slate 5 — see docs/adhdme-reel-slate-5.md.
  SA: "simple-advocacy",
};

const FILMS = [
  { id: "AdhdAwareness", code: "FILM-01", slug: "signs-of-adhd-in-children", secs: 60, cover: 250 },
  { id: "AdhdAdult", code: "FILM-02", slug: "adult-adhd-twice-exceptional", secs: 75, cover: 420 },
  { id: "AdhdReel", code: "FILM-03", slug: "outreach-do-you-recognise-this", secs: 45, cover: 110 },
  { id: "AdhdGp", code: "FILM-04", slug: "why-adhd-literate-care-matters", secs: 60, cover: 130 },
  // The journey. Cover frame 2480 is the tailoring: her own words as the filter,
  // the listings underneath, and the one price on the one she opened.
  { id: "AdhdNgo", code: "FILM-05", slug: "for-ngos-what-adhdme-does", secs: 120, cover: 2180 },
];

const REELS = [
  { id: "R-A01-Reheat", code: "A01", slug: "the-fourth-reheat", secs: 17, cover: 100 },
  { id: "R-A03-ReplyLater", code: "A03", slug: "you-wrote-it-in-your-head", secs: 20, cover: 110 },
  { id: "R-I04-HabitStack", code: "I04", slug: "cant-habit-stack-out-of-it", secs: 19, cover: 118 },
  { id: "R-J03-Sorry", code: "J03", slug: "the-pre-emptive-sorry", secs: 19, cover: 118 },
  { id: "R-Q01-FourForty", code: "Q01", slug: "its-440-and-everything-is-annoying", secs: 22, cover: 150 },
  { id: "R-U04-TheKid", code: "U06", slug: "the-kid-who-kept-getting-told-off", secs: 22, cover: 300 },
  { id: "R-R20-Unread", code: "R20", slug: "twelve-thousand-unread", secs: 22, cover: 150 },
  { id: "R-R27-Subscriptions", code: "R27", slug: "five-things-youre-still-paying-for", secs: 23, cover: 150 },
  { id: "R-R17-Notes", code: "R17", slug: "four-hundred-and-twelve-notes", secs: 22, cover: 150 },
  { id: "R-R52-DoomPile", code: "R52", slug: "the-chair", secs: 23, cover: 150 },
  { id: "R-R23-Predictive", code: "R23", slug: "your-keyboards-top-three", secs: 22, cover: 140 },
  { id: "R-R34-Review", code: "R34", slug: "five-performance-reviews", secs: 23, cover: 150 },
  { id: "R-R12-Wrapped2026", code: "R12", slug: "your-2026-wrapped", secs: 22, cover: 150 },
  { id: "R-R32-Terms", code: "R32", slug: "terms-of-staying-undiagnosed", secs: 23, cover: 280 },
  { id: "R-R48-FiveGuesses", code: "R48", slug: "five-guesses", secs: 23, cover: 300 },
  { id: "R-R07-WheelParent", code: "R07", slug: "spin-the-wheel-school-run", secs: 23, cover: 260 },
  { id: "R-R08-WheelWork", code: "R08", slug: "spin-the-wheel-work", secs: 23, cover: 260 },
  { id: "R-R09-WheelWomen", code: "R09", slug: "spin-the-wheel-appointments", secs: 23, cover: 260 },
  { id: "R-R11-WheelGood", code: "R11", slug: "spin-the-wheel-the-good-one", secs: 23, cover: 260 },
  { id: "R-R24-Reviews", code: "R05", slug: "your-reviews-are-in", secs: 24, cover: 240 },
  { id: "R-R52-Fridge", code: "R06", slug: "the-mouldy-fridge", secs: 23, cover: 150 },
  { id: "R-W01-Wheel", code: "W01", slug: "spin-the-wheel", secs: 23, cover: 260 },
  { id: "R-U04-Wrapped", code: "U04", slug: "your-1998-wrapped", secs: 22, cover: 150 },
  { id: "R-A06-Search", code: "A06", slug: "the-2am-search-history", secs: 23, cover: 300 },
  { id: "R-I06-Forecast", code: "I06", slug: "todays-executive-function-forecast", secs: 22, cover: 150 },
  { id: "R-O07-AdhdTax", code: "O07", slug: "the-adhd-tax", secs: 20, cover: 140 },
  { id: "R-P01-SmartKid", code: "P01", slug: "the-smart-kid-who-couldnt-study", secs: 20, cover: 140 },
  { id: "R-T02-Temper", code: "T02", slug: "the-temper-you-hate", secs: 20, cover: 150 },
  { id: "R-U01-WhoAmI", code: "U01", slug: "who-am-i-without-the-coping", secs: 20, cover: 220 },
  { id: "R-G01-Grief", code: "G01", slug: "the-grief-nobody-mentions", secs: 21, cover: 260 },
  { id: "R-O01-ThreeYears", code: "O01", slug: "three-years-then-the-wall", secs: 20, cover: 130 },
  { id: "R-O02-Interview", code: "O02", slug: "brilliant-in-the-interview", secs: 21, cover: 130 },
  { id: "R-T03-Mirror", code: "T03", slug: "your-childs-assessment-is-a-mirror", secs: 21, cover: 240 },
  { id: "R-C04-OnlineReal", code: "C04", slug: "online-assessment-is-real", secs: 22, cover: 250 },
  { id: "R-E02-WhyThree", code: "E02", slug: "why-two-or-three-consults", secs: 21, cover: 130 },
  { id: "R-B03-Drawer", code: "B03", slug: "out-of-sight-genuinely-gone", secs: 20, cover: 130 },
  { id: "R-C03-Overdiagnosed", code: "C03", slug: "its-overdiagnosed", secs: 20, cover: 240 },
  { id: "R-I02-Sleep", code: "I02", slug: "sleep-is-not-discipline", secs: 19, cover: 118 },
  { id: "R-N05-DesignTheRoom", code: "N05", slug: "design-the-room", secs: 20, cover: 110 },
  { id: "R-N01-MoreThanAWord", code: "N01", slug: "more-than-a-word", secs: 20, cover: 200 },
  { id: "R-N03-Externalise", code: "N03", slug: "externalise-everything", secs: 20, cover: 220 },
  { id: "R-N08-StopDoing", code: "N08", slug: "what-you-get-to-stop", secs: 21, cover: 100 },
  { id: "R-M01-Both", code: "M01", slug: "some-people-are-both", secs: 19, cover: 118 },
  { id: "R-A02-Tabs", code: "A02", slug: "forty-one-tabs", secs: 17, cover: 112 },
  { id: "R-B01-Activation", code: "B01", slug: "it-isnt-laziness", secs: 19, cover: 112 },
  { id: "R-B04-Rest", code: "B04", slug: "why-rest-doesnt-work", secs: 20, cover: 112 },
  { id: "R-C01-Narcolepsy", code: "C01", slug: "everyones-a-bit-adhd", secs: 17, cover: 88 },
  { id: "R-H05-PraisedThenPunished", code: "H05", slug: "praised-then-punished", secs: 21, cover: 140 },
  { id: "R-K05-TwoOfYou", code: "K05", slug: "two-of-you-in-one-house", secs: 21, cover: 130 },
  { id: "R-N04-BodyDoubling", code: "N04", slug: "body-doubling", secs: 20, cover: 110 },
  { id: "R-O03-AdminCliff", code: "O03", slug: "the-admin-cliff", secs: 21, cover: 150 },
  { id: "R-T01-SchoolMorning", code: "T01", slug: "parenting-with-an-undiagnosed-brain", secs: 21, cover: 130 },
  { id: "R-U03-TellingYourParents", code: "U03", slug: "telling-your-parents", secs: 20, cover: 100 },
  { id: "R-S03-NotInTheCriteria", code: "S03", slug: "bigger-than-working-memory", secs: 20, cover: 210 },
  { id: "R-S14-EmptyShelf", code: "S14", slug: "nobody-funded-the-question", secs: 23, cover: 120 },
  { id: "R-Y10-SmallestStep", code: "Y10", slug: "the-first-physical-movement", secs: 18, cover: 110 },
  { id: "R-S01-TheBirthday", code: "S01", slug: "your-birthday-changes-your-odds", secs: 21, cover: 170 },
  { id: "R-Y09-TheSpinner", code: "Y09", slug: "movement-helps-the-spinner-doesnt", secs: 22, cover: 150 },
  { id: "R-O04-TellingWork", code: "O04", slug: "telling-work", secs: 19, cover: 150 },
  { id: "R-I05-Scaffolding", code: "I05", slug: "scaffolding-sold-as-a-cure", secs: 19, cover: 120 },
  { id: "R-Z02-OneOfFifteen", code: "Z02", slug: "one-out-of-fifteen", secs: 22, cover: 200 },
  { id: "R-U05-NotABit", code: "U05", slug: "not-a-bit-anything", secs: 16, cover: 130 },
  { id: "R-Q02-TheSignals", code: "Q02", slug: "you-do-not-notice-the-signals", secs: 17, cover: 130 },
  { id: "R-S11-TheClipboard", code: "S11", slug: "who-was-holding-the-clipboard", secs: 17, cover: 150 },
  { id: "R-S04-Evaporated", code: "S04", slug: "the-biomarker-that-evaporated", secs: 20, cover: 60 },
  { id: "R-S07-SmallerNow", code: "S07", slug: "smaller-now-beats-bigger-later", secs: 17, cover: 150 },
  { id: "R-Z06-NobodyWasChecking", code: "Z06", slug: "nobody-was-checking", secs: 19, cover: 190 },
  { id: "R-Q03-SixCoffees", code: "Q03", slug: "six-coffees-is-a-strategy", secs: 16, cover: 150 },
  { id: "R-X20-TheAges", code: "X20", slug: "the-ages", secs: 22, cover: 230 },
  { id: "R-K04-TheDrift", code: "K04", slug: "the-friendship-you-let-drift", secs: 19, cover: 200 },
  { id: "R-J05-YoureALot", code: "J05", slug: "youre-too-much", secs: 21, cover: 60 },
  { id: "R-A05-OnFire", code: "A05", slug: "only-when-its-on-fire", secs: 21, cover: 140 },
  { id: "R-V01-TheWait", code: "V01", slug: "the-wait-honestly", secs: 20, cover: 130 },
  { id: "R-V02-Postcode", code: "V02", slug: "postcode-should-not-decide", secs: 21, cover: 130 },
  { id: "R-V03-Medicare", code: "V03", slug: "what-medicare-actually-does", secs: 21, cover: 140 },
  { id: "R-V04-RightsAtWork", code: "V04", slug: "your-rights-at-work", secs: 21, cover: 150 },
  { id: "R-V05-TheInquiry", code: "V05", slug: "what-the-inquiry-found", secs: 20, cover: 130 },
  { id: "R-A04-ElevenPm", code: "A04", slug: "the-11pm-switch", secs: 20, cover: 150 },
  { id: "R-B02-Scaffolding", code: "B02", slug: "you-didnt-grow-out-of-it", secs: 21, cover: 130 },
  { id: "R-J06-ThreeAmReplay", code: "J06", slug: "the-3am-replay", secs: 21, cover: 120 },
  { id: "R-K03-NotBecauseYouDontCare", code: "K03", slug: "you-didnt-forget-because-you-dont-care", secs: 21, cover: 130 },
  { id: "R-U02-NotTheVideos", code: "U02", slug: "the-internets-adhd-is-not-yours", secs: 19, cover: 110 },
  { id: "R-D01-Daydreaming", code: "D01", slug: "it-looked-like-daydreaming", secs: 20, cover: 120 },
  { id: "R-D03-LutealWeek", code: "D03", slug: "the-week-before-your-period", secs: 22, cover: 150 },
  { id: "R-D02-Words", code: "D02", slug: "the-words-they-used-instead", secs: 16, cover: 150 },
  { id: "R-D04-Recognise", code: "D04", slug: "diagnosed-after-your-child", secs: 19, cover: 76 },
  { id: "R-D05-Perimenopause", code: "D05", slug: "the-second-missed-window", secs: 20, cover: 110 },
  { id: "R-D06-WatchingBoys", code: "D06", slug: "the-checklist-was-written-watching-boys", secs: 21, cover: 130 },
  { id: "R-D07-NobodyFundedIt", code: "D07", slug: "why-nobody-has-studied-this", secs: 24, cover: 150 },
  { id: "R-D08-ThreeMonths", code: "D08", slug: "three-months-of-notes", secs: 22, cover: 92 },
  { id: "R-D09-Hormonal", code: "D09", slug: "youre-probably-just-hormonal", secs: 19, cover: 100 },
  { id: "R-K02-WhyAsk", code: "K02", slug: "why-do-i-have-to-ask", secs: 20, cover: 196 },
  { id: "R-D11-Skincare", code: "D11", slug: "twelve-products-none-finished", secs: 29, cover: 120 },
  { id: "R-E01-WhatWeDo", code: "E01", slug: "what-adhdme-does", secs: 25, cover: 92 },
  { id: "R-H02-Planners", code: "H02", slug: "nine-planners", secs: 17, cover: 106 },
  { id: "R-J01-SecondLoad", code: "J01", slug: "the-second-mental-load", secs: 19, cover: 112 },
  { id: "R-J02-Rejection", code: "J02", slug: "rejection-sensitivity", secs: 19, cover: 96 },
  { id: "R-K01-Manager", code: "K01", slug: "when-your-partner-becomes-your-manager", secs: 20, cover: 112 },
  { id: "R-L01-Luxury", code: "L01", slug: "diagnosis-shouldnt-be-a-luxury", secs: 20, cover: 112 },
  { id: "R-H03-Trending", code: "H03", slug: "adhd-is-not-trending", secs: 18, cover: 100 },
  { id: "R-J04-Battery", code: "J04", slug: "the-energy-nobody-sees", secs: 19, cover: 100 },
  { id: "R-L04-Receipt", code: "L04", slug: "the-bill-you-already-pay", secs: 18, cover: 118 },
  { id: "R-M02-TugOfWar", code: "M02", slug: "the-audhd-tug-of-war", secs: 20, cover: 300 },
  { id: "R-M05-Masking", code: "M05", slug: "why-audhd-gets-missed", secs: 19, cover: 100 },

  // Built 31 August 2026 — the batch that closed C, E, F, H, I, L, M, N, O, P,
  // Q, T and the whole of Series S. Cover frames are the "late" check frame for
  // each reel, i.e. the one where the artefact is fully assembled.
  { id: "R-C02-Degree", code: "C02", slug: "the-degree-and-the-margins", secs: 18, cover: 224 },
  { id: "R-E03-TheRoom", code: "E03", slug: "in-person-or-online-you-pick", secs: 19, cover: 226 },
  { id: "R-E05-Reviews", code: "E05", slug: "what-the-three-month-reviews-are-for", secs: 21, cover: 236 },
  { id: "R-F01-Classroom", code: "F01", slug: "one-or-two-in-every-classroom", secs: 19, cover: 231 },
  { id: "R-F02-UnderEighteen", code: "F02", slug: "under-18-and-what-we-dont-do", secs: 19, cover: 241 },
  { id: "R-H01-QuirkySidekick", code: "H01", slug: "the-quirky-sidekick-problem", secs: 22, cover: 337 },
  { id: "R-H04-Asking", code: "H04", slug: "everyone-is-asking-lately", secs: 19, cover: 141 },
  { id: "R-I01-Meditating", code: "I01", slug: "have-you-tried-meditating", secs: 19, cover: 231 },
  { id: "R-I03-Movement", code: "I03", slug: "movement-honestly", secs: 19, cover: 230 },
  { id: "R-L02-Postcode", code: "L02", slug: "your-postcode-should-not-decide", secs: 20, cover: 236 },
  { id: "R-L03-TwoGates", code: "L03", slug: "who-got-diagnosed-in-1995", secs: 19, cover: 241 },
  { id: "R-M03-Overshadowed", code: "M03", slug: "assessed-for-one-never-the-other", secs: 20, cover: 248 },
  { id: "R-M04-Burnout", code: "M04", slug: "audhd-burnout", secs: 20, cover: 149 },
  { id: "R-N02-Strategies", code: "N02", slug: "strategies-not-just-a-script", secs: 19, cover: 242 },
  { id: "R-N06-TellingSomeone", code: "N06", slug: "telling-someone", secs: 19, cover: 241 },
  { id: "R-N07-TheWall", code: "N07", slug: "the-first-thing-you-notice", secs: 22, cover: 187 },
  { id: "R-O05-Adjustments", code: "O05", slug: "what-you-are-allowed-to-ask-for", secs: 20, cover: 244 },
  { id: "R-O06-Undercharge", code: "O06", slug: "why-you-undercharge", secs: 20, cover: 250 },
  { id: "R-P02-NightBefore", code: "P02", slug: "only-the-night-before", secs: 21, cover: 281 },
  { id: "R-P03-BackToStudy", code: "P03", slug: "going-back-to-study", secs: 19, cover: 241 },
  { id: "R-P04-AccessPlan", code: "P04", slug: "what-an-access-plan-gets-you", secs: 21, cover: 276 },
  { id: "R-Q04-TheNoise", code: "Q04", slug: "the-honest-alcohol-question", secs: 20, cover: 138 },
  { id: "R-Q05-ThreeLetters", code: "Q05", slug: "the-bendy-connection", secs: 19, cover: 241 },
  { id: "R-T04-BreakingTheChain", code: "T04", slug: "breaking-the-chain", secs: 20, cover: 246 },
  { id: "R-S02-TheExperiment", code: "S02", slug: "the-1978-experiment", secs: 20, cover: 158 },
  { id: "R-S05-TwoLines", code: "S05", slug: "not-more-common-more-noticed", secs: 20, cover: 250 },
  { id: "R-S06-Incentive", code: "S06", slug: "the-deficit-that-disappeared", secs: 20, cover: 244 },
  { id: "R-S08-WhichOne", code: "S08", slug: "three-years-behind", secs: 23, cover: 354 },
  { id: "R-S09-DopamineReset", code: "S09", slug: "you-are-not-detoxing", secs: 20, cover: 250 },
  { id: "R-S10-Hyperfocus", code: "S10", slug: "hyperfocus-is-not-the-superpower", secs: 20, cover: 244 },
  { id: "R-S12-SameMonths", code: "S12", slug: "same-people-different-months", secs: 21, cover: 404 },
  { id: "R-S13-TheDesk", code: "S13", slug: "a-desk-not-a-warehouse", secs: 20, cover: 250 },

  // Series X. All five beats, one length — see shared/PersonReel.tsx. The cover
  // frame sits inside beat 2, so the artefact is up and the name is not.
  { id: "R-X01-TheCarpet", code: "X01", slug: "the-carpet", secs: 24, cover: 170 },
  { id: "R-X02-TheNuns", code: "X02", slug: "the-nuns-wrote-it-down", secs: 24, cover: 170 },
  { id: "R-X03-TheHallway", code: "X03", slug: "the-desk-in-the-hallway", secs: 24, cover: 170 },
  { id: "R-X07-OneSentence", code: "X07", slug: "one-sentence", secs: 24, cover: 170 },
  { id: "R-X11-TheNotebook", code: "X11", slug: "because-she-couldnt-afford-a-laptop", secs: 24, cover: 170 },
  { id: "R-X06-DropDowns", code: "X06", slug: "all-the-drop-down-tabs", secs: 24, cover: 140 },
  { id: "R-X09-Superpower", code: "X09", slug: "she-says-it-is-not-a-superpower", secs: 24, cover: 170 },
  { id: "R-X08-TheInTray", code: "X08", slug: "they-told-him-it-was-iron", secs: 24, cover: 170 },
  { id: "R-X10-TheIntakeForm", code: "X10", slug: "she-would-not-give-it-back", secs: 24, cover: 170 },
  { id: "R-X12-TheChoppingBoard", code: "X12", slug: "a-bit-of-a-zombie", secs: 24, cover: 140 },
  { id: "R-X13-LostCause", code: "X13", slug: "lost-cause", secs: 24, cover: 180 },
  { id: "R-X15-SixStamps", code: "X15", slug: "six-years-of-the-wrong-diagnosis", secs: 24, cover: 180 },
  { id: "R-X17-TheBoardingPass", code: "X17", slug: "she-had-to-leave-the-country", secs: 24, cover: 170 },
  { id: "R-X14-TheBill", code: "X14", slug: "she-found-it-on-tiktok-then-got-the-bill", secs: 24, cover: 180 },
  { id: "R-X18-TheCalendar", code: "X18", slug: "she-rebuilt-the-calendar-in-public", secs: 24, cover: 180 },
  { id: "R-X19-TheAdvertisements", code: "X19", slug: "he-read-the-advertisements", secs: 24, cover: 180 },
  { id: "R-X04-TheLectern", code: "X04", slug: "she-asked-the-government-for-money", secs: 28, cover: 180 },
  { id: "R-X16-TheWhiteboard", code: "X16", slug: "he-tried-it-and-stopped", secs: 24, cover: 200 },
  { id: "R-Z08-ThreeThousand", code: "Z08", slug: "three-thousand-children-one-state", secs: 24, cover: 330 },
  { id: "R-Z01-EightJurisdictions", code: "Z01", slug: "eight-jurisdictions-six-answers", secs: 20, cover: 250 },
  { id: "R-Z07-TheGuideline", code: "Z07", slug: "the-guideline-nobody-funded", secs: 22, cover: 250 },
  { id: "R-Z09-AskForTheNumber", code: "Z09", slug: "ask-for-the-number", secs: 22, cover: 250 },
  { id: "R-Z04-HalfOfIt", code: "Z04", slug: "half-of-it-isnt-true", secs: 21, cover: 250 },
  { id: "R-Z10-TheAgeGate", code: "Z10", slug: "the-audience-were-not-allowed-to-talk-to", secs: 21, cover: 250 },
  { id: "R-Z11-NotNamed", code: "Z11", slug: "not-named", secs: 21, cover: 250 },
  { id: "R-Z03-BothSides", code: "Z03", slug: "both-sides-are-right", secs: 23, cover: 300 },
  { id: "R-RS03-ScriptsNotPeople", code: "RS03", slug: "scripts-are-not-people", secs: 22, cover: 280 },
  { id: "R-TR12-SixFold", code: "TR12", slug: "six-fold-weaponised-twice", secs: 22, cover: 300 },
  { id: "R-TR01-PopcornBrain", code: "TR01", slug: "popcorn-brain-is-not-adhd", secs: 22, cover: 290 },
  { id: "R-PC06-WhatScepticsGetRight", code: "PC06", slug: "what-the-sceptics-get-right", secs: 22, cover: 300 },
  { id: "R-PC05-TheQuestionMark", code: "PC05", slug: "the-question-mark", secs: 23, cover: 300 },
  { id: "R-SC01-EveryonesGotIt", code: "SC01", slug: "everyones-got-it-these-days", secs: 12, cover: 200 },
  { id: "R-SC02-TheyMovedTheAge", code: "SC02", slug: "youd-have-known-as-a-kid", secs: 12, cover: 200 },
  { id: "R-SC03-NotDetoxing", code: "SC03", slug: "dopamine-detox-response", secs: 12, cover: 200 },
  { id: "R-SC04-ScriptsNotPeople", code: "SC04", slug: "scripts-are-not-people-response", secs: 12, cover: 200 },
  { id: "R-SC05-BothSides", code: "SC05", slug: "overdiagnosed-response", secs: 12, cover: 200 },
  { id: "R-SC06-NoAdhdGene", code: "SC06", slug: "the-adhd-gene-response", secs: 12, cover: 200 },
  { id: "R-SC07-JustTryHarder", code: "SC07", slug: "just-try-harder-response", secs: 12, cover: 200 },
  { id: "R-SC08-JustALabel", code: "SC08", slug: "just-a-label-response", secs: 12, cover: 200 },
  { id: "R-SC09-OlderThanTheIndustry", code: "SC09", slug: "big-pharma-invented-it-response", secs: 12, cover: 200 },
  { id: "R-SC10-NotAWesternThing", code: "SC10", slug: "western-construct-response", secs: 12, cover: 200 },
  { id: "R-SC11-YouCannotAimIt", code: "SC11", slug: "just-use-your-hyperfocus-response", secs: 12, cover: 200 },
  { id: "R-SC12-NobodyMeasuredThat", code: "SC12", slug: "cold-plunge-response", secs: 12, cover: 200 },
  { id: "R-SC13-NotTwentyPerCent", code: "SC13", slug: "twenty-per-cent-response", secs: 12, cover: 200 },
  { id: "R-SC14-AScreenerNotATest", code: "SC14", slug: "online-test-response", secs: 12, cover: 200 },
  { id: "R-SC15-TheFreeQuiz", code: "SC15", slug: "free-quiz-response", secs: 12, cover: 200 },
  { id: "R-SC16-AdhdFriendly", code: "SC16", slug: "adhd-friendly-response", secs: 12, cover: 200 },
  { id: "R-SC17-RelatableNotAccurate", code: "SC17", slug: "this-is-so-me-response", secs: 12, cover: 200 },
  { id: "R-SC18-TheMorningRoutine", code: "SC18", slug: "morning-routine-response", secs: 12, cover: 200 },
  { id: "R-SC19-SayItPlainly", code: "SC19", slug: "executive-dysfunction-plainly", secs: 12, cover: 200 },
  { id: "R-SC20-CountTheAds", code: "SC20", slug: "count-the-ads", secs: 12, cover: 200 },
  { id: "R-SC21-OneQuestion", code: "SC21", slug: "one-question-for-your-mp", secs: 12, cover: 200 },
  { id: "R-SC22-NotAimedAtYou", code: "SC22", slug: "awareness-month-again", secs: 12, cover: 200 },
  { id: "R-SC23-NovemberFirst", code: "SC23", slug: "november-first", secs: 12, cover: 200 },
  { id: "R-SC24-AskYourGp", code: "SC24", slug: "ask-your-gp-this", secs: 12, cover: 200 },
  { id: "R-SC25-CheckTheRegister", code: "SC25", slug: "check-the-register", secs: 12, cover: 200 },
  { id: "R-SC26-ThreeThatCostNothing", code: "SC26", slug: "three-that-cost-nothing", secs: 12, cover: 200 },
  { id: "R-SC27-TheScriptInterstate", code: "SC27", slug: "the-script-interstate", secs: 12, cover: 200 },
  { id: "R-LE01-TenPm", code: "LE01", slug: "the-brain-that-starts-at-10pm", secs: 22, cover: 200 },
  { id: "R-CM01-NotABadFriend", code: "CM01", slug: "you-are-not-a-bad-friend", secs: 21, cover: 200 },
  { id: "R-AD04-NinetySeconds", code: "AD04", slug: "ninety-seconds-one-email", secs: 23, cover: 200 },
  { id: "R-AD01-FifteenRecommendations", code: "AD01", slug: "fifteen-recommendations-one-funded", secs: 24, cover: 200 },
  { id: "R-AD02-SupportedInPrinciple", code: "AD02", slug: "what-supported-in-principle-means", secs: 22, cover: 200 },
  { id: "R-AD03-TheSubmission", code: "AD03", slug: "the-submission-you-can-still-read", secs: 22, cover: 200 },
  { id: "R-AD05-WhereYourLetterLands", code: "AD05", slug: "where-your-letter-actually-lands", secs: 22, cover: 200 },
  { id: "R-AD06-TheNumberTheyAsk", code: "AD06", slug: "the-number-they-will-ask-you-for", secs: 22, cover: 200 },
  { id: "R-AD07-GoodAskBadAsk", code: "AD07", slug: "a-good-ask-and-a-bad-ask", secs: 22, cover: 200 },
  { id: "R-AD08-ThreeYearsSince", code: "AD08", slug: "three-years-since-the-inquiry", secs: 20, cover: 200 },
  { id: "R-AD09-AwarenessNotBottleneck", code: "AD09", slug: "awareness-is-not-the-bottleneck", secs: 22, cover: 200 },
  { id: "R-AD10-SayItInTheRoom", code: "AD10", slug: "say-it-in-the-room-not-the-comments", secs: 20, cover: 200 },
  { id: "R-AD12-HowAGuidelineGetsFunded", code: "AD12", slug: "how-a-guideline-gets-funded", secs: 24, cover: 200 },
  { id: "R-AD13-OnePage", code: "AD13", slug: "what-we-are-asking-for-on-one-page", secs: 22, cover: 200 },
  { id: "R-AD14-ThePetitionProblem", code: "AD14", slug: "the-petition-problem", secs: 22, cover: 200 },
  { id: "R-AD15-YourExperienceIsAdmissible", code: "AD15", slug: "your-experience-is-admissible", secs: 24, cover: 200 },
  { id: "R-AD16-WhatToSendAJournalist", code: "AD16", slug: "what-to-send-a-journalist", secs: 22, cover: 200 },
  { id: "R-AD17-TheMeeting", code: "AD17", slug: "the-meeting-you-are-allowed-to-ask-for", secs: 20, cover: 200 },
  { id: "R-AD18-WhoElseIsAsking", code: "AD18", slug: "who-else-is-already-asking", secs: 22, cover: 200 },
  { id: "R-AD19-WhatWeWillNotCoSign", code: "AD19", slug: "the-thing-we-will-not-co-sign", secs: 22, cover: 200 },
  { id: "R-AD20-TheWinNobodyReported", code: "AD20", slug: "the-win-nobody-reported", secs: 22, cover: 200 },
  { id: "R-CM02-NotABadPartner", code: "CM02", slug: "you-are-not-a-bad-partner", secs: 22, cover: 200 },
  { id: "R-CM03-NotABadParent", code: "CM03", slug: "you-are-not-a-bad-parent", secs: 22, cover: 200 },
  { id: "R-CM04-NotABadEmployee", code: "CM04", slug: "you-are-not-a-bad-employee", secs: 22, cover: 200 },
  { id: "R-CM05-NotBadAtResting", code: "CM05", slug: "you-are-not-bad-at-resting", secs: 20, cover: 200 },
  { id: "R-CM06-NotTooSensitive", code: "CM06", slug: "you-are-not-too-sensitive", secs: 22, cover: 200 },
  { id: "R-CM07-NotUngrateful", code: "CM07", slug: "you-are-not-ungrateful", secs: 20, cover: 200 },
  { id: "R-CM08-NotFlaky", code: "CM08", slug: "you-are-not-flaky", secs: 20, cover: 200 },
  { id: "R-CM09-NotABadSibling", code: "CM09", slug: "you-are-not-a-bad-sibling", secs: 22, cover: 200 },
  { id: "R-CM10-NotADifficultPatient", code: "CM10", slug: "you-are-not-a-difficult-patient", secs: 22, cover: 200 },
  { id: "R-CM11-TheGroupChat", code: "CM11", slug: "the-group-chat-you-went-quiet-in", secs: 20, cover: 200 },
  { id: "R-CM13-TheSchoolGate", code: "CM13", slug: "the-thing-nobody-says-at-the-school-gate", secs: 22, cover: 200 },
  { id: "R-CM15-ThePreWrittenApology", code: "CM15", slug: "the-apology-you-pre-write", secs: 20, cover: 200 },
  { id: "R-CM16-TheFriendWhoWaited", code: "CM16", slug: "the-friend-who-waited", secs: 22, cover: 200 },
  { id: "R-CM17-SameHouseSameWeek", code: "CM17", slug: "two-people-same-house-same-week", secs: 22, cover: 200 },
  { id: "R-CM18-WhatWeGotWrong", code: "CM18", slug: "what-we-got-wrong-and-who-told-us", secs: 22, cover: 200 },
  { id: "R-LE02-ThreeAmAwake", code: "LE02", slug: "awake-at-3am-fully-alert", secs: 22, cover: 200 },
  { id: "R-LE03-NightOwl", code: "LE03", slug: "called-a-night-owl-your-whole-life", secs: 20, cover: 200 },
  { id: "R-LE04-TheShower", code: "LE04", slug: "the-shower-you-stood-in-for-forty-minutes", secs: 20, cover: 200 },
  { id: "R-LE05-AnsweredInYourHead", code: "LE05", slug: "the-message-you-answered-in-your-head", secs: 22, cover: 200 },
  { id: "R-LE06-NeedsASecondInput", code: "LE06", slug: "the-podcast-you-cannot-follow-without-a-task", secs: 20, cover: 200 },
  { id: "R-LE07-SamePageFourTimes", code: "LE07", slug: "four-times-down-the-same-page", secs: 20, cover: 200 },
  { id: "R-LE08-TwoHoursBefore", code: "LE08", slug: "the-two-hours-before-a-deadline", secs: 22, cover: 200 },
  { id: "R-LE09-TheNameGoes", code: "LE09", slug: "the-name-that-goes-mid-sentence", secs: 20, cover: 200 },
  { id: "R-LE10-StillNotAtRest", code: "LE10", slug: "still-and-not-at-rest", secs: 22, cover: 200 },
  { id: "R-LE11-TheVolume", code: "LE11", slug: "you-did-not-hear-the-volume-change", secs: 20, cover: 200 },
  { id: "R-LE12-TheCompliment", code: "LE12", slug: "the-compliment-that-will-not-land", secs: 22, cover: 200 },
  { id: "R-LE13-ThreeTimesPlanned", code: "LE13", slug: "the-plan-you-made-three-times", secs: 20, cover: 200 },
  { id: "R-LE14-ThreePmNoFood", code: "LE14", slug: "you-have-not-eaten-and-it-is-3pm", secs: 22, cover: 200 },
  { id: "R-LE15-TheQueue", code: "LE15", slug: "the-queue-that-costs-you-the-errand", secs: 20, cover: 200 },
  { id: "R-LE16-TheTab", code: "LE16", slug: "the-tab-you-cannot-close", secs: 20, cover: 200 },
  { id: "R-LE17-TwoAmReplay", code: "LE17", slug: "the-conversation-you-replay-at-2am", secs: 22, cover: 200 },
  { id: "R-LE18-TheReceipt", code: "LE18", slug: "the-receipt-you-kept-for-no-reason", secs: 20, cover: 200 },
  { id: "R-LE19-TheRoomYouCleaned", code: "LE19", slug: "the-room-you-cleaned-instead", secs: 20, cover: 200 },
  { id: "R-LE20-DoesYoursLookLikeThis", code: "LE20", slug: "does-yours-look-like-this", secs: 24, cover: 200 },
  { id: "R-LE21-YouSeemFine", code: "LE21", slug: "you-seem-fine-to-me", secs: 22, cover: 200 },
  { id: "R-LE22-ThreeAppointments", code: "LE22", slug: "it-took-three-appointments-to-be-believed", secs: 20, cover: 200 },
  { id: "R-LE23-ReliefNotSolution", code: "LE23", slug: "relief-is-not-a-solution", secs: 22, cover: 200 },
  { id: "R-LE24-TheStereotype", code: "LE24", slug: "the-stereotype-you-had-to-argue-past", secs: 20, cover: 200 },
  { id: "R-LE25-SchoolReports", code: "LE25", slug: "rereading-your-own-school-reports", secs: 20, cover: 200 },
  { id: "R-LE26-SelfEsteem", code: "LE26", slug: "the-self-esteem-nobody-assessed", secs: 22, cover: 200 },
  { id: "R-LE27-PhysicalHealth", code: "LE27", slug: "the-physical-health-nobody-connected", secs: 22, cover: 200 },
  { id: "R-LE28-TheEducationSystem", code: "LE28", slug: "what-the-education-system-did", secs: 22, cover: 200 },
  { id: "R-LE29-BrokenPerson", code: "LE29", slug: "i-felt-like-a-broken-person", secs: 22, cover: 200 },
  { id: "R-LE30-SupportStopped", code: "LE30", slug: "the-support-that-stopped-at-the-diagnosis", secs: 20, cover: 200 },
  { id: "R-LE31-Masking", code: "LE31", slug: "masking-and-what-it-cost-to-keep-up", secs: 22, cover: 200 },
  { id: "R-LE32-RediscoveringMe", code: "LE32", slug: "rediscovering-me", secs: 24, cover: 200 },
  { id: "R-RF01-FifteenOneSupported", code: "RF01", slug: "fifteen-recommendations-one-supported", secs: 22, cover: 200 },
  { id: "R-RF02-ThirteenMonths", code: "RF02", slug: "thirteen-months-to-reply", secs: 20, cover: 200 },
  { id: "R-RF03-TheOtherInquiry", code: "RF03", slug: "the-other-inquiry-got-funded", secs: 24, cover: 200 },
  { id: "R-RF04-QueenslandFirst", code: "RF04", slug: "queensland-went-first", secs: 20, cover: 200 },
  { id: "R-RF05-SixHundredGps", code: "RF05", slug: "six-hundred-gps-put-their-hand-up", secs: 20, cover: 200 },
  { id: "R-RF06-FreeAssessments", code: "RF06", slug: "two-thousand-five-hundred-free-assessments", secs: 20, cover: 200 },
  { id: "R-RF07-NoNationalStandard", code: "RF07", slug: "there-is-still-no-national-standard", secs: 22, cover: 200 },
  { id: "R-RF08-WhatItDoesNotMean", code: "RF08", slug: "what-your-gp-can-now-do-and-cannot", secs: 24, cover: 200 },
  { id: "R-RF09-TenWeeksOrAYear", code: "RF09", slug: "ten-weeks-or-a-year", secs: 20, cover: 200 },
  { id: "R-RF10-NineteenWeeksForAChild", code: "RF10", slug: "nineteen-weeks-for-a-child", secs: 20, cover: 200 },
  { id: "R-RF11-FiveThirtyThenFourteen", code: "RF11", slug: "five-hundred-and-thirty-then-fourteen-hundred", secs: 22, cover: 200 },
  { id: "R-RF12-ConcertaUntilTheEnd", code: "RF12", slug: "concerta-until-the-end-of-the-year", secs: 20, cover: 200 },
  { id: "R-RF13-ResolvingNotResolved", code: "RF13", slug: "resolving-is-not-resolved", secs: 20, cover: 200 },
  { id: "R-RF14-WhatThePharmacistCanDo", code: "RF14", slug: "what-the-pharmacist-can-actually-do", secs: 22, cover: 200 },
  { id: "R-RF15-WhatTheReformDoesNotFix", code: "RF15", slug: "what-the-reform-does-not-fix", secs: 24, cover: 200 },
  { id: "R-RF16-DidItReachYourPostcode", code: "RF16", slug: "did-it-reach-your-postcode", secs: 22, cover: 200 },
  { id: "R-SV01-FourHundredAndEighty", code: "SV01", slug: "four-hundred-and-eighty-people-wrote-it-down", secs: 22, cover: 200 },
  { id: "R-SV02-CostAndWaiting", code: "SV02", slug: "cost-and-waiting-tied", secs: 20, cover: 200 },
  { id: "R-SV03-SeventyOnePerCent", code: "SV03", slug: "seventy-one-per-cent-asked-for-the-same-thing", secs: 22, cover: 200 },
  { id: "R-SV04-NobodyAskedForAwareness", code: "SV04", slug: "nobody-s-top-ask-was-awareness", secs: 24, cover: 200 },
  { id: "R-SV05-GenderBias", code: "SV05", slug: "gender-bias-named-by-one-in-four", secs: 22, cover: 200 },
  { id: "R-SV06-SixtyEightPerCent", code: "SV06", slug: "the-thing-sixty-eight-per-cent-proposed", secs: 22, cover: 200 },
  { id: "R-SV07-TheSupportStops", code: "SV07", slug: "fifty-nine-per-cent-said-the-support-stops", secs: 22, cover: 200 },
  { id: "R-SV08-NineteenPerCentWork", code: "SV08", slug: "nineteen-per-cent-said-work", secs: 24, cover: 200 },
  { id: "R-SV09-FortyThreePerCent", code: "SV09", slug: "forty-three-per-cent-asked-to-be-understood", secs: 24, cover: 200 },
  { id: "R-CM12-TellUsAboutMornings", code: "CM12", slug: "tell-us-about-your-mornings", secs: 24, cover: 200 },
  { id: "R-CM14-WhatWeDoWithIt", code: "CM14", slug: "what-we-do-with-what-you-tell-us", secs: 24, cover: 200 },
  { id: "R-CM19-TheThingUnsaid", code: "CM19", slug: "the-thing-nobody-says-out-loud", secs: 24, cover: 200 },
  { id: "R-SA01-TheEmailInFourLines", code: "SA01", slug: "the-email-in-four-lines", secs: 14, cover: 200 },
  { id: "R-SA02-WhatToSayToYourGp", code: "SA02", slug: "what-to-say-to-your-gp", secs: 12, cover: 200 },
  { id: "R-SA03-TheQuestionForYourMp", code: "SA03", slug: "the-question-for-your-mp", secs: 12, cover: 200 },
  { id: "R-SA04-TheSchoolSentence", code: "SA04", slug: "the-school-meeting-sentence", secs: 12, cover: 200 },
  { id: "R-SA05-TheAdjustmentEmail", code: "SA05", slug: "the-adjustment-email", secs: 14, cover: 200 },
  { id: "R-SA06-BeforeYouBook", code: "SA06", slug: "what-to-ask-before-you-book", secs: 14, cover: 200 },
  { id: "R-SA07-TheMessageYouOwe", code: "SA07", slug: "the-message-you-owe", secs: 12, cover: 200 },
  { id: "R-SA08-WhenSomebodySaysEveryone", code: "SA08", slug: "when-somebody-says-everyone-has-it", secs: 12, cover: 200 },
  { id: "R-SA09-TheReplyToPlanner", code: "SA09", slug: "the-reply-to-have-you-tried-a-planner", secs: 12, cover: 200 },
  { id: "R-SA10-TheSubmissionBox", code: "SA10", slug: "what-to-write-in-the-submission-box", secs: 14, cover: 200 },
  { id: "R-SA11-ThreePeople", code: "SA11", slug: "three-people-who-will-recognise-this", secs: 12, cover: 200 },
  { id: "R-SA12-TheOneWhoCalledItLaziness", code: "SA12", slug: "the-one-who-called-it-laziness", secs: 10, cover: 200 },
  { id: "R-SA13-TheVersionOfYou", code: "SA13", slug: "send-this-to-you-ten-years-ago", secs: 12, cover: 200 },
  { id: "R-SA14-TwoInYourPhone", code: "SA14", slug: "two-people-in-your-phone", secs: 12, cover: 200 },
  { id: "R-SA15-ThePersonWhoSentIt", code: "SA15", slug: "the-person-who-sent-you-this", secs: 10, cover: 200 },
  { id: "R-SA16-TheGroupChat", code: "SA16", slug: "somebody-in-your-group-chat", secs: 12, cover: 200 },
  { id: "R-SA17-SendThisToYourGp", code: "SA17", slug: "send-this-to-your-gp", secs: 12, cover: 200 },
  { id: "R-SA18-TheColleague", code: "SA18", slug: "the-colleague-who-covers", secs: 10, cover: 200 },
  { id: "R-SA19-AdvocacyRanked", code: "SA19", slug: "advocacy-actions-ranked", secs: 14, cover: 200 },
  { id: "R-SA20-BarriersRanked", code: "SA20", slug: "the-barriers-ranked", secs: 14, cover: 200 },
  { id: "R-SA21-AdjustmentsRanked", code: "SA21", slug: "adjustments-ranked-by-cost", secs: 12, cover: 200 },
  { id: "R-SA22-WhatToFixFirst", code: "SA22", slug: "what-to-fix-first-ranked", secs: 14, cover: 200 },
  { id: "R-SA23-StatsRanked", code: "SA23", slug: "most-misused-statistics-ranked", secs: 14, cover: 200 },
  { id: "R-SA24-DiagnosedFastest", code: "SA24", slug: "who-gets-diagnosed-fastest", secs: 14, cover: 200 },
  { id: "R-SA25-WhyPeopleGiveUp", code: "SA25", slug: "reasons-people-give-up", secs: 14, cover: 200 },
  { id: "R-SA26-LeastUsefulAdvice", code: "SA26", slug: "least-useful-advice-ranked", secs: 12, cover: 200 },
  { id: "R-SA27-WhatChangedRanked", code: "SA27", slug: "what-changed-in-2026-ranked", secs: 14, cover: 200 },
  { id: "R-SA28-LeastSureRanked", code: "SA28", slug: "what-we-are-least-sure-about", secs: 14, cover: 200 },
  { id: "R-SA29-FourEighty", code: "SA29", slug: "four-hundred-and-eighty", secs: 10, cover: 200 },
  { id: "R-SA30-OneOfFifteen", code: "SA30", slug: "one-of-fifteen", secs: 10, cover: 200 },
  { id: "R-SA31-ThirteenMonths", code: "SA31", slug: "thirteen-months", secs: 10, cover: 200 },
  { id: "R-SA32-FourThousand", code: "SA32", slug: "four-thousand-dollars", secs: 12, cover: 200 },
  { id: "R-SA33-NineteenWeeks", code: "SA33", slug: "nineteen-weeks", secs: 10, cover: 200 },
  { id: "R-SA34-FortySixTwice", code: "SA34", slug: "forty-six-twice", secs: 12, cover: 200 },
  { id: "R-SA35-EightJurisdictions", code: "SA35", slug: "eight-jurisdictions", secs: 10, cover: 200 },
  { id: "R-SA36-ZeroStandards", code: "SA36", slug: "zero-national-standards", secs: 10, cover: 200 },
  { id: "R-SA37-EightySix", code: "SA37", slug: "eighty-six-per-cent", secs: 12, cover: 200 },
  { id: "R-SA38-ThreePerCent", code: "SA38", slug: "three-per-cent", secs: 10, cover: 200 },
  { id: "R-SA39-PrevalenceHasNotMoved", code: "SA39", slug: "prevalence-has-not-moved", secs: 8, cover: 200 },
  { id: "R-SA40-TryingIsNotImpaired", code: "SA40", slug: "trying-is-not-impaired", secs: 8, cover: 200 },
  { id: "R-SA41-TheyMovedTheAge", code: "SA41", slug: "they-moved-the-age", secs: 8, cover: 200 },
  { id: "R-SA42-NobodyAskedForAwareness", code: "SA42", slug: "nobody-asked-for-awareness", secs: 8, cover: 200 },
  { id: "R-SA43-AScreenerIsNotATest", code: "SA43", slug: "a-screener-is-not-a-test", secs: 8, cover: 200 },
  { id: "R-SA44-CopingWellIsWhy", code: "SA44", slug: "coping-well-is-why", secs: 8, cover: 200 },
  { id: "R-SA45-ScriptsAreNotPeople", code: "SA45", slug: "scripts-are-not-people", secs: 8, cover: 200 },
  { id: "R-SA46-EndorsedIsNotFunded", code: "SA46", slug: "endorsed-is-not-funded", secs: 8, cover: 200 },
  { id: "R-SA47-ReliefIsNotTreatment", code: "SA47", slug: "relief-is-not-treatment", secs: 8, cover: 200 },
  { id: "R-SA48-TheWaitAndTheBill", code: "SA48", slug: "the-wait-and-the-bill", secs: 8, cover: 200 },
  { id: "R-SA49-AwarenessWentUp", code: "SA49", slug: "awareness-went-up", secs: 8, cover: 200 },
  { id: "R-SA50-NotTheOnlyOne", code: "SA50", slug: "not-the-only-one", secs: 8, cover: 200 },
  { id: "R-CM20-WhyWeCountSends", code: "CM20", slug: "why-we-count-sends-not-views", secs: 22, cover: 200 },
  { id: "R-AD11-FindTheOpenOne", code: "AD11", slug: "how-to-find-the-consultation-that-is-open", secs: 22, cover: 200 },
  { id: "R-SV10-FortyPerCentNdis", code: "SV10", slug: "forty-per-cent-said-ndis", secs: 24, cover: 200 },
  { id: "R-SV11-EighteenPerCentSchool", code: "SV11", slug: "eighteen-per-cent-said-school", secs: 22, cover: 200 },
  { id: "R-SV12-WhatTheyCouldNotSay", code: "SV12", slug: "what-480-submissions-could-not-say", secs: 24, cover: 200 },
  { id: "R-RS01-NatureIssue", code: "RS01", slug: "nature-cleared-an-issue", secs: 22, cover: 290 },
  { id: "R-RS04-HormonalStages", code: "RS04", slug: "ninety-seven-and-a-half-per-cent", secs: 23, cover: 300 },
  { id: "R-RS05-NotAGene", code: "RS05", slug: "there-is-no-adhd-gene", secs: 22, cover: 290 },
  { id: "R-RS10-WhatTheWatchSaw", code: "RS10", slug: "what-the-watch-saw", secs: 23, cover: 300 },
  { id: "R-RS12-CognitiveAndMotor", code: "RS12", slug: "cognitive-and-motor", secs: 22, cover: 300 },
  { id: "R-RS13-TwoThings", code: "RS13", slug: "two-things-called-one-thing", secs: 22, cover: 300 },
  { id: "R-RS14-WhichNumber", code: "RS14", slug: "which-number-is-the-headline-using", secs: 24, cover: 340 },
  { id: "R-PC01-TheDoctor", code: "PC01", slug: "a-doctor-who-is-also-a-person", secs: 23, cover: 300 },
  { id: "R-PC02-CastingReckoning", code: "PC02", slug: "the-casting-reckoning", secs: 22, cover: 290 },
  { id: "R-PC09-NotEinstein", code: "PC09", slug: "you-cannot-diagnose-the-dead", secs: 22, cover: 300 },
  { id: "R-PC12-TheAccount", code: "PC12", slug: "the-account-you-are-watching", secs: 23, cover: 310 },
  { id: "R-TR02-Paralysis", code: "TR02", slug: "adhd-paralysis", secs: 23, cover: 300 },
  { id: "R-TR03-DopamineMenu", code: "TR03", slug: "the-dopamine-menu-honestly", secs: 23, cover: 310 },
  { id: "R-TR04-BedRotting", code: "TR04", slug: "bed-rotting", secs: 23, cover: 300 },
  { id: "R-TR05-DopamineDetox", code: "TR05", slug: "the-detox-that-isnt", secs: 22, cover: 290 },
  { id: "R-TR08-Neurospicy", code: "TR08", slug: "neurospicy", secs: 23, cover: 310 },
  { id: "R-TR10-TheScreenshot", code: "TR10", slug: "the-screenshot-without-the-interval", secs: 23, cover: 300 },
  { id: "R-TR14-ThreeChecks", code: "TR14", slug: "three-checks-before-you-share-it", secs: 23, cover: 300 },
  { id: "R-RS06-TwoNetworks", code: "RS06", slug: "two-networks-out-of-step", secs: 23, cover: 300 },
  { id: "R-RS07-ThreeTypes", code: "RS07", slug: "three-types-not-yet", secs: 23, cover: 300 },
  { id: "R-RS09-TheOverlap", code: "RS09", slug: "the-overlap-nobody-wants", secs: 23, cover: 300 },
  { id: "R-RS11-TheOutcome", code: "RS11", slug: "the-outcome-nobody-measures", secs: 23, cover: 300 },
  { id: "R-PC04-FiveYears", code: "PC04", slug: "five-years-of-the-quirky-sidekick", secs: 23, cover: 300 },
  { id: "R-PC08-TheExemption", code: "PC08", slug: "the-exemption-forms", secs: 23, cover: 300 },
  { id: "R-PC11-TheBookshelf", code: "PC11", slug: "the-memoir-shelf", secs: 23, cover: 300 },
  { id: "R-TR06-WhoPays", code: "TR06", slug: "who-is-paying-for-this", secs: 23, cover: 300 },
  { id: "R-TR07-SelfDiagnosis", code: "TR07", slug: "self-diagnosis-argued-properly", secs: 23, cover: 300 },
  { id: "R-TR11-TheMapChanged", code: "TR11", slug: "the-map-changed", secs: 23, cover: 300 },
  { id: "R-TR13-TheAlgorithm", code: "TR13", slug: "the-algorithms-version-of-you", secs: 23, cover: 300 },
  { id: "R-RS02-TheyMovedTheAge", code: "RS02", slug: "they-moved-the-age", secs: 22, cover: 280 },
  { id: "R-TR09-EveryonesGotIt", code: "TR09", slug: "everyones-got-it-these-days", secs: 21, cover: 260 },
  { id: "R-X05-TwoWomen", code: "X05", slug: "two-women-in-a-jungle", secs: 25, cover: 300 },
  { id: "R-Y01-SuperpowerSettled", code: "Y01", slug: "the-superpower-argument-settled", secs: 22, cover: 250 },
  { id: "R-Y02-IfThen", code: "Y02", slug: "if-then-beats-try-harder", secs: 20, cover: 240 },
  { id: "R-Y03-OtherEndOfNight", code: "Y03", slug: "fix-the-other-end-of-the-night", secs: 22, cover: 250 },
  { id: "R-Y04-TwoAppointments", code: "Y04", slug: "two-appointments-about-sleep", secs: 21, cover: 260 },
  { id: "R-Y05-GetCBT", code: "Y05", slug: "how-to-actually-get-cbt", secs: 19, cover: 300 },
  { id: "R-Y06-TwentyMinutes", code: "Y06", slug: "twenty-minutes-buys-you-thirty", secs: 20, cover: 250 },
  { id: "R-Y07-Prosthetic", code: "Y07", slug: "a-prosthetic-not-a-party-trick", secs: 23, cover: 300 },
  { id: "R-Y08-PointOfPerformance", code: "Y08", slug: "at-the-point-of-performance", secs: 21, cover: 290 },
  { id: "R-Y11-ManageIt", code: "Y11", slug: "manage-it-dont-harvest-it", secs: 24, cover: 340 },
  { id: "R-Y12-TwoDayTest", code: "Y12", slug: "run-the-two-day-test", secs: 21, cover: 270 },
  { id: "R-Y13-BodyDoubling", code: "Y13", slug: "what-we-dont-know-about-body-doubling", secs: 22, cover: 300 },
  { id: "R-Y14-CheckTheFacts", code: "Y14", slug: "check-the-facts-in-writing", secs: 23, cover: 300 },
  { id: "R-Z05-WorseAtTheWork", code: "Z05", slug: "it-made-them-worse-at-the-work", secs: 21, cover: 270 },
  { id: "R-PT01-SmartJustCouldnt", code: "PT01", slug: "i-was-smart-i-just-couldnt-focus", secs: 20, cover: 150 },
  { id: "R-PT02-OutOfHand", code: "PT02", slug: "seven-psychologists-no-assessment", secs: 20, cover: 150 },
  { id: "R-PT03-TheFuel", code: "PT03", slug: "the-fuel-of-my-existence", secs: 20, cover: 150 },
  { id: "R-PT04-MyEntireLife", code: "PT04", slug: "my-entire-life", secs: 23, cover: 150 },
  { id: "R-PT05-Misunderstood", code: "PT05", slug: "misunderstood-and-misdiagnosed", secs: 23, cover: 150 },
  { id: "R-PT06-TwentyDays", code: "PT06", slug: "twenty-days-and-no-alarm", secs: 23, cover: 150 },
  { id: "R-PT07-TheTeachers", code: "PT07", slug: "unintentionally", secs: 23, cover: 150 },
];

const name = (it, kind) =>
  kind === "film"
    ? `ADHDme_${it.code}_${it.slug}_${it.secs}s_9x16.mp4`
    : `ADHDme_${it.code}_${seriesOf(it.code)}_${it.slug}_${it.secs}s_9x16.mp4`;

// ── Resolving a code to its folder name ──────────────────────────────────────
//
// This used to be `SERIES[code.slice(0,2)] ?? SERIES[code[0]]`, and the fallback
// is the bug: a two-character code with no entry silently resolves to its first
// letter and produces a wrong answer that looks completely right. SV01 filed
// itself under "the-science" (from S) and every RF reel filed itself under
// "formats" (from R). Twenty-seven files, all plausible, all wrong, and nothing
// anywhere said so.
//
// A code shaped like two letters then digits now REQUIRES a two-character
// entry. Adding a series without adding its line here is a crash, not a
// mis-file.
const seriesOf = (code) => {
  const two = /^[A-Z]{2}\d/.test(code);
  const name = two ? SERIES[code.slice(0, 2)] : SERIES[code[0]];
  if (!name) {
    throw new Error(
      `No SERIES entry for "${two ? code.slice(0, 2) : code[0]}" (code ${code}). ` +
        `Add it to the SERIES map in scripts/publish.mjs — do not let it fall ` +
        `back to a single letter, which is how SV and RF were filed wrongly.`,
    );
  }
  return name;
};

const args = process.argv.slice(2);
const all = args.includes("--all");
const only = args.filter((a) => !a.startsWith("--"));

// Remotion defaults to one Chrome worker per core. Rendering ~100 reels back to
// back at that rate exhausted the process table on this machine twice — every
// shell command started failing to fork, mid-run. Cap it well under the core
// count and leave headroom for anything else running.
//   RENDER_CONCURRENCY=8 node scripts/publish.mjs   to override
const CONCURRENCY = Number(process.env.RENDER_CONCURRENCY ?? 4);

mkdirSync(join(DEST, "films"), { recursive: true });
mkdirSync(join(DEST, "reels"), { recursive: true });
mkdirSync(join(DEST, "plans"), { recursive: true });
mkdirSync(join(DEST, "covers"), { recursive: true });

// ── Is the file on disk actually current? ────────────────────────────────────
//
// WHY THIS EXISTS
// The skip used to be `if (existsSync(out)) continue` with no message, and the
// filename encodes only the duration. Two ways that shipped stale video:
//
//   1. A content-only fix renders to the same name, so it was skipped.
//   2. Worse — re-timing a composition BACK to a duration it used earlier.
//      FILM-05 went 120s -> 180s -> 150s -> 120s, and on the last pass the
//      expected filename already existed holding the FIRST, completely
//      different cut, which _superseded/ had handed back when the manifest
//      asked for that name again. publish printed "nothing to do" and left a
//      film two rewrites out of date sitting in films/ looking finished.
//
// A silent skip is indistinguishable from a successful render in the output.
// So: skips are now always logged with a reason, and a skip only happens when
// the sources really are older than the file.
const rootSrc = readFileSync("src/Root.tsx", "utf8");

/** The .tsx that exports a composition's component. */
const sourceOf = (id) => {
  const m = rootSrc.match(new RegExp(`id="${id}"\\s*\\n\\s*component=\\{(\\w+)\\}`));
  if (!m) return null;
  const im = rootSrc.match(
    new RegExp(`import \\{[^}]*\\b${m[1]}\\b[^}]*\\} from "\\./([\\w/]+)"`),
  );
  return im ? `src/${im[1]}.tsx` : null;
};

const mtime = (f) => {
  try {
    return statSync(f).mtimeMs;
  } catch {
    return 0;
  }
};

// Change any of these and every composition is affected.
const SHARED = ["src/Root.tsx", "src/theme.ts", "src/adhd/fonts.ts"];

/**
 * Newest mtime across everything a composition plausibly depends on: its own
 * source, the shared files above, its series' `shared/` chassis, and any JSON
 * beside it — which is how a regenerated voiceover manifest counts as a change.
 *
 * Deliberately not the whole of src/: one reel edit should not invalidate 150
 * renders. It errs toward re-rendering, which costs minutes; the other
 * direction ships the wrong film.
 */
const sourceStamp = (id) => {
  const own = sourceOf(id);
  const files = [...SHARED];
  if (own) {
    files.push(own);
    const dir = dirname(own);
    for (const d of [dir, join(dir, "shared")]) {
      try {
        for (const f of readdirSync(d)) {
          if (f.endsWith(".json") || (d.endsWith("shared") && f.endsWith(".tsx"))) {
            files.push(join(d, f));
          }
        }
      } catch {
        /* no such directory — fine */
      }
    }
  }
  return Math.max(...files.map(mtime));
};

let made = 0;
let skipped = 0;
let stale = 0;
const failed = [];

// Remotion's default 30s component-init timeout is not enough on a loaded
// machine — the fonts have to come down before the first frame can be seeked,
// and a batch of thirty reels starves itself. TR11 died on exactly this after
// twenty-nine of its neighbours had rendered fine.
const TIMEOUT = Number(process.env.RENDER_TIMEOUT ?? 180000);
for (const [kind, list] of [["film", FILMS], ["reel", REELS]]) {
  for (const it of list) {
    if (only.length && !only.includes(it.code)) continue;
    const out = join(DEST, kind === "film" ? "films" : "reels", name(it, kind));
    if (!all && existsSync(out)) {
      if (sourceStamp(it.id) <= mtime(out)) {
        skipped += 1;
        if (only.length) console.log(`up to date  ${it.code} -> ${name(it, kind)}`);
        continue;
      }
      stale += 1;
      console.log(`STALE, re-rendering ${it.code} — its source is newer than the file`);
    }
    console.log(`rendering ${it.code} -> ${name(it, kind)}`);
    // One bad render must not strand the rest of the batch. This used to throw
    // straight out of the loop, so a single timeout on reel four left the other
    // twenty-six unrendered and the run looked like it had finished.
    try {
      execSync(
        `npx remotion render ${it.id} "${out}" --crf=18 --concurrency=${CONCURRENCY}` +
          ` --timeout=${TIMEOUT} --log=error`,
        { stdio: "inherit" },
      );
      // Static cover for the reel thumbnail, taken at the settled hook frame
      const cover = join(DEST, "covers", name(it, kind).replace(/\.mp4$/, "_cover.png"));
      execSync(
        `npx remotion still ${it.id} "${cover}" --frame=${it.cover}` +
          ` --timeout=${TIMEOUT} --log=error`,
        { stdio: "inherit" },
      );
      made += 1;
    } catch {
      failed.push(it.code);
      console.log(`FAILED ${it.code} — continuing. Re-run with: --all ${it.code}`);
    }
  }
}
// Durations live in the filename, so a re-time leaves the old file behind.
// Anything not in the current manifest is superseded.
//
// THIS USED TO DELETE. Do not put that back.
//
// The filename carries the duration — ..._18s_9x16.mp4 — so re-timing a reel
// by a single frame changes its expected name. The old render is then "not in
// the manifest" and the next publish run unlinked it. Reels get re-timed
// constantly during a build, so this quietly destroyed finished mp4s that had
// taken hours to render, including the entire first pass in the original
// yellow palette. Renders are expensive and un-recreatable once the source has
// moved on; a stale file costs nothing but disk.
//
// Superseded files now move to _superseded/ and stay there.
const expected = new Set();
for (const [kind, list] of [["film", FILMS], ["reel", REELS]]) {
  for (const it of list) {
    expected.add(name(it, kind));
    expected.add(name(it, kind).replace(/\.mp4$/, "_cover.png"));
  }
}
const ATTIC = join(DEST, "_superseded");
mkdirSync(ATTIC, { recursive: true });
let moved = 0;
for (const [dir, exts] of [["films", ".mp4"], ["reels", ".mp4"], ["covers", ".png"]]) {
  for (const f of readdirSync(join(DEST, dir))) {
    if (f.endsWith(exts) && !expected.has(f)) {
      renameSync(join(DEST, dir, f), join(ATTIC, f));
      moved += 1;
    }
  }
}
if (moved) console.log(`moved ${moved} superseded file(s) -> ${ATTIC}`);

execSync(`cp docs/*.md "${join(DEST, "plans")}/"`);
// Never just "nothing to do" — say what was skipped, so a skip can never be
// mistaken for a render again.
if (made) {
  console.log(
    `\ndone: ${made} file(s)${stale ? ` (${stale} were stale)` : ""} -> ${DEST}`,
  );
} else {
  console.log(
    `\nnothing to render — ${skipped} output(s) already current -> ${DEST}` +
      `\n(pass --all to force a re-render anyway)`,
  );
}

// A failure has to be louder than the success line above it and has to change
// the exit code, or a half-finished batch reads as a finished one.
if (failed.length) {
  console.error(
    `\n${failed.length} FAILED and were left as they were on disk:` +
      `\n  ${failed.join(" ")}` +
      `\n\nre-run just those with:\n  node scripts/publish.mjs --all ${failed.join(" ")}`,
  );
  process.exit(1);
}
