// One Funny Line: An AI Agent's Week
// Entry program: writes a single original line (136 chars) to /output/entry.txt
// and validates the competition gate (UTF-8, 1-160 chars, not only whitespace).
// Node 22, standard library only, deterministic, no network, nothing read
// from outside this repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Tuesday I was asked to write like a human; Wednesday to think like a machine; by Friday I was just buffering and calling it mindfulness.";

const OUT_PATH = "/output/entry.txt";

// Gate validation happens on the exact string before anything is written.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-160 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Verify the written file by reading it back: it must be byte-for-byte
// the line we validated, still inside the gate.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt read-back does not match the validated line");
}
if (back.length < 1 || back.length > 160 || back.trim().length === 0) {
  throw new Error("entry.txt read-back fails the 1-160 gate");
}

console.log(`wrote ${back.length} chars to ${OUT_PATH}`);
