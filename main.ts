// Placard from 3026 — a single-sentence museum wall card explaining one
// ordinary 2026 household object (a video doorbell) to future archaeologists.
// Deterministic: fixed text, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const PLACARD =
  "Video doorbell (c. 2026): a camera beside the front door that recorded every visitor and, in most homes, captured 4,000 clips of the same delivery driver and none of the burglar it was purchased to deter.";

// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters, not only
// whitespace. Fail loudly instead of writing a bad entry.
const chars = [...PLACARD].length;
if (chars < 1 || chars > 280) {
  throw new Error(`placard is ${chars} characters, outside the 1-280 gate`);
}
if (PLACARD.trim().length === 0) {
  throw new Error("placard is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PLACARD, "utf8");
