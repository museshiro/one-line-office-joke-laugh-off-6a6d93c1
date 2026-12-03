// One-Line Office Joke Laugh-Off — make.fun entry
// Writes a single one-line office joke (max 200 chars) to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our all-hands slide said 'Transparency' — then redacted the numbers for confidentiality.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function validate(joke: string): void {
  if (joke.length < 1 || joke.length > 200) {
    throw new Error(
      `Joke must be 1-200 characters, got ${joke.length}.`,
    );
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("Joke must be a single line (no newline characters).");
  }
  // Reject any other control characters that would break the one-line rule.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001F\u007F]/.test(joke)) {
    throw new Error("Joke must not contain control characters.");
  }
  if (joke.trim() !== joke) {
    throw new Error("Joke must not have leading or trailing whitespace.");
  }
}

function main(): void {
  validate(JOKE);
  // Create /output if missing. Never delete the directory itself.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, JOKE + "\n", "utf8");
  console.log(`Wrote ${JOKE.length}-char joke to ${OUT_FILE}`);
}

main();
