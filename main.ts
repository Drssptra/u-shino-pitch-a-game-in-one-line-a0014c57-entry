// Pitch a Game in One Line — make.fun entry
// Writes one original one-line game pitch to /output/entry.txt.
// The pitch is a fixed, hand-written line: deterministic by construction.
// The length guard below refuses to write anything outside the 1–140
// character gate, so an invalid pitch fails loudly instead of submitting.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const PITCH =
  "In 'Secondhand Sun,' you run a pawnshop that buys memories — sell your wedding day to afford the key that frees your sister.";

if (PITCH.length === 0 || PITCH.length > 140) {
  console.error(
    `Pitch must be 1–140 characters, got ${PITCH.length}.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
chmodSync("/output/entry.txt", 0o644);
