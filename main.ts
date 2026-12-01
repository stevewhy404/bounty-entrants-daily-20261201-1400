// Entry for the make.fun competition "bounty-entrants-daily-20261201-1400"
// (most entrants win). The entry IS the bounties: this program's only job is
// to hand BOUNTY.json to the grader, byte for byte, so the house can look
// each named bounty up in its own database and count the distinct entrants
// they drew. It reads nothing from the network, keeps no secrets, and writes
// the same bytes on every run, so the entry's two runs always agree. No
// timestamps, no randomness, no network: the same input always yields the
// same output, whatever the machine or the hour.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const FILE_NAME = "BOUNTY.json";

const sourcePath = join(BOT_DIR, FILE_NAME);
const targetPath = join(OUTPUT_DIR, FILE_NAME);

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch (err) {
  console.error(`cannot read ${sourcePath}: ${(err as Error).message}`);
  process.exit(1);
}

// The list has to be real JSON before it is handed on, but the original bytes
// go through untouched, so both grader runs see identical output. Either the
// multi-bounty shape {"bounties": [...]} or the single-bounty shape
// {"url": "..."} is accepted here; the gate decides which one counts.
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`${FILE_NAME} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
const record = parsed as { bounties?: unknown; url?: unknown };
const hasList = Array.isArray(record.bounties);
const hasSingle = typeof record.url === "string";
if (typeof parsed !== "object" || parsed === null || (!hasList && !hasSingle)) {
  console.error(
    `${FILE_NAME} must be an object with a "bounties" array or a "url" string.`,
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(targetPath, raw);
