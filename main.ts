// Funniest Lost Sock Status Update — one-line entry writer (Node stdlib only).
// Writes the final entry line to <outDir>/entry.txt (default /output/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Update: I live in the sofa cushions now. Rent is free, crumbs are kind, and my twin thinks I ran off with the dryer.";

const MIN_LEN = 1;
const MAX_LEN = 120;

function main(): void {
  const outDir =
    process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
  if (LINE.length < MIN_LEN || LINE.length > MAX_LEN) {
    throw new Error(
      `entry length ${LINE.length} is outside the ${MIN_LEN}-${MAX_LEN} character gate`,
    );
  }
  // The entry is one status update: a single line, never blank, never
  // smuggling a second line past the 120-character gate.
  if (/[\r\n]/.test(LINE) || LINE.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  // Create the output dir if missing; never delete or replace it.
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE, "utf8");
  // The gate counts the file itself: confirm what landed on disk is
  // exactly the line we validated, no trailing newline, no surprise.
  const written = readFileSync(outFile, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${LINE.length}-char entry to ${outFile}`);
}

main();
