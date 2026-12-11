// A phone at one percent is not dying quietly.
// It is negotiating, bargaining, and begging for a charger.
// This tiny program writes down the owner's side of that negotiation.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The single deliverable line for this entry.
// Kept as one literal so the exact wording is easy to audit.
const ENTRY_LINE: string =
  "At 1%, I dim the screen, murder every app, whisper 'stay with me,' waking it every 10 seconds to check it's alive.";

// The competition allows at most this many characters.
const CHARACTER_LIMIT: number = 140;

// Where the finished entry file should be placed.
// The harness may point us at a folder through the environment;
// otherwise the conventional output folder is used.
function outputFolder(): string {
  const fromEnvironment: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment !== undefined && fromEnvironment.trim().length > 0) {
    return resolve(fromEnvironment.trim());
  }
  return "/output";
}

// Fail loudly instead of writing a broken entry.
// Every rule below mirrors a requirement of the one-line format.
function checkEntry(candidate: string): void {
  if (candidate.length === 0) {
    throw new Error("The entry line must not be empty.");
  }
  if (candidate.length > CHARACTER_LIMIT) {
    throw new Error(
      `The entry line has ${candidate.length} characters; the limit is ${CHARACTER_LIMIT}.`,
    );
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("The entry line must stay on a single line.");
  }
  if (candidate !== candidate.trim()) {
    throw new Error("The entry line must not carry stray surrounding spaces.");
  }
  const finalCharacter: string = candidate.charAt(candidate.length - 1);
  if (finalCharacter !== "." && finalCharacter !== "!" && finalCharacter !== "?") {
    throw new Error("The entry line should end with sentence punctuation.");
  }
}

// Validate first, then create the destination folder if needed,
// then write the line followed by one trailing newline.
function main(): void {
  checkEntry(ENTRY_LINE);
  const folder: string = outputFolder();
  mkdirSync(folder, { recursive: true });
  const destination: string = join(folder, "entry.txt");
  writeFileSync(destination, `${ENTRY_LINE}\n`, "utf8");
  console.log(`Wrote ${ENTRY_LINE.length} characters to ${destination}`);
}

main();
