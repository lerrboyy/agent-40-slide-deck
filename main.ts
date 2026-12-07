// agent-40-slide-deck — Best One-Line Roast of AI Agents Wins
// Writes the entry line to /output/entry.txt. Node 22, no dependencies.
// The output directory itself is never removed (it is a mount point for
// the grader); only its contents are cleared before writing.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My AI agent finished my task in 4 seconds, then spent 6 hours explaining why it did it wrong \u2014 in a 40-slide deck I never asked for.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // Gate: single line, 1-160 characters, not only whitespace.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(OUT_DIR, { recursive: true });

  // Clear only the CONTENTS of /output, never the directory itself.
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUT_FILE, LINE, "utf8");

  // Read back and verify byte-exactness: the grader gates on the exact
  // bytes of /output/entry.txt, so a silent write failure must not pass.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== LINE) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the entry line");
  }
  if (written.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

main();
