// SPDX-License-Identifier: MIT
// BTC Price Call entrypoint: read the one-line call from entry.txt next to
// this file and write it verbatim to /output/entry.txt for the grader.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const entryPath = new URL("./entry.txt", import.meta.url);
const text = readFileSync(entryPath, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);

console.log(`wrote /output/entry.txt (${text.length} chars)`);
