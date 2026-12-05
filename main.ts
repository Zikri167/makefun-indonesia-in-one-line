import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Indonesia in One Line: the grader reads /output/entry.txt and checks
// that it holds UTF-8 text of 1 to 280 characters, not only white space.
// This program writes exactly one fixed line, with no trailing newline,
// so the output is deterministic across runs.
const ENTRY_LINE =
  "Bite a warm klepon in Yogyakarta and palm sugar bursts over coconut — one green mouthful and Indonesia has you; fly in for breakfast.";

// Count by Unicode code points, as the gate measures characters.
const characterCount = [...ENTRY_LINE].length;
if (characterCount === 0 || characterCount > 280) {
  throw new Error(
    `Entry line must be 1..280 characters, got ${characterCount}.`,
  );
}

// The grader expects /output; OUTPUT_DIR lets local tests write elsewhere.
const outputDir = process.env.OUTPUT_DIR ?? "/output";

function writeEntry(targetDir: string, line: string): string {
  mkdirSync(targetDir, { recursive: true });
  const targetPath = join(targetDir, "entry.txt");
  writeFileSync(targetPath, line, "utf8");
  return targetPath;
}

const outputPath = writeEntry(outputDir, ENTRY_LINE);

// Read the file back and verify it before exiting, so a truncated or
// mis-encoded write fails loudly instead of reaching the grader.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY_LINE) {
  throw new Error("Written entry.txt does not match the entry line.");
}
const writtenCount = [...written].length;
if (writtenCount !== characterCount) {
  throw new Error(
    `Written entry.txt has ${writtenCount} characters, expected ${characterCount}.`,
  );
}
