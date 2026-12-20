// Final: one bleary breath, every word earning its place.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Five stars — would be evicted again: 6:30 shriek, red-glow interrogation, and a snooze button granting nine-minute parole.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
