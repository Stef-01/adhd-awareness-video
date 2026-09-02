import { BriefReel } from "./shared/SlateFour";

/**
 * SV01 — four hundred and eighty people wrote it down. Series SV, the
 * submissions.
 *
 * The block's establishing reel. Not a statistic — a corpus. Four hundred
 * and eighty written submissions from people with lived ADHD experience,
 * made to a parliamentary committee, thematically analysed and published.
 *
 * THE HOUSE RULE FOR THE BLOCK: the n is always on screen. 480 appears in
 * every reel in this series, because the denominator is the entire reason
 * the block exists. Lived experience with a count attached is a finding;
 * without one it is a sentiment, and sentiment is what this category is
 * drowning in.
 *
 * [sourced] Read at source 1 Sep 2026 Hudson, Connell, Kurumlian, Fernandes, Bhurawala &
 * Poulton, International Journal of Environmental Research and Public
 * Health, January 2026, doi:10.3390/ijerph23010123. Open the paper before
 * this ships. Every percentage in this block comes from it and none of them
 * has been read at source yet.
 *
 * DO NOT SAY the submissions are representative. They are self-selected,
 * written by people able to write them, and SV12 is the reel about exactly
 * that.
 */

export const SV01FourHundredAndEighty: React.FC = () => (
  <BriefReel
    name="SV01 Four hundred and eighty people wrote it down"
    code="SV01"
    length="m"
    headline="Four hundred and eighty people wrote it down."
    sub="Written submissions to a Senate inquiry, from people living with it. Somebody read all of them and counted."
    art={{"kind": "stat", "value": "480", "caption": "submissions from people with lived experience", "note": "thematically analysed and published, January 2026"}}
    turnA="It is not a survey and not a poll."
    turnB="It is what people volunteered."
    endLine="They already told you. In writing. To parliament."
    endSignature="Hudson et al., IJERPH, January 2026 — 480 Senate inquiry submissions."
    send="Send this to whoever says there is no evidence."
  />
);
