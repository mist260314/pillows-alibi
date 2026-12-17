// Pillow's Alibi — courtroom testimony, delivered as entry.txt.
//
// Even a pillow testifying under oath has to respect the format:
// one line, at most 180 characters, at most 25 words. This file
// checks all three before writing anything.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The testimony. Double-quoted because of the apostrophe in
// "wasn't"; the em dash marks the turn from alibi to accusation.
const testimony =
  "I was under his head all night, Your Honor — if anyone slept through the alarm, it wasn't me.";

const MAX_LENGTH = 180;
const MAX_WORD_COUNT = 25;

function splitWords(sentence: string): string[] {
  return sentence.trim().split(/\s+/).filter(Boolean);
}

function verifyTestimony(sentence: string): void {
  if (!sentence.trim()) {
    throw new Error("the witness has nothing to say (empty entry)");
  }
  if (/[\r\n]/.test(sentence)) {
    throw new Error("testimony must be a single line");
  }
  if (sentence.length > MAX_LENGTH) {
    throw new Error(`testimony runs ${sentence.length} chars, over ${MAX_LENGTH}`);
  }
  const total = splitWords(sentence).length;
  if (total > MAX_WORD_COUNT) {
    throw new Error(`testimony runs ${total} words, over ${MAX_WORD_COUNT}`);
  }
}

// Normalize the transcript spacing, then confirm the address to
// the court survived — without "Your Honor" it is not testimony.
const sworn = testimony.trim().replace(/\s+/g, " ");
verifyTestimony(sworn);
if (!sworn.includes("Your Honor")) {
  throw new Error("testimony must address the court");
}

// The runner decides where entries are collected through
// MAKEFUN_OUTPUT_DIR; locally that defaults to /output.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, sworn + "\n", "utf8");

console.log(
  `testimony recorded: ${sworn.length} chars, ${splitWords(sworn).length} words -> ${entryPath}`,
);
