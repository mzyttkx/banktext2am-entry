import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bank account texts owner at 2 a.m. after impulse buy, under 180 chars, account voice.
const ENTRY = [
  "It's me, your account. At 2:07 a.m. you bought a $189 'emergency' replica sword. Rent is now a side quest."
].join("\n");
const MAX_CHARS = 179;
const REQUIRED = ["account", "2:07"];

function validate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  for (const needed of REQUIRED)
    if (!text.toLowerCase().includes(needed.toLowerCase()))
      throw new Error(`entry is missing: ${needed}`);
  return text;
}

const entry = validate(ENTRY);
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
