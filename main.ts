// Pitch a Game in One Line — make.fun entry
// Writes one original one-line game pitch to /output/entry.txt.
// The pitch is a fixed, hand-written line: deterministic by construction.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const PITCH =
  "In 'Secondhand Sun,' you play a pawnbroker who buys memories: trade your childhood summer to afford the key that saves your sister.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
chmodSync("/output/entry.txt", 0o644);
