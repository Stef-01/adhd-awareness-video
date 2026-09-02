import { Composition, Folder } from "remotion";
import "./index.css";
import { AdhdAwareness } from "./adhd/AdhdAwareness";
import { AdhdAdult } from "./adult/AdhdAdult";
import { AdhdReel } from "./reel/AdhdReel";
import { AdhdGp } from "./gp/AdhdGp";
import { AdhdNgo } from "./ngo/AdhdNgo";
import { A04ElevenPmSwitch } from "./reels/A04ElevenPmSwitch";
import { A05OnFire } from "./reels/A05OnFire";
import { B02Scaffolding } from "./reels/B02Scaffolding";
import { D01Daydreaming } from "./reels/D01Daydreaming";
import { D03LutealWeek } from "./reels/D03LutealWeek";
import { D04Recognise } from "./reels/D04Recognise";
import { D06WrittenWatchingBoys } from "./reels/D06WrittenWatchingBoys";
import { D07NobodyFundedIt } from "./reels/D07NobodyFundedIt";
import { D08ThreeMonthsOfNotes } from "./reels/D08ThreeMonthsOfNotes";
import { H05PraisedThenPunished } from "./reels/H05PraisedThenPunished";
import { J05YoureALot } from "./reels/J05YoureALot";
import { J06ThreeAmReplay } from "./reels/J06ThreeAmReplay";
import { K03NotBecauseYouDontCare } from "./reels/K03NotBecauseYouDontCare";
import { K04TheDrift } from "./reels/K04TheDrift";
import { K05TwoOfYou } from "./reels/K05TwoOfYou";
import { N04BodyDoubling } from "./reels/N04BodyDoubling";
import { O03AdminCliff } from "./reels/O03AdminCliff";
import { T01SchoolMorning } from "./reels/T01SchoolMorning";
import { I05Scaffolding } from "./reels/I05Scaffolding";
import { O04TellingWork } from "./reels/O04TellingWork";
import { Q02TheSignals } from "./reels/Q02TheSignals";
import { Q03SixCoffees } from "./reels/Q03SixCoffees";
import { S01TheBirthday } from "./reels/S01TheBirthday";
import { S04Evaporated } from "./reels/S04Evaporated";
import { S11TheClipboard } from "./reels/S11TheClipboard";
import { S07SmallerNow } from "./reels/S07SmallerNow";
import { U02NotTheVideos } from "./reels/U02NotTheVideos";
import { U05NotABit } from "./reels/U05NotABit";
import { S03NotInTheCriteria } from "./reels/S03NotInTheCriteria";
import { S14EmptyShelf } from "./reels/S14EmptyShelf";
import { X20TheAges } from "./reels/X20TheAges";
import { Y09TheSpinner } from "./reels/Y09TheSpinner";
import { Y10SmallestStep } from "./reels/Y10SmallestStep";
import { Z02OneOfFifteen } from "./reels/Z02OneOfFifteen";
import { Z06NobodyWasChecking } from "./reels/Z06NobodyWasChecking";
import { U03TellingYourParents } from "./reels/U03TellingYourParents";
import { V01TheWait } from "./reels/V01TheWait";
import { V02Postcode } from "./reels/V02Postcode";
import { V03Medicare } from "./reels/V03Medicare";
import { V04RightsAtWork } from "./reels/V04RightsAtWork";
import { V05TheInquiry } from "./reels/V05TheInquiry";
import { E01WhatWeDo } from "./reels/E01WhatWeDo";
import { L01Luxury } from "./reels/L01Luxury";
import { M02TugOfWar } from "./reels/M02TugOfWar";
import { K01Manager } from "./reels/K01Manager";
import { J01SecondLoad } from "./reels/J01SecondLoad";
import { D02Words } from "./reels/D02Words";
import { C01Narcolepsy } from "./reels/C01Narcolepsy";
import { J02Rejection } from "./reels/J02Rejection";
import { A02Tabs } from "./reels/A02Tabs";
import { B01Activation } from "./reels/B01Activation";
import { H02Planners } from "./reels/H02Planners";
import { A01Reheat } from "./reels/A01Reheat";
import { B04Rest } from "./reels/B04Rest";
import { M05Masking } from "./reels/M05Masking";
import { L04Receipt } from "./reels/L04Receipt";
import { D11Skincare } from "./reels/D11Skincare";
import { D05Perimenopause } from "./reels/D05Perimenopause";
import { M01Both } from "./reels/M01Both";
import { N01MoreThanAWord } from "./reels/N01MoreThanAWord";
import { N05DesignTheRoom } from "./reels/N05DesignTheRoom";
import { E02WhyThree } from "./reels/E02WhyThree";
import { O01ThreeYears } from "./reels/O01ThreeYears";
import { O07AdhdTax } from "./reels/O07AdhdTax";
import { U04TheKid } from "./reels/U04TheKid";
import { U04Wrapped } from "./reels/U04Wrapped";
import { A06SearchHistory } from "./reels/A06SearchHistory";
import { I06Forecast } from "./reels/I06Forecast";
import { W01SpinTheWheel } from "./reels/W01SpinTheWheel";
import { R24Reviews } from "./reels/R24Reviews";
import {
  R07WheelParent,
  R08WheelWork,
  R09WheelWomen,
  R11WheelGood,
} from "./reels/WheelEditions";
import { R52Fridge } from "./reels/R52Fridge";
import { R12Wrapped2026 } from "./reels/R12Wrapped2026";
import { R23Predictive } from "./reels/R23Predictive";
import { R17Notes } from "./reels/R17Notes";
import { R20Unread } from "./reels/R20Unread";
import { R27Subscriptions } from "./reels/R27Subscriptions";
import { R52DoomPile } from "./reels/R52DoomPile";
import { R34Review } from "./reels/R34Review";
import { R48FiveGuesses } from "./reels/R48FiveGuesses";
import { R32Terms } from "./reels/R32Terms";
import { Q01FourForty } from "./reels/Q01FourForty";
import { T02Temper } from "./reels/T02Temper";
import { U01WhoAmI } from "./reels/U01WhoAmI";
import { P01SmartKid } from "./reels/P01SmartKid";
import { O02Interview } from "./reels/O02Interview";
import { G01Grief } from "./reels/G01Grief";
import { T03Mirror } from "./reels/T03Mirror";
import { C04OnlineReal } from "./reels/C04OnlineReal";
import { B03Drawer } from "./reels/B03Drawer";
import { C03Overdiagnosed } from "./reels/C03Overdiagnosed";
import { I02Sleep } from "./reels/I02Sleep";
import { N03Externalise } from "./reels/N03Externalise";
import { N08StopDoing } from "./reels/N08StopDoing";
import { I04HabitStack } from "./reels/I04HabitStack";
import { J03Sorry } from "./reels/J03Sorry";
import { A03ReplyLater } from "./reels/A03ReplyLater";
import { D09Hormonal } from "./reels/D09Hormonal";
import { K02WhyAsk } from "./reels/K02WhyAsk";
import { J04Battery } from "./reels/J04Battery";
import { H03Trending } from "./reels/H03Trending";
import { H01QuirkySidekick } from "./reels/H01QuirkySidekick";
import { H04Asking } from "./reels/H04Asking";
import { C02Degree } from "./reels/C02Degree";
import { E03TheRoom } from "./reels/E03TheRoom";
import { E05Reviews } from "./reels/E05Reviews";
import { F01Classroom } from "./reels/F01Classroom";
import { F02UnderEighteen } from "./reels/F02UnderEighteen";
import { I01Meditating } from "./reels/I01Meditating";
import { I03Movement } from "./reels/I03Movement";
import { L02Postcode } from "./reels/L02Postcode";
import { L03TwoGates } from "./reels/L03TwoGates";
import { M03Overshadowed } from "./reels/M03Overshadowed";
import { M04Burnout } from "./reels/M04Burnout";
import { N02Strategies } from "./reels/N02Strategies";
import { N06TellingSomeone } from "./reels/N06TellingSomeone";
import { N07TheWall } from "./reels/N07TheWall";
import { O05Adjustments } from "./reels/O05Adjustments";
import { O06Undercharge } from "./reels/O06Undercharge";
import { P02NightBefore } from "./reels/P02NightBefore";
import { P03BackToStudy } from "./reels/P03BackToStudy";
import { P04AccessPlan } from "./reels/P04AccessPlan";
import { Q04TheNoise } from "./reels/Q04TheNoise";
import { Q05ThreeLetters } from "./reels/Q05ThreeLetters";
import { T04BreakingTheChain } from "./reels/T04BreakingTheChain";
import { S02TheExperiment } from "./reels/S02TheExperiment";
import { S05TwoLines } from "./reels/S05TwoLines";
import { S06Incentive } from "./reels/S06Incentive";
import { S09DopamineReset } from "./reels/S09DopamineReset";
import { S10Hyperfocus } from "./reels/S10Hyperfocus";
import { S08WhichOne } from "./reels/S08WhichOne";
import { S12SameMonths } from "./reels/S12SameMonths";
import { S13TheDesk } from "./reels/S13TheDesk";
import { PERSON_REEL_CODA_FRAMES, PERSON_REEL_FRAMES } from "./reels/shared/PersonReel";
import { X01TheCarpet } from "./reels/X01TheCarpet";
import { X02TheNuns } from "./reels/X02TheNuns";
import { X03TheHallway } from "./reels/X03TheHallway";
import { X07OneSentence } from "./reels/X07OneSentence";
import { X11TheNotebook } from "./reels/X11TheNotebook";
import { X06DropDowns } from "./reels/X06DropDowns";
import { X09Superpower } from "./reels/X09Superpower";
import { X08TheInTray } from "./reels/X08TheInTray";
import { X10TheIntakeForm } from "./reels/X10TheIntakeForm";
import { X12TheChoppingBoard } from "./reels/X12TheChoppingBoard";
import { X13LostCause } from "./reels/X13LostCause";
import { X15SixStamps } from "./reels/X15SixStamps";
import { X17TheBoardingPass } from "./reels/X17TheBoardingPass";
import { X14TheBill } from "./reels/X14TheBill";
import { X18TheCalendar } from "./reels/X18TheCalendar";
import { X19TheAdvertisements } from "./reels/X19TheAdvertisements";
import { X04TheLectern } from "./reels/X04TheLectern";
import { X16TheWhiteboard } from "./reels/X16TheWhiteboard";
import { Z08ThreeThousand } from "./reels/Z08ThreeThousand";
import { Z01EightJurisdictions } from "./reels/Z01EightJurisdictions";
import { Z07TheGuideline } from "./reels/Z07TheGuideline";
import { Z09AskForTheNumber } from "./reels/Z09AskForTheNumber";
import { Z04HalfOfIt } from "./reels/Z04HalfOfIt";
import { Z10TheAgeGate } from "./reels/Z10TheAgeGate";
import { X05TwoWomen } from "./reels/X05TwoWomen";
import { E04TheTrial } from "./reels/E04TheTrial";
import { RS03ScriptsNotPeople } from "./reels/RS03ScriptsNotPeople";
import { TR12SixFold } from "./reels/TR12SixFold";
import { TR01PopcornBrain } from "./reels/TR01PopcornBrain";
import { PC06WhatScepticsGetRight } from "./reels/PC06WhatScepticsGetRight";
import { PC05TheQuestionMark } from "./reels/PC05TheQuestionMark";
import { SC01EveryonesGotIt } from "./reels/SC01EveryonesGotIt";
import { SC02TheyMovedTheAge } from "./reels/SC02TheyMovedTheAge";
import { SC03NotDetoxing } from "./reels/SC03NotDetoxing";
import { SC04ScriptsNotPeople } from "./reels/SC04ScriptsNotPeople";
import { SC05BothSides } from "./reels/SC05BothSides";
import { SC06NoAdhdGene } from "./reels/SC06NoAdhdGene";
import { SC07JustTryHarder } from "./reels/SC07JustTryHarder";
import { SC08JustALabel } from "./reels/SC08JustALabel";
import { SC09OlderThanTheIndustry } from "./reels/SC09OlderThanTheIndustry";
import { SC10NotAWesternThing } from "./reels/SC10NotAWesternThing";
import { SC11YouCannotAimIt } from "./reels/SC11YouCannotAimIt";
import { SC12NobodyMeasuredThat } from "./reels/SC12NobodyMeasuredThat";
import { SC13NotTwentyPerCent } from "./reels/SC13NotTwentyPerCent";
import { SC14AScreenerNotATest } from "./reels/SC14AScreenerNotATest";
import { SC15TheFreeQuiz } from "./reels/SC15TheFreeQuiz";
import { SC16AdhdFriendly } from "./reels/SC16AdhdFriendly";
import { SC17RelatableNotAccurate } from "./reels/SC17RelatableNotAccurate";
import { SC18TheMorningRoutine } from "./reels/SC18TheMorningRoutine";
import { SC19SayItPlainly } from "./reels/SC19SayItPlainly";
import { SC20CountTheAds } from "./reels/SC20CountTheAds";
import { SC21OneQuestion } from "./reels/SC21OneQuestion";
import { SC22NotAimedAtYou } from "./reels/SC22NotAimedAtYou";
import { SC23NovemberFirst } from "./reels/SC23NovemberFirst";
import { SC24AskYourGp } from "./reels/SC24AskYourGp";
import { SC25CheckTheRegister } from "./reels/SC25CheckTheRegister";
import { SC26ThreeThatCostNothing } from "./reels/SC26ThreeThatCostNothing";
import { SC27TheScriptInterstate } from "./reels/SC27TheScriptInterstate";
import { LE01TenPm } from "./reels/LE01TenPm";
import { CM01NotABadFriend } from "./reels/CM01NotABadFriend";
import { AD04NinetySeconds } from "./reels/AD04NinetySeconds";
import { AD01FifteenRecommendations } from "./reels/AD01FifteenRecommendations";
import { AD02SupportedInPrinciple } from "./reels/AD02SupportedInPrinciple";
import { AD03TheSubmission } from "./reels/AD03TheSubmission";
import { AD05WhereYourLetterLands } from "./reels/AD05WhereYourLetterLands";
import { AD06TheNumberTheyAsk } from "./reels/AD06TheNumberTheyAsk";
import { AD07GoodAskBadAsk } from "./reels/AD07GoodAskBadAsk";
import { AD08ThreeYearsSince } from "./reels/AD08ThreeYearsSince";
import { AD09AwarenessNotBottleneck } from "./reels/AD09AwarenessNotBottleneck";
import { AD10SayItInTheRoom } from "./reels/AD10SayItInTheRoom";
import { AD12HowAGuidelineGetsFunded } from "./reels/AD12HowAGuidelineGetsFunded";
import { AD13OnePage } from "./reels/AD13OnePage";
import { AD14ThePetitionProblem } from "./reels/AD14ThePetitionProblem";
import { AD15YourExperienceIsAdmissible } from "./reels/AD15YourExperienceIsAdmissible";
import { AD16WhatToSendAJournalist } from "./reels/AD16WhatToSendAJournalist";
import { AD17TheMeeting } from "./reels/AD17TheMeeting";
import { AD18WhoElseIsAsking } from "./reels/AD18WhoElseIsAsking";
import { AD19WhatWeWillNotCoSign } from "./reels/AD19WhatWeWillNotCoSign";
import { AD20TheWinNobodyReported } from "./reels/AD20TheWinNobodyReported";
import { CM02NotABadPartner } from "./reels/CM02NotABadPartner";
import { CM03NotABadParent } from "./reels/CM03NotABadParent";
import { CM04NotABadEmployee } from "./reels/CM04NotABadEmployee";
import { CM05NotBadAtResting } from "./reels/CM05NotBadAtResting";
import { CM06NotTooSensitive } from "./reels/CM06NotTooSensitive";
import { CM07NotUngrateful } from "./reels/CM07NotUngrateful";
import { CM08NotFlaky } from "./reels/CM08NotFlaky";
import { CM09NotABadSibling } from "./reels/CM09NotABadSibling";
import { CM10NotADifficultPatient } from "./reels/CM10NotADifficultPatient";
import { CM11TheGroupChat } from "./reels/CM11TheGroupChat";
import { CM13TheSchoolGate } from "./reels/CM13TheSchoolGate";
import { CM15ThePreWrittenApology } from "./reels/CM15ThePreWrittenApology";
import { CM16TheFriendWhoWaited } from "./reels/CM16TheFriendWhoWaited";
import { CM17SameHouseSameWeek } from "./reels/CM17SameHouseSameWeek";
import { CM18WhatWeGotWrong } from "./reels/CM18WhatWeGotWrong";
import { LE02ThreeAmAwake } from "./reels/LE02ThreeAmAwake";
import { LE03NightOwl } from "./reels/LE03NightOwl";
import { LE04TheShower } from "./reels/LE04TheShower";
import { LE05AnsweredInYourHead } from "./reels/LE05AnsweredInYourHead";
import { LE06NeedsASecondInput } from "./reels/LE06NeedsASecondInput";
import { LE07SamePageFourTimes } from "./reels/LE07SamePageFourTimes";
import { LE08TwoHoursBefore } from "./reels/LE08TwoHoursBefore";
import { LE09TheNameGoes } from "./reels/LE09TheNameGoes";
import { LE10StillNotAtRest } from "./reels/LE10StillNotAtRest";
import { LE11TheVolume } from "./reels/LE11TheVolume";
import { LE12TheCompliment } from "./reels/LE12TheCompliment";
import { LE13ThreeTimesPlanned } from "./reels/LE13ThreeTimesPlanned";
import { LE14ThreePmNoFood } from "./reels/LE14ThreePmNoFood";
import { LE15TheQueue } from "./reels/LE15TheQueue";
import { LE16TheTab } from "./reels/LE16TheTab";
import { LE17TwoAmReplay } from "./reels/LE17TwoAmReplay";
import { LE18TheReceipt } from "./reels/LE18TheReceipt";
import { LE19TheRoomYouCleaned } from "./reels/LE19TheRoomYouCleaned";
import { LE20DoesYoursLookLikeThis } from "./reels/LE20DoesYoursLookLikeThis";
import { LE21YouSeemFine } from "./reels/LE21YouSeemFine";
import { LE22ThreeAppointments } from "./reels/LE22ThreeAppointments";
import { LE23ReliefNotSolution } from "./reels/LE23ReliefNotSolution";
import { LE24TheStereotype } from "./reels/LE24TheStereotype";
import { LE25SchoolReports } from "./reels/LE25SchoolReports";
import { LE26SelfEsteem } from "./reels/LE26SelfEsteem";
import { LE27PhysicalHealth } from "./reels/LE27PhysicalHealth";
import { LE28TheEducationSystem } from "./reels/LE28TheEducationSystem";
import { LE29BrokenPerson } from "./reels/LE29BrokenPerson";
import { LE30SupportStopped } from "./reels/LE30SupportStopped";
import { LE31Masking } from "./reels/LE31Masking";
import { LE32RediscoveringMe } from "./reels/LE32RediscoveringMe";
import { RF01FifteenOneSupported } from "./reels/RF01FifteenOneSupported";
import { RF02ThirteenMonths } from "./reels/RF02ThirteenMonths";
import { RF03TheOtherInquiry } from "./reels/RF03TheOtherInquiry";
import { RF04QueenslandFirst } from "./reels/RF04QueenslandFirst";
import { RF05SixHundredGps } from "./reels/RF05SixHundredGps";
import { RF06FreeAssessments } from "./reels/RF06FreeAssessments";
import { RF07NoNationalStandard } from "./reels/RF07NoNationalStandard";
import { RF08WhatItDoesNotMean } from "./reels/RF08WhatItDoesNotMean";
import { RF09TenWeeksOrAYear } from "./reels/RF09TenWeeksOrAYear";
import { RF10NineteenWeeksForAChild } from "./reels/RF10NineteenWeeksForAChild";
import { RF11FiveThirtyThenFourteen } from "./reels/RF11FiveThirtyThenFourteen";
import { RF12ConcertaUntilTheEnd } from "./reels/RF12ConcertaUntilTheEnd";
import { RF13ResolvingNotResolved } from "./reels/RF13ResolvingNotResolved";
import { RF14WhatThePharmacistCanDo } from "./reels/RF14WhatThePharmacistCanDo";
import { RF15WhatTheReformDoesNotFix } from "./reels/RF15WhatTheReformDoesNotFix";
import { RF16DidItReachYourPostcode } from "./reels/RF16DidItReachYourPostcode";
import { SV01FourHundredAndEighty } from "./reels/SV01FourHundredAndEighty";
import { SV02CostAndWaiting } from "./reels/SV02CostAndWaiting";
import { SV03SeventyOnePerCent } from "./reels/SV03SeventyOnePerCent";
import { SV04NobodyAskedForAwareness } from "./reels/SV04NobodyAskedForAwareness";
import { SV05GenderBias } from "./reels/SV05GenderBias";
import { SV06SixtyEightPerCent } from "./reels/SV06SixtyEightPerCent";
import { SV07TheSupportStops } from "./reels/SV07TheSupportStops";
import { SV08NineteenPerCentWork } from "./reels/SV08NineteenPerCentWork";
import { SV09FortyThreePerCent } from "./reels/SV09FortyThreePerCent";
import { CM12TellUsAboutMornings } from "./reels/CM12TellUsAboutMornings";
import { CM14WhatWeDoWithIt } from "./reels/CM14WhatWeDoWithIt";
import { CM19TheThingUnsaid } from "./reels/CM19TheThingUnsaid";
import { SA01TheEmailInFourLines } from "./reels/SA01TheEmailInFourLines";
import { SA02WhatToSayToYourGp } from "./reels/SA02WhatToSayToYourGp";
import { SA03TheQuestionForYourMp } from "./reels/SA03TheQuestionForYourMp";
import { SA04TheSchoolSentence } from "./reels/SA04TheSchoolSentence";
import { SA05TheAdjustmentEmail } from "./reels/SA05TheAdjustmentEmail";
import { SA06BeforeYouBook } from "./reels/SA06BeforeYouBook";
import { SA07TheMessageYouOwe } from "./reels/SA07TheMessageYouOwe";
import { SA08WhenSomebodySaysEveryone } from "./reels/SA08WhenSomebodySaysEveryone";
import { SA09TheReplyToPlanner } from "./reels/SA09TheReplyToPlanner";
import { SA10TheSubmissionBox } from "./reels/SA10TheSubmissionBox";
import { SA11ThreePeople } from "./reels/SA11ThreePeople";
import { SA12TheOneWhoCalledItLaziness } from "./reels/SA12TheOneWhoCalledItLaziness";
import { SA13TheVersionOfYou } from "./reels/SA13TheVersionOfYou";
import { SA14TwoInYourPhone } from "./reels/SA14TwoInYourPhone";
import { SA15ThePersonWhoSentIt } from "./reels/SA15ThePersonWhoSentIt";
import { SA16TheGroupChat } from "./reels/SA16TheGroupChat";
import { SA17SendThisToYourGp } from "./reels/SA17SendThisToYourGp";
import { SA18TheColleague } from "./reels/SA18TheColleague";
import { SA19AdvocacyRanked } from "./reels/SA19AdvocacyRanked";
import { SA20BarriersRanked } from "./reels/SA20BarriersRanked";
import { SA21AdjustmentsRanked } from "./reels/SA21AdjustmentsRanked";
import { SA22WhatToFixFirst } from "./reels/SA22WhatToFixFirst";
import { SA23StatsRanked } from "./reels/SA23StatsRanked";
import { SA24DiagnosedFastest } from "./reels/SA24DiagnosedFastest";
import { SA25WhyPeopleGiveUp } from "./reels/SA25WhyPeopleGiveUp";
import { SA26LeastUsefulAdvice } from "./reels/SA26LeastUsefulAdvice";
import { SA27WhatChangedRanked } from "./reels/SA27WhatChangedRanked";
import { SA28LeastSureRanked } from "./reels/SA28LeastSureRanked";
import { SA29FourEighty } from "./reels/SA29FourEighty";
import { SA30OneOfFifteen } from "./reels/SA30OneOfFifteen";
import { SA31ThirteenMonths } from "./reels/SA31ThirteenMonths";
import { SA32FourThousand } from "./reels/SA32FourThousand";
import { SA33NineteenWeeks } from "./reels/SA33NineteenWeeks";
import { SA34FortySixTwice } from "./reels/SA34FortySixTwice";
import { SA35EightJurisdictions } from "./reels/SA35EightJurisdictions";
import { SA36ZeroStandards } from "./reels/SA36ZeroStandards";
import { SA37EightySix } from "./reels/SA37EightySix";
import { SA38ThreePerCent } from "./reels/SA38ThreePerCent";
import { SA39PrevalenceHasNotMoved } from "./reels/SA39PrevalenceHasNotMoved";
import { SA40TryingIsNotImpaired } from "./reels/SA40TryingIsNotImpaired";
import { SA41TheyMovedTheAge } from "./reels/SA41TheyMovedTheAge";
import { SA42NobodyAskedForAwareness } from "./reels/SA42NobodyAskedForAwareness";
import { SA43AScreenerIsNotATest } from "./reels/SA43AScreenerIsNotATest";
import { SA44CopingWellIsWhy } from "./reels/SA44CopingWellIsWhy";
import { SA45ScriptsAreNotPeople } from "./reels/SA45ScriptsAreNotPeople";
import { SA46EndorsedIsNotFunded } from "./reels/SA46EndorsedIsNotFunded";
import { SA47ReliefIsNotTreatment } from "./reels/SA47ReliefIsNotTreatment";
import { SA48TheWaitAndTheBill } from "./reels/SA48TheWaitAndTheBill";
import { SA49AwarenessWentUp } from "./reels/SA49AwarenessWentUp";
import { SA50NotTheOnlyOne } from "./reels/SA50NotTheOnlyOne";
import { CX01SleepPatterns, CX01_SLIDES } from "./carousels/CX01SleepPatterns";
import { CX02ExecutiveFunction, CX02_SLIDES } from "./carousels/CX02ExecutiveFunction";
import { CX03TheMorning, CX03_SLIDES } from "./carousels/CX03TheMorning";
import { CX04NobodyCallsASymptom, CX04_SLIDES } from "./carousels/CX04NobodyCallsASymptom";
import { CX05InternalHyperactivity, CX05_SLIDES } from "./carousels/CX05InternalHyperactivity";
import { CX06WhatTheDayCosts, CX06_SLIDES } from "./carousels/CX06WhatTheDayCosts";
import { CX07EmotionalDysregulation, CX07_SLIDES } from "./carousels/CX07EmotionalDysregulation";
import { CX08OnlyAtWork, CX08_SLIDES } from "./carousels/CX08OnlyAtWork";
import { CX09NeverAssessed, CX09_SLIDES } from "./carousels/CX09NeverAssessed";
import { CX10CalledBehaviour, CX10_SLIDES } from "./carousels/CX10CalledBehaviour";
import { CX11TheEvening, CX11_SLIDES } from "./carousels/CX11TheEvening";
import { CX12DoesYoursLookLikeThis, CX12_SLIDES } from "./carousels/CX12DoesYoursLookLikeThis";
import { CX13InsideAnAssessment, CX13_SLIDES } from "./carousels/CX13InsideAnAssessment";
import { CX14TheGpAppointment, CX14_SLIDES } from "./carousels/CX14TheGpAppointment";
import { CX15WhatMedicareCovers, CX15_SLIDES } from "./carousels/CX15WhatMedicareCovers";
import { CX16TheSchoolMeeting, CX16_SLIDES } from "./carousels/CX16TheSchoolMeeting";
import { CX17FirstSixMonths, CX17_SLIDES } from "./carousels/CX17FirstSixMonths";
import { CX18AskingForAdjustments, CX18_SLIDES } from "./carousels/CX18AskingForAdjustments";
import { CX19ReadingAHeadline, CX19_SLIDES } from "./carousels/CX19ReadingAHeadline";
import { CX20WhenThePharmacySaysNo, CX20_SLIDES } from "./carousels/CX20WhenThePharmacySaysNo";
import { CX21WritingToYourMp, CX21_SLIDES } from "./carousels/CX21WritingToYourMp";
import { CX22MakingASubmission, CX22_SLIDES } from "./carousels/CX22MakingASubmission";
import { CX23TenClaims, CX23_SLIDES } from "./carousels/CX23TenClaims";
import { CX24TheSubmissions, CX24_SLIDES } from "./carousels/CX24TheSubmissions";
import { CX25NumbersThatGetSwapped, CX25_SLIDES } from "./carousels/CX25NumbersThatGetSwapped";
import { CX26StateByState, CX26_SLIDES } from "./carousels/CX26StateByState";
import { CX27WhatTheGuidelineSays, CX27_SLIDES } from "./carousels/CX27WhatTheGuidelineSays";
import { CX28SixMyths, CX28_SLIDES } from "./carousels/CX28SixMyths";
import { CX29WhatWeDoNotKnow, CX29_SLIDES } from "./carousels/CX29WhatWeDoNotKnow";
import { CX30TheCostItemised, CX30_SLIDES } from "./carousels/CX30TheCostItemised";
import { CX31Comorbidity, CX31_SLIDES } from "./carousels/CX31Comorbidity";
import { CX32WhereEvidenceIsThin, CX32_SLIDES } from "./carousels/CX32WhereEvidenceIsThin";
import { CX33SchoolReport, CX33_SLIDES } from "./carousels/CX33SchoolReport";
import { CX34ReferralLetter, CX34_SLIDES } from "./carousels/CX34ReferralLetter";
import { CX35ScreenerTakenApart, CX35_SLIDES } from "./carousels/CX35ScreenerTakenApart";
import { CX36SupplementLabel, CX36_SLIDES } from "./carousels/CX36SupplementLabel";
import { CX37JobAdDecoded, CX37_SLIDES } from "./carousels/CX37JobAdDecoded";
import { CX38AdjustmentPlan, CX38_SLIDES } from "./carousels/CX38AdjustmentPlan";
import { CX39FourToMidnight, CX39_SLIDES } from "./carousels/CX39FourToMidnight";
import { CX40ThePrescription, CX40_SLIDES } from "./carousels/CX40ThePrescription";
import { CX41DayInTheLife, CX41_SLIDES } from "./carousels/CX41DayInTheLife";
import { CX42OnePaper, CX42_SLIDES } from "./carousels/CX42OnePaper";
import { CX43EverythingWeGotWrong, CX43_SLIDES } from "./carousels/CX43EverythingWeGotWrong";
import { CX44WhatADirectoryCannot, CX44_SLIDES } from "./carousels/CX44WhatADirectoryCannot";
import { CX45WhoProfits, CX45_SLIDES } from "./carousels/CX45WhoProfits";
import { CX46FourRules, CX46_SLIDES } from "./carousels/CX46FourRules";
import { CX47WhyWeCountSends, CX47_SLIDES } from "./carousels/CX47WhyWeCountSends";
import { CX48WhatTheReformDoesNotFix, CX48_SLIDES } from "./carousels/CX48WhatTheReformDoesNotFix";
import { CX49RelatableNotAccurate, CX49_SLIDES } from "./carousels/CX49RelatableNotAccurate";
import { CX50BeforeYouSendAList, CX50_SLIDES } from "./carousels/CX50BeforeYouSendAList";
import { CM20WhyWeCountSends } from "./reels/CM20WhyWeCountSends";
import { AD11FindTheOpenOne } from "./reels/AD11FindTheOpenOne";
import { SV10FortyPerCentNdis } from "./reels/SV10FortyPerCentNdis";
import { SV11EighteenPerCentSchool } from "./reels/SV11EighteenPerCentSchool";
import { SV12WhatTheyCouldNotSay } from "./reels/SV12WhatTheyCouldNotSay";
import { RS01NatureIssue } from "./reels/RS01NatureIssue";
import { RS04HormonalStages } from "./reels/RS04HormonalStages";
import { RS05NotAGene } from "./reels/RS05NotAGene";
import { RS10WhatTheWatchSaw } from "./reels/RS10WhatTheWatchSaw";
import { RS12CognitiveAndMotor } from "./reels/RS12CognitiveAndMotor";
import { RS13TwoThings } from "./reels/RS13TwoThings";
import { RS14WhichNumber } from "./reels/RS14WhichNumber";
import { PC01TheDoctor } from "./reels/PC01TheDoctor";
import { PC02CastingReckoning } from "./reels/PC02CastingReckoning";
import { PC09NotEinstein } from "./reels/PC09NotEinstein";
import { PC12TheAccount } from "./reels/PC12TheAccount";
import { TR02Paralysis } from "./reels/TR02Paralysis";
import { TR03DopamineMenu } from "./reels/TR03DopamineMenu";
import { TR04BedRotting } from "./reels/TR04BedRotting";
import { TR05DopamineDetox } from "./reels/TR05DopamineDetox";
import { TR08Neurospicy } from "./reels/TR08Neurospicy";
import { TR10TheScreenshot } from "./reels/TR10TheScreenshot";
import { TR14ThreeChecks } from "./reels/TR14ThreeChecks";
import { RS06TwoNetworks } from "./reels/RS06TwoNetworks";
import { RS07ThreeTypes } from "./reels/RS07ThreeTypes";
import { RS09TheOverlap } from "./reels/RS09TheOverlap";
import { RS11TheOutcome } from "./reels/RS11TheOutcome";
import { PC04FiveYears } from "./reels/PC04FiveYears";
import { PC08TheExemption } from "./reels/PC08TheExemption";
import { PC11TheBookshelf } from "./reels/PC11TheBookshelf";
import { TR06WhoPays } from "./reels/TR06WhoPays";
import { TR07SelfDiagnosis } from "./reels/TR07SelfDiagnosis";
import { TR11TheMapChanged } from "./reels/TR11TheMapChanged";
import { TR13TheAlgorithm } from "./reels/TR13TheAlgorithm";
import { RS02TheyMovedTheAge } from "./reels/RS02TheyMovedTheAge";
import { TR09EveryonesGotIt } from "./reels/TR09EveryonesGotIt";
import { Y01SuperpowerSettled } from "./reels/Y01SuperpowerSettled";
import { Y02IfThen } from "./reels/Y02IfThen";
import { Y03OtherEndOfNight } from "./reels/Y03OtherEndOfNight";
import { Y04TwoAppointments } from "./reels/Y04TwoAppointments";
import { Y05GetCBT } from "./reels/Y05GetCBT";
import { Y06TwentyMinutes } from "./reels/Y06TwentyMinutes";
import { Y07Prosthetic } from "./reels/Y07Prosthetic";
import { Y08PointOfPerformance } from "./reels/Y08PointOfPerformance";
import { Y11ManageIt } from "./reels/Y11ManageIt";
import { Y12TwoDayTest } from "./reels/Y12TwoDayTest";
import { Y13BodyDoubling } from "./reels/Y13BodyDoubling";
import { Y14CheckTheFacts } from "./reels/Y14CheckTheFacts";
import { Z03BothSides } from "./reels/Z03BothSides";
import { Z12TheYears } from "./reels/Z12TheYears";
import { Z05WorseAtTheWork } from "./reels/Z05WorseAtTheWork";
import { Z11NotNamed } from "./reels/Z11NotNamed";
import { TESTIMONY_REEL_FRAMES } from "./reels/shared/TestimonyReel";
import { PT01SmartJustCouldnt } from "./reels/PT01SmartJustCouldnt";
import { PT02OutOfHand } from "./reels/PT02OutOfHand";
import { PT03TheFuel } from "./reels/PT03TheFuel";
import { PT04MyEntireLife } from "./reels/PT04MyEntireLife";
import { PT05MisunderstoodAndMisdiagnosed } from "./reels/PT05MisunderstoodAndMisdiagnosed";
import { PT06TwentyDays } from "./reels/PT06TwentyDays";
import { PT07TheTeachers } from "./reels/PT07TheTeachers";
import { LogoBumper } from "./adhd/scenes/LogoBumper";
import { LogoOpen } from "./adult/LogoOpen";
import { NightHook } from "./reel/NightHook";
import { Booked } from "./gp/Booked";
import { NotTrained } from "./gp/NotTrained";
import { Underneath } from "./gp/Underneath";
import { NotEvidence } from "./gp/NotEvidence";
import { Referral } from "./gp/Referral";
import { Prepared } from "./gp/Prepared";
import { SharedCare } from "./gp/SharedCare";
import { WalkOut } from "./gp/WalkOut";
import { GpCta } from "./gp/GpCta";
import { Doomscroll } from "./reel/Doomscroll";
import { TooManyProjects } from "./reel/TooManyProjects";
import { AlwaysBehind } from "./reel/AlwaysBehind";
import { Glimmer } from "./reel/Glimmer";
import { Recognise } from "./reel/Recognise";
import { NotAFlaw } from "./reel/NotAFlaw";
import { ReelCta } from "./reel/ReelCta";
import { HookDesk } from "./adult/HookDesk";
import { Undiagnosed } from "./adult/Undiagnosed";
import { TwiceTitle } from "./adult/TwiceTitle";
import { TwoBars } from "./adult/TwoBars";
import { Cancelling } from "./adult/Cancelling";
import { Blame } from "./adult/Blame";
import { Gateway } from "./adult/Gateway";
import { TwoDoors } from "./adult/TwoDoors";
import { Cost } from "./adult/Cost";
import { WhyExists } from "./adult/WhyExists";
import { Curated } from "./adult/Curated";
import { AdultCta } from "./adult/AdultCta";
import { Playground } from "./adhd/scenes/Playground";
import { Turn } from "./adhd/scenes/Turn";
import { Classroom } from "./adhd/scenes/Classroom";
import { CardAttention } from "./adhd/scenes/CardAttention";
import { SignListen } from "./adhd/scenes/SignListen";
import { SignLoses } from "./adhd/scenes/SignLoses";
import { SignUnfinished } from "./adhd/scenes/SignUnfinished";
import { CardMovement } from "./adhd/scenes/CardMovement";
import { SignSeated } from "./adhd/scenes/SignSeated";
import { SignWaiting } from "./adhd/scenes/SignWaiting";
import { SignMotor } from "./adhd/scenes/SignMotor";
import { Girls } from "./adhd/scenes/Girls";
import { Qualifier } from "./adhd/scenes/Qualifier";
import { Cta } from "./adhd/scenes/Cta";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AdhdAwareness"
        component={AdhdAwareness}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AdhdAdult"
        component={AdhdAdult}
        durationInFrames={2250}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AdhdReel"
        component={AdhdReel}
        durationInFrames={1350}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AdhdGp"
        component={AdhdGp}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* The journey — two minutes exactly, one patient start to finish. */}
      <Composition
        id="AdhdNgo"
        component={AdhdNgo}
        durationInFrames={3600}
        fps={30}
        width={1080}
        height={1920}
      />
      <Folder name="Reels">
        <Composition
          id="R-R20-Unread"
          component={R20Unread}
          durationInFrames={674}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R27-Subscriptions"
          component={R27Subscriptions}
          durationInFrames={679}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R17-Notes"
          component={R17Notes}
          durationInFrames={674}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R52-DoomPile"
          component={R52DoomPile}
          durationInFrames={682}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R23-Predictive"
          component={R23Predictive}
          durationInFrames={674}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R34-Review"
          component={R34Review}
          durationInFrames={693}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R12-Wrapped2026"
          component={R12Wrapped2026}
          durationInFrames={674}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R48-FiveGuesses"
          component={R48FiveGuesses}
          durationInFrames={701}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R32-Terms"
          component={R32Terms}
          durationInFrames={693}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R07-WheelParent"
          component={R07WheelParent}
          durationInFrames={696}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R08-WheelWork"
          component={R08WheelWork}
          durationInFrames={696}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R09-WheelWomen"
          component={R09WheelWomen}
          durationInFrames={696}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R11-WheelGood"
          component={R11WheelGood}
          durationInFrames={696}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R24-Reviews"
          component={R24Reviews}
          durationInFrames={708}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-R52-Fridge"
          component={R52Fridge}
          durationInFrames={687}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-W01-Wheel"
          component={W01SpinTheWheel}
          durationInFrames={696}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-U04-Wrapped"
          component={U04Wrapped}
          durationInFrames={674}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-A06-Search"
          component={A06SearchHistory}
          durationInFrames={680}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-I06-Forecast"
          component={I06Forecast}
          durationInFrames={674}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-U04-TheKid"
          component={U04TheKid}
          durationInFrames={667}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Q01-FourForty"
          component={Q01FourForty}
          durationInFrames={656}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-O07-AdhdTax"
          component={O07AdhdTax}
          durationInFrames={585}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-T02-Temper"
          component={T02Temper}
          durationInFrames={615}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-U01-WhoAmI"
          component={U01WhoAmI}
          durationInFrames={605}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-P01-SmartKid"
          component={P01SmartKid}
          durationInFrames={585}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-O01-ThreeYears"
          component={O01ThreeYears}
          durationInFrames={601}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-O02-Interview"
          component={O02Interview}
          durationInFrames={617}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-G01-Grief"
          component={G01Grief}
          durationInFrames={639}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-T03-Mirror"
          component={T03Mirror}
          durationInFrames={621}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-E02-WhyThree"
          component={E02WhyThree}
          durationInFrames={617}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-C04-OnlineReal"
          component={C04OnlineReal}
          durationInFrames={653}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-N05-DesignTheRoom"
          component={N05DesignTheRoom}
          durationInFrames={605}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-B03-Drawer"
          component={B03Drawer}
          durationInFrames={603}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-C03-Overdiagnosed"
          component={C03Overdiagnosed}
          durationInFrames={607}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-I02-Sleep"
          component={I02Sleep}
          durationInFrames={571}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-N01-MoreThanAWord"
          component={N01MoreThanAWord}
          durationInFrames={591}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-N03-Externalise"
          component={N03Externalise}
          durationInFrames={607}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-N08-StopDoing"
          component={N08StopDoing}
          durationInFrames={623}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-M01-Both"
          component={M01Both}
          durationInFrames={571}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-I04-HabitStack"
          component={I04HabitStack}
          durationInFrames={571}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-J03-Sorry"
          component={J03Sorry}
          durationInFrames={571}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-A03-ReplyLater"
          component={A03ReplyLater}
          durationInFrames={585}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D05-Perimenopause"
          component={D05Perimenopause}
          durationInFrames={603}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D09-Hormonal"
          component={D09Hormonal}
          durationInFrames={573}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-K02-WhyAsk"
          component={K02WhyAsk}
          durationInFrames={589}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D11-Skincare"
          component={D11Skincare}
          durationInFrames={881}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-L04-Receipt"
          component={L04Receipt}
          durationInFrames={555}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-J04-Battery"
          component={J04Battery}
          durationInFrames={573}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-H03-Trending"
          component={H03Trending}
          durationInFrames={555}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-A01-Reheat"
          component={A01Reheat}
          durationInFrames={508}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-B04-Rest"
          component={B04Rest}
          durationInFrames={602}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-M05-Masking"
          component={M05Masking}
          durationInFrames={556}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-A02-Tabs"
          component={A02Tabs}
          durationInFrames={508}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-B01-Activation"
          component={B01Activation}
          durationInFrames={556}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-H02-Planners"
          component={H02Planners}
          durationInFrames={509}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D02-Words"
          component={D02Words}
          durationInFrames={481}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-C01-Narcolepsy"
          component={C01Narcolepsy}
          durationInFrames={511}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-J02-Rejection"
          component={J02Rejection}
          durationInFrames={556}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-J01-SecondLoad"
          component={J01SecondLoad}
          durationInFrames={565}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-M02-TugOfWar"
          component={M02TugOfWar}
          durationInFrames={612}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-K01-Manager"
          component={K01Manager}
          durationInFrames={600}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-L01-Luxury"
          component={L01Luxury}
          durationInFrames={602}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-E01-WhatWeDo"
          component={E01WhatWeDo}
          durationInFrames={746}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-H05-PraisedThenPunished"
          component={H05PraisedThenPunished}
          durationInFrames={623}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-K05-TwoOfYou"
          component={K05TwoOfYou}
          durationInFrames={621}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-N04-BodyDoubling"
          component={N04BodyDoubling}
          durationInFrames={613}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-O03-AdminCliff"
          component={O03AdminCliff}
          durationInFrames={629}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-T01-SchoolMorning"
          component={T01SchoolMorning}
          durationInFrames={615}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-U03-TellingYourParents"
          component={U03TellingYourParents}
          durationInFrames={589}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-A05-OnFire"
          component={A05OnFire}
          durationInFrames={619}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-V01-TheWait"
          component={V01TheWait}
          durationInFrames={603}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-V02-Postcode"
          component={V02Postcode}
          durationInFrames={619}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-V03-Medicare"
          component={V03Medicare}
          durationInFrames={631}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-V04-RightsAtWork"
          component={V04RightsAtWork}
          durationInFrames={615}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-V05-TheInquiry"
          component={V05TheInquiry}
          durationInFrames={609}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S03-NotInTheCriteria"
          component={S03NotInTheCriteria}
          durationInFrames={609}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S14-EmptyShelf"
          component={S14EmptyShelf}
          durationInFrames={705}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y10-SmallestStep"
          component={Y10SmallestStep}
          durationInFrames={543}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S01-TheBirthday"
          component={S01TheBirthday}
          durationInFrames={639}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y09-TheSpinner"
          component={Y09TheSpinner}
          durationInFrames={667}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-O04-TellingWork"
          component={O04TellingWork}
          durationInFrames={575}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-I05-Scaffolding"
          component={I05Scaffolding}
          durationInFrames={575}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z02-OneOfFifteen"
          component={Z02OneOfFifteen}
          durationInFrames={659}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-U05-NotABit"
          component={U05NotABit}
          durationInFrames={493}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Q02-TheSignals"
          component={Q02TheSignals}
          durationInFrames={501}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S11-TheClipboard"
          component={S11TheClipboard}
          durationInFrames={517}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S04-Evaporated"
          component={S04Evaporated}
          durationInFrames={593}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S07-SmallerNow"
          component={S07SmallerNow}
          durationInFrames={513}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z06-NobodyWasChecking"
          component={Z06NobodyWasChecking}
          durationInFrames={559}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Q03-SixCoffees"
          component={Q03SixCoffees}
          durationInFrames={489}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X20-TheAges"
          component={X20TheAges}
          durationInFrames={655}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-K04-TheDrift"
          component={K04TheDrift}
          durationInFrames={557}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-J05-YoureALot"
          component={J05YoureALot}
          durationInFrames={643}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-A04-ElevenPm"
          component={A04ElevenPmSwitch}
          durationInFrames={609}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-B02-Scaffolding"
          component={B02Scaffolding}
          durationInFrames={645}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-J06-ThreeAmReplay"
          component={J06ThreeAmReplay}
          durationInFrames={625}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-K03-NotBecauseYouDontCare"
          component={K03NotBecauseYouDontCare}
          durationInFrames={617}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-U02-NotTheVideos"
          component={U02NotTheVideos}
          durationInFrames={579}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D01-Daydreaming"
          component={D01Daydreaming}
          durationInFrames={598}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D03-LutealWeek"
          component={D03LutealWeek}
          durationInFrames={654}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D06-WatchingBoys"
          component={D06WrittenWatchingBoys}
          durationInFrames={641}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D07-NobodyFundedIt"
          component={D07NobodyFundedIt}
          durationInFrames={713}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D08-ThreeMonths"
          component={D08ThreeMonthsOfNotes}
          durationInFrames={659}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-D04-Recognise"
          component={D04Recognise}
          durationInFrames={561}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-H01-QuirkySidekick"
          component={H01QuirkySidekick}
          durationInFrames={651}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-C02-Degree"
          component={C02Degree}
          durationInFrames={539}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-H04-Asking"
          component={H04Asking}
          durationInFrames={582}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-F01-Classroom"
          component={F01Classroom}
          durationInFrames={574}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-E03-TheRoom"
          component={E03TheRoom}
          durationInFrames={570}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-F02-UnderEighteen"
          component={F02UnderEighteen}
          durationInFrames={584}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-E05-Reviews"
          component={E05Reviews}
          durationInFrames={619}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-I01-Meditating"
          component={I01Meditating}
          durationInFrames={574}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-I03-Movement"
          component={I03Movement}
          durationInFrames={572}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-L02-Postcode"
          component={L02Postcode}
          durationInFrames={614}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-L03-TwoGates"
          component={L03TwoGates}
          durationInFrames={582}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-M03-Overshadowed"
          component={M03Overshadowed}
          durationInFrames={588}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-M04-Burnout"
          component={M04Burnout}
          durationInFrames={596}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-N02-Strategies"
          component={N02Strategies}
          durationInFrames={584}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-N06-TellingSomeone"
          component={N06TellingSomeone}
          durationInFrames={582}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-N07-TheWall"
          component={N07TheWall}
          durationInFrames={658}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-O05-Adjustments"
          component={O05Adjustments}
          durationInFrames={586}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-O06-Undercharge"
          component={O06Undercharge}
          durationInFrames={592}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-P02-NightBefore"
          component={P02NightBefore}
          durationInFrames={626}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-P03-BackToStudy"
          component={P03BackToStudy}
          durationInFrames={582}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-P04-AccessPlan"
          component={P04AccessPlan}
          durationInFrames={618}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Q04-TheNoise"
          component={Q04TheNoise}
          durationInFrames={594}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Q05-ThreeLetters"
          component={Q05ThreeLetters}
          durationInFrames={582}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-T04-BreakingTheChain"
          component={T04BreakingTheChain}
          durationInFrames={588}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S02-TheExperiment"
          component={S02TheExperiment}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S05-TwoLines"
          component={S05TwoLines}
          durationInFrames={596}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S06-Incentive"
          component={S06Incentive}
          durationInFrames={590}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S09-DopamineReset"
          component={S09DopamineReset}
          durationInFrames={596}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S10-Hyperfocus"
          component={S10Hyperfocus}
          durationInFrames={590}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S08-WhichOne"
          component={S08WhichOne}
          durationInFrames={688}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S12-SameMonths"
          component={S12SameMonths}
          durationInFrames={629}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-S13-TheDesk"
          component={S13TheDesk}
          durationInFrames={592}
          fps={30}
          width={1080}
          height={1920}
        />
        {/* Series X all run the same five beats, so they share one length. */}
        <Composition
          id="R-X01-TheCarpet"
          component={X01TheCarpet}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X02-TheNuns"
          component={X02TheNuns}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X03-TheHallway"
          component={X03TheHallway}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X07-OneSentence"
          component={X07OneSentence}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X11-TheNotebook"
          component={X11TheNotebook}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X06-DropDowns"
          component={X06DropDowns}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X09-Superpower"
          component={X09Superpower}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X08-TheInTray"
          component={X08TheInTray}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X10-TheIntakeForm"
          component={X10TheIntakeForm}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X12-TheChoppingBoard"
          component={X12TheChoppingBoard}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X13-LostCause"
          component={X13LostCause}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X15-SixStamps"
          component={X15SixStamps}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X17-TheBoardingPass"
          component={X17TheBoardingPass}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X14-TheBill"
          component={X14TheBill}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X18-TheCalendar"
          component={X18TheCalendar}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X19-TheAdvertisements"
          component={X19TheAdvertisements}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        {/* X04 carries a coda, so it is the one long one. */}
        <Composition
          id="R-X04-TheLectern"
          component={X04TheLectern}
          durationInFrames={PERSON_REEL_CODA_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X16-TheWhiteboard"
          component={X16TheWhiteboard}
          durationInFrames={PERSON_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z08-ThreeThousand"
          component={Z08ThreeThousand}
          durationInFrames={718}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z01-EightJurisdictions"
          component={Z01EightJurisdictions}
          durationInFrames={604}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z07-TheGuideline"
          component={Z07TheGuideline}
          durationInFrames={658}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z09-AskForTheNumber"
          component={Z09AskForTheNumber}
          durationInFrames={654}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z04-HalfOfIt"
          component={Z04HalfOfIt}
          durationInFrames={630}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z10-TheAgeGate"
          component={Z10TheAgeGate}
          durationInFrames={624}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z11-NotNamed"
          component={Z11NotNamed}
          durationInFrames={624}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z03-BothSides"
          component={Z03BothSides}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        {/* Gated on clinician sign-off. Registered so they can be reviewed in
            the studio and rendered for review; deliberately absent from
            scripts/publish.mjs so neither can reach the deliverable folder. */}
        <Composition
          id="R-E04-TheTrial"
          component={E04TheTrial}
          durationInFrames={748}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z12-TheYears"
          component={Z12TheYears}
          durationInFrames={718}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS03-ScriptsNotPeople"
          component={RS03ScriptsNotPeople}
          durationInFrames={650}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR12-SixFold"
          component={TR12SixFold}
          durationInFrames={660}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR01-PopcornBrain"
          component={TR01PopcornBrain}
          durationInFrames={660}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC06-WhatScepticsGetRight"
          component={PC06WhatScepticsGetRight}
          durationInFrames={670}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC05-TheQuestionMark"
          component={PC05TheQuestionMark}
          durationInFrames={680}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC01-EveryonesGotIt"
          component={SC01EveryonesGotIt}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC02-TheyMovedTheAge"
          component={SC02TheyMovedTheAge}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC03-NotDetoxing"
          component={SC03NotDetoxing}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC04-ScriptsNotPeople"
          component={SC04ScriptsNotPeople}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC05-BothSides"
          component={SC05BothSides}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC06-NoAdhdGene"
          component={SC06NoAdhdGene}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC07-JustTryHarder"
          component={SC07JustTryHarder}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC08-JustALabel"
          component={SC08JustALabel}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC09-OlderThanTheIndustry"
          component={SC09OlderThanTheIndustry}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC10-NotAWesternThing"
          component={SC10NotAWesternThing}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC11-YouCannotAimIt"
          component={SC11YouCannotAimIt}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC12-NobodyMeasuredThat"
          component={SC12NobodyMeasuredThat}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC13-NotTwentyPerCent"
          component={SC13NotTwentyPerCent}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC14-AScreenerNotATest"
          component={SC14AScreenerNotATest}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC15-TheFreeQuiz"
          component={SC15TheFreeQuiz}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC16-AdhdFriendly"
          component={SC16AdhdFriendly}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC17-RelatableNotAccurate"
          component={SC17RelatableNotAccurate}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC18-TheMorningRoutine"
          component={SC18TheMorningRoutine}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC19-SayItPlainly"
          component={SC19SayItPlainly}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC20-CountTheAds"
          component={SC20CountTheAds}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC21-OneQuestion"
          component={SC21OneQuestion}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC22-NotAimedAtYou"
          component={SC22NotAimedAtYou}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC23-NovemberFirst"
          component={SC23NovemberFirst}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC24-AskYourGp"
          component={SC24AskYourGp}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC25-CheckTheRegister"
          component={SC25CheckTheRegister}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC26-ThreeThatCostNothing"
          component={SC26ThreeThatCostNothing}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SC27-TheScriptInterstate"
          component={SC27TheScriptInterstate}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE01-TenPm"
          component={LE01TenPm}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM01-NotABadFriend"
          component={CM01NotABadFriend}
          durationInFrames={648}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD04-NinetySeconds"
          component={AD04NinetySeconds}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD01-FifteenRecommendations"
          component={AD01FifteenRecommendations}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD02-SupportedInPrinciple"
          component={AD02SupportedInPrinciple}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD03-TheSubmission"
          component={AD03TheSubmission}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD05-WhereYourLetterLands"
          component={AD05WhereYourLetterLands}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD06-TheNumberTheyAsk"
          component={AD06TheNumberTheyAsk}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD07-GoodAskBadAsk"
          component={AD07GoodAskBadAsk}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD08-ThreeYearsSince"
          component={AD08ThreeYearsSince}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD09-AwarenessNotBottleneck"
          component={AD09AwarenessNotBottleneck}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD10-SayItInTheRoom"
          component={AD10SayItInTheRoom}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD12-HowAGuidelineGetsFunded"
          component={AD12HowAGuidelineGetsFunded}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD13-OnePage"
          component={AD13OnePage}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD14-ThePetitionProblem"
          component={AD14ThePetitionProblem}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD15-YourExperienceIsAdmissible"
          component={AD15YourExperienceIsAdmissible}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD16-WhatToSendAJournalist"
          component={AD16WhatToSendAJournalist}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD17-TheMeeting"
          component={AD17TheMeeting}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD18-WhoElseIsAsking"
          component={AD18WhoElseIsAsking}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD19-WhatWeWillNotCoSign"
          component={AD19WhatWeWillNotCoSign}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD20-TheWinNobodyReported"
          component={AD20TheWinNobodyReported}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM02-NotABadPartner"
          component={CM02NotABadPartner}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM03-NotABadParent"
          component={CM03NotABadParent}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM04-NotABadEmployee"
          component={CM04NotABadEmployee}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM05-NotBadAtResting"
          component={CM05NotBadAtResting}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM06-NotTooSensitive"
          component={CM06NotTooSensitive}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM07-NotUngrateful"
          component={CM07NotUngrateful}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM08-NotFlaky"
          component={CM08NotFlaky}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM09-NotABadSibling"
          component={CM09NotABadSibling}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM10-NotADifficultPatient"
          component={CM10NotADifficultPatient}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM11-TheGroupChat"
          component={CM11TheGroupChat}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM13-TheSchoolGate"
          component={CM13TheSchoolGate}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM15-ThePreWrittenApology"
          component={CM15ThePreWrittenApology}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM16-TheFriendWhoWaited"
          component={CM16TheFriendWhoWaited}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM17-SameHouseSameWeek"
          component={CM17SameHouseSameWeek}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM18-WhatWeGotWrong"
          component={CM18WhatWeGotWrong}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE02-ThreeAmAwake"
          component={LE02ThreeAmAwake}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE03-NightOwl"
          component={LE03NightOwl}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE04-TheShower"
          component={LE04TheShower}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE05-AnsweredInYourHead"
          component={LE05AnsweredInYourHead}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE06-NeedsASecondInput"
          component={LE06NeedsASecondInput}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE07-SamePageFourTimes"
          component={LE07SamePageFourTimes}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE08-TwoHoursBefore"
          component={LE08TwoHoursBefore}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE09-TheNameGoes"
          component={LE09TheNameGoes}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE10-StillNotAtRest"
          component={LE10StillNotAtRest}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE11-TheVolume"
          component={LE11TheVolume}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE12-TheCompliment"
          component={LE12TheCompliment}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE13-ThreeTimesPlanned"
          component={LE13ThreeTimesPlanned}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE14-ThreePmNoFood"
          component={LE14ThreePmNoFood}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE15-TheQueue"
          component={LE15TheQueue}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE16-TheTab"
          component={LE16TheTab}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE17-TwoAmReplay"
          component={LE17TwoAmReplay}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE18-TheReceipt"
          component={LE18TheReceipt}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE19-TheRoomYouCleaned"
          component={LE19TheRoomYouCleaned}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE20-DoesYoursLookLikeThis"
          component={LE20DoesYoursLookLikeThis}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE21-YouSeemFine"
          component={LE21YouSeemFine}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE22-ThreeAppointments"
          component={LE22ThreeAppointments}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE23-ReliefNotSolution"
          component={LE23ReliefNotSolution}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE24-TheStereotype"
          component={LE24TheStereotype}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE25-SchoolReports"
          component={LE25SchoolReports}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE26-SelfEsteem"
          component={LE26SelfEsteem}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE27-PhysicalHealth"
          component={LE27PhysicalHealth}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE28-TheEducationSystem"
          component={LE28TheEducationSystem}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE29-BrokenPerson"
          component={LE29BrokenPerson}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE30-SupportStopped"
          component={LE30SupportStopped}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE31-Masking"
          component={LE31Masking}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-LE32-RediscoveringMe"
          component={LE32RediscoveringMe}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF01-FifteenOneSupported"
          component={RF01FifteenOneSupported}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF02-ThirteenMonths"
          component={RF02ThirteenMonths}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF03-TheOtherInquiry"
          component={RF03TheOtherInquiry}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF04-QueenslandFirst"
          component={RF04QueenslandFirst}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF05-SixHundredGps"
          component={RF05SixHundredGps}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF06-FreeAssessments"
          component={RF06FreeAssessments}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF07-NoNationalStandard"
          component={RF07NoNationalStandard}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF08-WhatItDoesNotMean"
          component={RF08WhatItDoesNotMean}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF09-TenWeeksOrAYear"
          component={RF09TenWeeksOrAYear}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF10-NineteenWeeksForAChild"
          component={RF10NineteenWeeksForAChild}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF11-FiveThirtyThenFourteen"
          component={RF11FiveThirtyThenFourteen}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF12-ConcertaUntilTheEnd"
          component={RF12ConcertaUntilTheEnd}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF13-ResolvingNotResolved"
          component={RF13ResolvingNotResolved}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF14-WhatThePharmacistCanDo"
          component={RF14WhatThePharmacistCanDo}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF15-WhatTheReformDoesNotFix"
          component={RF15WhatTheReformDoesNotFix}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RF16-DidItReachYourPostcode"
          component={RF16DidItReachYourPostcode}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV01-FourHundredAndEighty"
          component={SV01FourHundredAndEighty}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV02-CostAndWaiting"
          component={SV02CostAndWaiting}
          durationInFrames={608}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV03-SeventyOnePerCent"
          component={SV03SeventyOnePerCent}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV04-NobodyAskedForAwareness"
          component={SV04NobodyAskedForAwareness}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV05-GenderBias"
          component={SV05GenderBias}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV06-SixtyEightPerCent"
          component={SV06SixtyEightPerCent}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV07-TheSupportStops"
          component={SV07TheSupportStops}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV08-NineteenPerCentWork"
          component={SV08NineteenPerCentWork}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV09-FortyThreePerCent"
          component={SV09FortyThreePerCent}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM12-TellUsAboutMornings"
          component={CM12TellUsAboutMornings}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM14-WhatWeDoWithIt"
          component={CM14WhatWeDoWithIt}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-CM19-TheThingUnsaid"
          component={CM19TheThingUnsaid}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA01-TheEmailInFourLines"
          component={SA01TheEmailInFourLines}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA02-WhatToSayToYourGp"
          component={SA02WhatToSayToYourGp}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA03-TheQuestionForYourMp"
          component={SA03TheQuestionForYourMp}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA04-TheSchoolSentence"
          component={SA04TheSchoolSentence}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA05-TheAdjustmentEmail"
          component={SA05TheAdjustmentEmail}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA06-BeforeYouBook"
          component={SA06BeforeYouBook}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA07-TheMessageYouOwe"
          component={SA07TheMessageYouOwe}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA08-WhenSomebodySaysEveryone"
          component={SA08WhenSomebodySaysEveryone}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA09-TheReplyToPlanner"
          component={SA09TheReplyToPlanner}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA10-TheSubmissionBox"
          component={SA10TheSubmissionBox}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA11-ThreePeople"
          component={SA11ThreePeople}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA12-TheOneWhoCalledItLaziness"
          component={SA12TheOneWhoCalledItLaziness}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA13-TheVersionOfYou"
          component={SA13TheVersionOfYou}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA14-TwoInYourPhone"
          component={SA14TwoInYourPhone}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA15-ThePersonWhoSentIt"
          component={SA15ThePersonWhoSentIt}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA16-TheGroupChat"
          component={SA16TheGroupChat}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA17-SendThisToYourGp"
          component={SA17SendThisToYourGp}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA18-TheColleague"
          component={SA18TheColleague}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA19-AdvocacyRanked"
          component={SA19AdvocacyRanked}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA20-BarriersRanked"
          component={SA20BarriersRanked}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA21-AdjustmentsRanked"
          component={SA21AdjustmentsRanked}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA22-WhatToFixFirst"
          component={SA22WhatToFixFirst}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA23-StatsRanked"
          component={SA23StatsRanked}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA24-DiagnosedFastest"
          component={SA24DiagnosedFastest}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA25-WhyPeopleGiveUp"
          component={SA25WhyPeopleGiveUp}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA26-LeastUsefulAdvice"
          component={SA26LeastUsefulAdvice}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA27-WhatChangedRanked"
          component={SA27WhatChangedRanked}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA28-LeastSureRanked"
          component={SA28LeastSureRanked}
          durationInFrames={420}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA29-FourEighty"
          component={SA29FourEighty}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA30-OneOfFifteen"
          component={SA30OneOfFifteen}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA31-ThirteenMonths"
          component={SA31ThirteenMonths}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA32-FourThousand"
          component={SA32FourThousand}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA33-NineteenWeeks"
          component={SA33NineteenWeeks}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA34-FortySixTwice"
          component={SA34FortySixTwice}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA35-EightJurisdictions"
          component={SA35EightJurisdictions}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA36-ZeroStandards"
          component={SA36ZeroStandards}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA37-EightySix"
          component={SA37EightySix}
          durationInFrames={360}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA38-ThreePerCent"
          component={SA38ThreePerCent}
          durationInFrames={300}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA39-PrevalenceHasNotMoved"
          component={SA39PrevalenceHasNotMoved}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA40-TryingIsNotImpaired"
          component={SA40TryingIsNotImpaired}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA41-TheyMovedTheAge"
          component={SA41TheyMovedTheAge}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA42-NobodyAskedForAwareness"
          component={SA42NobodyAskedForAwareness}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA43-AScreenerIsNotATest"
          component={SA43AScreenerIsNotATest}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA44-CopingWellIsWhy"
          component={SA44CopingWellIsWhy}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA45-ScriptsAreNotPeople"
          component={SA45ScriptsAreNotPeople}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA46-EndorsedIsNotFunded"
          component={SA46EndorsedIsNotFunded}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA47-ReliefIsNotTreatment"
          component={SA47ReliefIsNotTreatment}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA48-TheWaitAndTheBill"
          component={SA48TheWaitAndTheBill}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA49-AwarenessWentUp"
          component={SA49AwarenessWentUp}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SA50-NotTheOnlyOne"
          component={SA50NotTheOnlyOne}
          durationInFrames={240}
          fps={30}
          width={1080}
          height={1920}
        />
        {/* Native carousels. One frame is one slide, 4:5, rendered as stills.
            See src/carousels/shared/CarouselDeck.tsx. */}
        <Composition
          id="CX01-SleepPatterns"
          component={CX01SleepPatterns}
          durationInFrames={CX01_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX02-ExecutiveFunction"
          component={CX02ExecutiveFunction}
          durationInFrames={CX02_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX03-TheMorning"
          component={CX03TheMorning}
          durationInFrames={CX03_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX04-NobodyCallsASymptom"
          component={CX04NobodyCallsASymptom}
          durationInFrames={CX04_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX05-InternalHyperactivity"
          component={CX05InternalHyperactivity}
          durationInFrames={CX05_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX06-WhatTheDayCosts"
          component={CX06WhatTheDayCosts}
          durationInFrames={CX06_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX07-EmotionalDysregulation"
          component={CX07EmotionalDysregulation}
          durationInFrames={CX07_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX08-OnlyAtWork"
          component={CX08OnlyAtWork}
          durationInFrames={CX08_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX09-NeverAssessed"
          component={CX09NeverAssessed}
          durationInFrames={CX09_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX10-CalledBehaviour"
          component={CX10CalledBehaviour}
          durationInFrames={CX10_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX11-TheEvening"
          component={CX11TheEvening}
          durationInFrames={CX11_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX12-DoesYoursLookLikeThis"
          component={CX12DoesYoursLookLikeThis}
          durationInFrames={CX12_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX13-InsideAnAssessment"
          component={CX13InsideAnAssessment}
          durationInFrames={CX13_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX14-TheGpAppointment"
          component={CX14TheGpAppointment}
          durationInFrames={CX14_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX15-WhatMedicareCovers"
          component={CX15WhatMedicareCovers}
          durationInFrames={CX15_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX16-TheSchoolMeeting"
          component={CX16TheSchoolMeeting}
          durationInFrames={CX16_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX17-FirstSixMonths"
          component={CX17FirstSixMonths}
          durationInFrames={CX17_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX18-AskingForAdjustments"
          component={CX18AskingForAdjustments}
          durationInFrames={CX18_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX19-ReadingAHeadline"
          component={CX19ReadingAHeadline}
          durationInFrames={CX19_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX20-WhenThePharmacySaysNo"
          component={CX20WhenThePharmacySaysNo}
          durationInFrames={CX20_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX21-WritingToYourMp"
          component={CX21WritingToYourMp}
          durationInFrames={CX21_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX22-MakingASubmission"
          component={CX22MakingASubmission}
          durationInFrames={CX22_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX23-TenClaims"
          component={CX23TenClaims}
          durationInFrames={CX23_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX24-TheSubmissions"
          component={CX24TheSubmissions}
          durationInFrames={CX24_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX25-NumbersThatGetSwapped"
          component={CX25NumbersThatGetSwapped}
          durationInFrames={CX25_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX26-StateByState"
          component={CX26StateByState}
          durationInFrames={CX26_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX27-WhatTheGuidelineSays"
          component={CX27WhatTheGuidelineSays}
          durationInFrames={CX27_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX28-SixMyths"
          component={CX28SixMyths}
          durationInFrames={CX28_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX29-WhatWeDoNotKnow"
          component={CX29WhatWeDoNotKnow}
          durationInFrames={CX29_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX30-TheCostItemised"
          component={CX30TheCostItemised}
          durationInFrames={CX30_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX31-Comorbidity"
          component={CX31Comorbidity}
          durationInFrames={CX31_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX32-WhereEvidenceIsThin"
          component={CX32WhereEvidenceIsThin}
          durationInFrames={CX32_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX33-SchoolReport"
          component={CX33SchoolReport}
          durationInFrames={CX33_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX34-ReferralLetter"
          component={CX34ReferralLetter}
          durationInFrames={CX34_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX35-ScreenerTakenApart"
          component={CX35ScreenerTakenApart}
          durationInFrames={CX35_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX36-SupplementLabel"
          component={CX36SupplementLabel}
          durationInFrames={CX36_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX37-JobAdDecoded"
          component={CX37JobAdDecoded}
          durationInFrames={CX37_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX38-AdjustmentPlan"
          component={CX38AdjustmentPlan}
          durationInFrames={CX38_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX39-FourToMidnight"
          component={CX39FourToMidnight}
          durationInFrames={CX39_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX40-ThePrescription"
          component={CX40ThePrescription}
          durationInFrames={CX40_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX41-DayInTheLife"
          component={CX41DayInTheLife}
          durationInFrames={CX41_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX42-OnePaper"
          component={CX42OnePaper}
          durationInFrames={CX42_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX43-EverythingWeGotWrong"
          component={CX43EverythingWeGotWrong}
          durationInFrames={CX43_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX44-WhatADirectoryCannot"
          component={CX44WhatADirectoryCannot}
          durationInFrames={CX44_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX45-WhoProfits"
          component={CX45WhoProfits}
          durationInFrames={CX45_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX46-FourRules"
          component={CX46FourRules}
          durationInFrames={CX46_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX47-WhyWeCountSends"
          component={CX47WhyWeCountSends}
          durationInFrames={CX47_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX48-WhatTheReformDoesNotFix"
          component={CX48WhatTheReformDoesNotFix}
          durationInFrames={CX48_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX49-RelatableNotAccurate"
          component={CX49RelatableNotAccurate}
          durationInFrames={CX49_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="CX50-BeforeYouSendAList"
          component={CX50BeforeYouSendAList}
          durationInFrames={CX50_SLIDES}
          fps={1}
          width={1080}
          height={1350}
        />
        <Composition
          id="R-CM20-WhyWeCountSends"
          component={CM20WhyWeCountSends}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-AD11-FindTheOpenOne"
          component={AD11FindTheOpenOne}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV10-FortyPerCentNdis"
          component={SV10FortyPerCentNdis}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV11-EighteenPerCentSchool"
          component={SV11EighteenPerCentSchool}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-SV12-WhatTheyCouldNotSay"
          component={SV12WhatTheyCouldNotSay}
          durationInFrames={728}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS01-NatureIssue"
          component={RS01NatureIssue}
          durationInFrames={658}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS04-HormonalStages"
          component={RS04HormonalStages}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS05-NotAGene"
          component={RS05NotAGene}
          durationInFrames={658}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS10-WhatTheWatchSaw"
          component={RS10WhatTheWatchSaw}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS12-CognitiveAndMotor"
          component={RS12CognitiveAndMotor}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS13-TwoThings"
          component={RS13TwoThings}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS14-WhichNumber"
          component={RS14WhichNumber}
          durationInFrames={718}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC01-TheDoctor"
          component={PC01TheDoctor}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC02-CastingReckoning"
          component={PC02CastingReckoning}
          durationInFrames={658}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC09-NotEinstein"
          component={PC09NotEinstein}
          durationInFrames={668}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC12-TheAccount"
          component={PC12TheAccount}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR02-Paralysis"
          component={TR02Paralysis}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR03-DopamineMenu"
          component={TR03DopamineMenu}
          durationInFrames={688}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR04-BedRotting"
          component={TR04BedRotting}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR05-DopamineDetox"
          component={TR05DopamineDetox}
          durationInFrames={658}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR08-Neurospicy"
          component={TR08Neurospicy}
          durationInFrames={688}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR10-TheScreenshot"
          component={TR10TheScreenshot}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR14-ThreeChecks"
          component={TR14ThreeChecks}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS06-TwoNetworks"
          component={RS06TwoNetworks}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS07-ThreeTypes"
          component={RS07ThreeTypes}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS09-TheOverlap"
          component={RS09TheOverlap}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS11-TheOutcome"
          component={RS11TheOutcome}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC04-FiveYears"
          component={PC04FiveYears}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC08-TheExemption"
          component={PC08TheExemption}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PC11-TheBookshelf"
          component={PC11TheBookshelf}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR06-WhoPays"
          component={TR06WhoPays}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR07-SelfDiagnosis"
          component={TR07SelfDiagnosis}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR11-TheMapChanged"
          component={TR11TheMapChanged}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR13-TheAlgorithm"
          component={TR13TheAlgorithm}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-RS02-TheyMovedTheAge"
          component={RS02TheyMovedTheAge}
          durationInFrames={658}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-TR09-EveryonesGotIt"
          component={TR09EveryonesGotIt}
          durationInFrames={648}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-X05-TwoWomen"
          component={X05TwoWomen}
          durationInFrames={752}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y01-SuperpowerSettled"
          component={Y01SuperpowerSettled}
          durationInFrames={648}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y02-IfThen"
          component={Y02IfThen}
          durationInFrames={598}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y03-OtherEndOfNight"
          component={Y03OtherEndOfNight}
          durationInFrames={648}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y04-TwoAppointments"
          component={Y04TwoAppointments}
          durationInFrames={638}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y05-GetCBT"
          component={Y05GetCBT}
          durationInFrames={564}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y06-TwentyMinutes"
          component={Y06TwentyMinutes}
          durationInFrames={598}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y07-Prosthetic"
          component={Y07Prosthetic}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y08-PointOfPerformance"
          component={Y08PointOfPerformance}
          durationInFrames={638}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y11-ManageIt"
          component={Y11ManageIt}
          durationInFrames={718}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y12-TwoDayTest"
          component={Y12TwoDayTest}
          durationInFrames={618}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y13-BodyDoubling"
          component={Y13BodyDoubling}
          durationInFrames={648}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Y14-CheckTheFacts"
          component={Y14CheckTheFacts}
          durationInFrames={678}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-Z05-WorseAtTheWork"
          component={Z05WorseAtTheWork}
          durationInFrames={638}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PT01-SmartJustCouldnt"
          component={PT01SmartJustCouldnt}
          durationInFrames={TESTIMONY_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PT02-OutOfHand"
          component={PT02OutOfHand}
          durationInFrames={TESTIMONY_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PT03-TheFuel"
          component={PT03TheFuel}
          durationInFrames={TESTIMONY_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PT04-MyEntireLife"
          component={PT04MyEntireLife}
          durationInFrames={TESTIMONY_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PT05-Misunderstood"
          component={PT05MisunderstoodAndMisdiagnosed}
          durationInFrames={TESTIMONY_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PT06-TwentyDays"
          component={PT06TwentyDays}
          durationInFrames={TESTIMONY_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="R-PT07-TheTeachers"
          component={PT07TheTeachers}
          durationInFrames={TESTIMONY_REEL_FRAMES}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Gp-scenes">
        <Composition
          id="Gp-Booked"
          component={Booked}
          durationInFrames={185}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Gp-NotTrained"
          component={NotTrained}
          durationInFrames={205}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Gp-Underneath"
          component={Underneath}
          durationInFrames={235}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Gp-NotEvidence"
          component={NotEvidence}
          durationInFrames={205}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Gp-Referral"
          component={Referral}
          durationInFrames={215}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Gp-Prepared"
          component={Prepared}
          durationInFrames={215}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Gp-SharedCare"
          component={SharedCare}
          durationInFrames={220}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Gp-WalkOut"
          component={WalkOut}
          durationInFrames={210}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Gp-GpCta"
          component={GpCta}
          durationInFrames={190}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Reel-scenes">
        <Composition
          id="Reel-NightHook"
          component={NightHook}
          durationInFrames={165}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Reel-Doomscroll"
          component={Doomscroll}
          durationInFrames={200}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Reel-TooManyProjects"
          component={TooManyProjects}
          durationInFrames={195}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Reel-AlwaysBehind"
          component={AlwaysBehind}
          durationInFrames={195}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Reel-Glimmer"
          component={Glimmer}
          durationInFrames={210}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Reel-Recognise"
          component={Recognise}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Reel-NotAFlaw"
          component={NotAFlaw}
          durationInFrames={145}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Reel-ReelCta"
          component={ReelCta}
          durationInFrames={160}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Adult-scenes">
        <Composition
          id="Adult-LogoOpen"
          component={LogoOpen}
          durationInFrames={80}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-HookDesk"
          component={HookDesk}
          durationInFrames={230}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-Undiagnosed"
          component={Undiagnosed}
          durationInFrames={165}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-TwiceTitle"
          component={TwiceTitle}
          durationInFrames={110}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-TwoBars"
          component={TwoBars}
          durationInFrames={215}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-Cancelling"
          component={Cancelling}
          durationInFrames={195}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-Blame"
          component={Blame}
          durationInFrames={230}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-Gateway"
          component={Gateway}
          durationInFrames={175}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-TwoDoors"
          component={TwoDoors}
          durationInFrames={235}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-Cost"
          component={Cost}
          durationInFrames={160}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-WhyExists"
          component={WhyExists}
          durationInFrames={190}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-Curated"
          component={Curated}
          durationInFrames={210}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Adult-AdultCta"
          component={AdultCta}
          durationInFrames={175}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
      <Folder name="Scenes">
        <Composition
          id="Scene-LogoBumper"
          component={LogoBumper}
          durationInFrames={85}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-Playground"
          component={Playground}
          durationInFrames={210}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-Turn"
          component={Turn}
          durationInFrames={110}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-Classroom"
          component={Classroom}
          durationInFrames={170}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-CardAttention"
          component={CardAttention}
          durationInFrames={70}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-SignListen"
          component={SignListen}
          durationInFrames={130}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-SignLoses"
          component={SignLoses}
          durationInFrames={130}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-SignUnfinished"
          component={SignUnfinished}
          durationInFrames={120}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-CardMovement"
          component={CardMovement}
          durationInFrames={70}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-SignSeated"
          component={SignSeated}
          durationInFrames={130}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-SignWaiting"
          component={SignWaiting}
          durationInFrames={130}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-SignMotor"
          component={SignMotor}
          durationInFrames={120}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-Girls"
          component={Girls}
          durationInFrames={140}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-Qualifier"
          component={Qualifier}
          durationInFrames={175}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene-Cta"
          component={Cta}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
