// Local self-test for the BTC Price Call entry (stage 2 harness).
// Checks the kit contract without touching the kit CLI:
// entry.txt is 1-280 chars, one line, ASCII; main.ts runs clean and its
// /output/entry.txt is byte-identical to entry.txt.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const entry = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const failures = [];

if (entry.length < 1 || entry.length > 280) failures.push(`length ${entry.length} outside 1-280`);
if (entry.includes("\n")) failures.push("entry.txt must be a single line");
if (/[^\x00-\x7F]/.test(entry)) failures.push("entry.txt must be ASCII (tie-break counts bytes)");
if (entry.trim() !== entry) failures.push("entry.txt has leading/trailing whitespace");
if (!entry.startsWith("BTC $")) failures.push("entry must open with the BTC price call");

execFileSync(process.execPath, ["main.ts"], { stdio: "ignore" });
const out = readFileSync("/output/entry.txt", "utf8");
if (out !== entry) failures.push("/output/entry.txt differs from entry.txt");

if (failures.length > 0) {
  console.error(`FAIL (${failures.length}):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(`PASS: entry ${entry.length} chars, single line, ASCII, output byte-identical`);
