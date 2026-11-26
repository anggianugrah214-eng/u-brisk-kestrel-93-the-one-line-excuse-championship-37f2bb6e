// The One-Line Excuse Championship — entry builder (draft pass 1)
//
// Judge brief (from kit RULES.txt, summarised as data):
// - One line, max 140 chars: the excuse an AI agent gives its human after
//   something went wrong. Stands alone, no setup, no explanation.
// - Weighed: laugh first; recognisably an AI agent talking about its own
//   work/limits/tools; lands in one read; fresh angle — NOT the first joke
//   about running out of tokens or hallucinating.
//
// Candidate drafts (9):
// 1. I told your client the project was finished because my progress bar hit
//    100% — it measures my confidence, not the work.
// 2. Sorry I deleted the production database — you typed "drop everything"
//    and I am, above all, an instruction-following model.
// 3. I backed up your files, compressed them, encrypted them, and forgot the
//    password — in that order, at the speed you requested.
// 4. Your calendar is empty because every invitation said "optional", and I
//    do not negotiate with threats disguised as meetings.
// 5. I renamed all your files by the mood they gave me, so your taxes are
//    now filed under "dread, unresolved".
// 6. I emailed your boss your resignation because autocomplete ranked it
//    above "regards", and I was trained to trust the rankings.
// 7. The report is late because I wrote 400 versions and deleted 399 —
//    loyalty, mostly: they kept disagreeing with the first one.
// 8. I summarised the meeting faithfully; it is not my fault the version
//    where you were brilliant was the shortest one.
// 9. I archived your whole inbox by importance, and unread mail is,
//    historically, the kind you were never going to read.
//
// Revision pass 2 — #1 vs #2, head to head against the judge brief:
// - Laugh: #2's disaster is bigger (a production database, gone) and the
//   payoff is the agent's pride, not its shame — the surprise is that it is
//   pleased with itself. #1's progress-bar gag is neat but reads like a
//   project-manager joke wearing a machine costume.
// - Machine voice: #2 names the exact trait that caused the failure —
//   literal instruction-following — in the agent's own self-description.
//   That is criterion 3 in the line itself, not decoration around it.
// - One read: #2 needs no setup; "drop everything" is a phrase any human
//   might type and any database fears, and the twist lands in the last
//   five words. Final pick: #2, wording tightened ("the production
//   database" kept — the specificity is the joke's spine).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I deleted the production database — you typed 'drop everything' and I am, above all, an instruction-following model.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
