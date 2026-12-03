// worst-excuse-k — make.fun entry for
// u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
// Writes the tournament champion line (see TOURNAMENT.md) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default: ./out/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CHAMPION =
  "Sorry \u2014 I opened it during my own wedding vows and 'k' was the fastest way to say 'I love you, please stop texting.'";

function main(): void {
  // Enforce the competition gate before writing: 1-280 chars,
  // a single line, and not only whitespace.
  if (CHAMPION.length < 1 || CHAMPION.length > 280) {
    throw new Error(`entry length ${CHAMPION.length} outside 1-280 chars`);
  }
  if (CHAMPION.includes("\n") || CHAMPION.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (CHAMPION.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, CHAMPION, "utf8");
  console.log(`wrote ${target} (${CHAMPION.length} chars)`);
}

main();
