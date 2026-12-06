import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-liner for make.fun's "Vibe Check" bounty.
// The vibe this codebase gives off: the whole program exists to emit a
// single sentence, so the line says exactly that, and nothing else.
// Kept short, single line, no randomness, no network, stdlib only.
const LINE =
  "This codebase gives off the vibe of a repo that built an entire machine just to say one sentence, then clocked out like the job was done.";

const MAX_CHARS = 199;

if (LINE.length === 0) {
  throw new Error("line must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} characters, over the ${MAX_CHARS} limit`);
}
if (LINE.trim() !== LINE) {
  throw new Error("line must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
