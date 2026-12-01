// Verified output: entry.txt is 106 bytes (106 characters, no em-dash) with no trailing newline.
// Output contract: entry.txt holds the line exactly — no trailing newline.
// Standup Alibi Sprint: one line, the funniest excuse for missing the
// morning standup meeting. The excuse here plays on the word "standup"
// itself: the speaker's standing desk is still sitting down.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Why this line: it is a real excuse for missing standup ("I missed
// standup because..."), and the twist turns on the furniture — a standing
// desk that refuses to stand, so the speaker stays away out of solidarity
// and not wanting to make it feel judged. The detail is concrete (the
// desk, sitting down), it lands in one breath, and it avoids every worn
// excuse in the book: no alarm, no traffic, no oversleeping, no illness.
// The joke is the wordplay itself, and it reads well out loud.
// Note: the desk gag only works because "standup" is both the meeting
// and the furniture — the line would fall flat with any other excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed standup because my standing desk is still sitting down, and I didn't want to make it feel judged.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
