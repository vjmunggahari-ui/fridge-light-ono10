import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I lit you peeling skin off the roast chicken at 3 a.m. — 'just checking the seasoning' — so blame your brother at breakfast; the chicken testifies naked.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside 1-160`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
