import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// REDO-3: fresh rebuild of the BTC $54,759 price-call entry.
// The forecast text lives in entry.txt next to this file; this program
// only copies it into the grader's output directory, unchanged.
// No network, no computation, no edits: the judge must read the exact
// 222 characters the author locked, byte for byte.
const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const text = readFileSync(entryPath, "utf8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(dirname(entryPath), "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
