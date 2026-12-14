import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "In my defense, you whispered \"five more minutes\" so many times I legally became your accomplice, not your alarm.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
