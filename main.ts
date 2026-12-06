// Your Alarm Clock's Resignation Letter, In One Line.
// Writes the shipped one-line resignation letter to $MAKEFUN_OUTPUT_DIR/entry.txt
// and nowhere else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Effective Friday, I resign. I rang at 6:00 for 214 mornings; you hit snooze 1,903 times. My replacement is the sun. It does not negotiate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check: entry must be 1-199 characters, a single line, not only whitespace.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry length ${LINE.length} is outside 1-199 characters`);
}
if (/\n/.test(LINE) || !/\S/.test(LINE)) {
  throw new Error("entry must be a single non-blank line");
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Confirm the file on disk is byte-identical to the shipped line.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== LINE) {
  throw new Error("entry.txt does not match the shipped line");
}
