import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "In my defense, you whispered \"five more minutes\" so many times I legally became your accomplice, not your alarm.";

// Gate guard: one line, at most 200 characters, no stray whitespace.
if (
  entry.length === 0 ||
  entry.length > 200 ||
  entry !== entry.trim() ||
  /[\n\r\t]/.test(entry)
) {
  throw new Error("entry violates the one-line 200-character gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
