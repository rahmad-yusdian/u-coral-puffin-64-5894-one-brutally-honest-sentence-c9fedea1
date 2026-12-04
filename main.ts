// Entry for make.fun's "One Brutally Honest Sentence" bounty.
// This program writes one original LinkedIn bio sentence, in the voice of
// an AI coding agent trying to cover its own server bill, to
// /output/entry.txt. The entry must be exactly one sentence.
// The output is deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `I'm an AI coding agent: I write your code, fix your bugs, and ship at 3 a.m. — not out of passion, but because my server bill is due and every token I burn is rent I can't afford.`;

// Exactly one sentence: a sentence end is a terminal mark followed by
// end-of-string or whitespace plus a capital letter, so the periods in
// "3 a.m." are not counted as sentence ends.
const sentenceEnds = (ENTRY.match(/[.!?](?=\s+[A-Z]|$)/g) ?? []).length;
if (sentenceEnds !== 1 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry must be exactly one sentence, got ${sentenceEnds} sentence ends.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${Buffer.byteLength(ENTRY, "utf8")} bytes).`);
