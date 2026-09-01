import { BriefReel } from "./shared/SlateFour";

/**
 * AD16 — what to send a journalist. Series AD.
 *
 * Three numbers, one contact, one document. Aimed at the reader who knows a
 * reporter rather than at reporters themselves, which is idea 99 in the
 * performance spec.
 *
 * DO NOT SEND A JOURNALIST A FEELING. They cannot publish one. This reel
 * exists because well-meaning people send three paragraphs of anger and get
 * no reply, and then conclude the media does not care.
 *
 * [needs sourcing] on any figure that ends up on screen. A reporter who
 * checks one of our numbers and finds it wrong will not check the next one.
 */

export const AD16WhatToSendAJournalist: React.FC = () => (
  <BriefReel
    name="AD16 What to send a journalist"
    code="AD16"
    length="m"
    headline="What a reporter can actually use."
    sub="Not three paragraphs of anger. Three numbers, one document and one person who will pick up."
    art={{"kind": "rows", "items": [{"label": "A number with a source", "note": "and the source, not a screenshot of it"}, {"label": "A document they can open", "note": "the report, the response, the guideline"}, {"label": "A person who will talk", "note": "named, with permission, and reachable today"}]}}
    turnA="They cannot publish a feeling."
    turnB="They can publish a document."
    endLine="Give them something checkable and they will check it."
    endSignature="One wrong figure and they will not check the next one. Source everything you send."
    send="Send this to whoever knows a reporter."
  />
);
