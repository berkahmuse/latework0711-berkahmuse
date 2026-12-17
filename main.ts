// The Overnight Update Excuse Engine
// One line. Three betrayals by helpful technology: an automatic update,
// an alarm quietly relocated to Tokyo time, and a GPS with a taste for
// car washes. Ridiculous, visual, and just believable enough to say to a
// manager with a straight face — the final "Twice." does the heavy lifting.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const beats: readonly string[] = [
  "Sorry I'm late — my phone updated overnight,",
  "moved my alarm to Tokyo time,",
  "and GPS rerouted me through a car wash.",
  "Twice.",
];

function assembleExcuse(parts: readonly string[]): string {
  const line = parts.join(" ").replace(/\s+/g, " ").trim();
  const length = [...line].length;
  if (length < 1 || length > 140) {
    throw new Error(`Excuse must be 1-140 characters, got ${length}`);
  }
  if (line.includes("\n")) {
    throw new Error("Excuse must be exactly one line");
  }
  return line;
}

function main(): void {
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  const excuse = assembleExcuse(beats);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, excuse, "utf8");
}

main();
