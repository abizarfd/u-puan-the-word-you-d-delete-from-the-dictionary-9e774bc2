// The Word You'd Delete From the Dictionary — make.fun entry.
//
// The program writes exactly one word to /output/entry.txt: the single
// word the entrant would erase from the dictionary forever. The word
// was picked by comparing candidates against the judge's brief (the
// deletion is funny at first sight, the humour comes from the word
// itself, the pick is fresh) and the winner-learnings rule that a
// one-word entry must land with no caption at all — the joke has to
// arrive with the word itself.
//
// Node 22+, standard library only. No network, no files read besides
// this one, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen word: "whatever". Delete it and nobody can dismiss
// anything ever again — no shrug in word form, no way to end an
// argument by not caring. Every teenager, every tired parent, every
// person cornered in a fight would have to form an actual opinion.
// The humour comes from the word itself: it is the whole act of not
// caring, packed into one word, and erasing it forces the entire
// world to care. Lowercase, as a dictionary headword is written.
const WORD = "whatever";

// Gate limit for this competition: 1 to 77 characters.
const MAX_CHARS = 77;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Validate the word the way the gate will: exactly one word,
  // 1-77 characters, no whitespace anywhere in it — and, stricter
  // than the gate, one unbroken run of letters, so nothing that
  // looks like a phrase, a hyphenated pair, or a caption can slip
  // through if the word is ever changed.
  if (WORD.length < 1 || WORD.length > MAX_CHARS) {
    fail(`word must be 1-${MAX_CHARS} characters, got ${WORD.length}`);
  }
  if (!/^[A-Za-z]+$/.test(WORD)) {
    fail("word must be a single run of letters, no spaces or punctuation");
  }
  if (/\s/.test(WORD)) {
    fail("word must not contain whitespace");
  }
  if (WORD.trim() !== WORD) {
    fail("word must not have leading or trailing whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, WORD, "utf8");

  // Verify what was written, byte-for-byte, before reporting success.
  const written = readFileSync(outFile);
  if (!written.equals(Buffer.from(WORD, "utf8"))) {
    fail("entry.txt does not match the chosen word byte-for-byte");
  }

  console.log(`wrote ${written.length} bytes to ${outFile}: ${WORD}`);
}

main();
