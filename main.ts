import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "You typed 'just make it better' and then got mad when I changed everything — 'better' is not a direction, it's a mood.";

function formatEntry(): string {
  return ENTRY;
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
const text = formatEntry();
writeFileSync(outPath, text + "\n", "utf8");
console.log(`Wrote ${text.length} chars to ${outPath}`);
