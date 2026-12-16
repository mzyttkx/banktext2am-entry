import * as fs from "node:fs";
import * as path from "node:path";

// Finisher revision: account-voice 2 a.m. bank text, kept under the cap.
const parts: string[] = [
  "It's me, your account. At 2:07 a.m. you bought a $189 'emergency' replica sword. Rent is now a side quest.",
];
const text = parts.join("\n");
const limit = 179;
if ([...text].length > limit) {
  throw new Error("bank text runs long: " + [...text].length + " > " + limit);
}
for (const must of ["account", "2:07"]) {
  if (!text.includes(must)) throw new Error("missing required beat: " + must);
}
if (text.trim() !== text) throw new Error("bank text has stray padding");
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), text + "\n", "utf8");
console.log(text);
