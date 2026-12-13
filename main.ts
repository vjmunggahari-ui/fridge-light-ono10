import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== line + "\n") {
  throw new Error("entry.txt read-back does not equal line plus trailing newline");
}
const readBackLine = readBack.slice(0, -1);
if (readBackLine.length < 1 || readBackLine.length > 160) {
  throw new Error(`entry.txt length ${readBackLine.length} outside 1-160`);
}
if (readBackLine.includes("\n") || readBackLine.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
console.log(`entry.txt: ${Buffer.byteLength(readBack, "utf8")} bytes`);
