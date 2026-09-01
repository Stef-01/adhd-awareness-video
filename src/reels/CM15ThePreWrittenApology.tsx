import { InCommonReel } from "./shared/SlateFour";

/**
 * CM15 — the apology you pre-write. Series CM.
 *
 * The message drafted before the mistake has happened. Almost universal,
 * almost never described, and it is the clearest single artefact of what
 * thirty years of being in trouble does.
 *
 * ✎ Needs a real reader.
 */

export const CM15ThePreWrittenApology: React.FC = () => (
  <InCommonReel
    name="CM15 The apology you pre-write"
    code="CM15"
    length="s"
    headline="You wrote the apology first."
    sub="Before the mistake. Sometimes before the task. Occasionally before agreeing to it at all."
    rows={[{"label": "the draft", "note": "“so sorry, I know I said I would”"}, {"label": "the timing", "note": "written before anything went wrong"}, {"label": "the habit", "note": "thirty years of getting in first"}]}
    first="You are not catastrophising."
    second="You are bracing, and you learned it."
    endLine="Apologising first is a strategy. It was taught."
    endSignature="Somebody trained this, one telling-off at a time, and it worked."
    send="Send this to whoever says you apologise too much."
  />
);
