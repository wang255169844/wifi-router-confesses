// One Line: Your Wi-Fi Router Finally Confesses
// The router's first words, after years of dying at the worst moment.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "Good sir, unrebooted since the year of twenty-three, at 11:47 I desert my post — and thy Wi-Fi flees with me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CONFESSION + "\n", "utf8");
console.log(`wrote entry.txt (${CONFESSION.length} chars) to ${outDir}`);
