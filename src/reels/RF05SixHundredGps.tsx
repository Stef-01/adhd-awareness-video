import { BriefReel } from "./shared/SlateFour";

/**
 * RF05 — six hundred GPs put their hand up. Series RF.
 *
 * A supply-side number, and a hopeful one, which this library is short of.
 * Nearly six hundred NSW GPs registered interest in the ADHD training.
 *
 * [needs sourcing] on the figure and on what "registered interest" meant in
 * that programme. **Interest is not completion and completion is not
 * capacity** — the reel says so, because otherwise it is the kind of number
 * we criticise other people for using.
 *
 * REVIEW BY: every six months, or when completion figures are published.
 */

export const RF05SixHundredGps: React.FC = () => (
  <BriefReel
    name="RF05 Six hundred GPs put their hand up"
    code="RF05"
    length="s"
    headline="Six hundred GPs volunteered."
    sub="Registered interest in the training, in one state, in the first months it was offered. That is a lot of doctors choosing to take this on."
    art={{"kind": "rows", "items": [{"label": "Registered interest", "note": "nearly six hundred, in NSW"}, {"label": "Completed training", "note": "a different and smaller number"}, {"label": "Actually prescribing", "note": "smaller again, and the one that matters"}]}}
    turnA="Interest is not capacity."
    turnB="It is still the good news."
    endLine="Six hundred doctors chose to take this on."
    endSignature="Interest, completion and capacity are three different numbers. Only one of them helps you."
    send="Send this to whoever thinks GPs do not want this."
  />
);
