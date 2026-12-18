// JSON Cleanup Sprint — dedupe by id (first wins), sort by numeric id ascending.
import { readFileSync } from "node:fs";

const raw = readFileSync(0, "utf8").trim();
const data = raw ? JSON.parse(raw) : [];
const rows = Array.isArray(data) ? data : [data];

const seen = new Set();
const kept = [];
for (const row of rows) {
  const numeric = Number(row?.id);
  const key = Number.isFinite(numeric) ? String(numeric) : String(row?.id);
  if (seen.has(key)) continue;
  seen.add(key);
  kept.push(row);
}
kept.sort((a, b) => Number(a?.id) - Number(b?.id));

process.stdout.write(JSON.stringify(kept) + "\n");
