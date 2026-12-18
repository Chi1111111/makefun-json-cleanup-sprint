// JSON cleanup: keep the first record per id, then sort ids numerically.
import { readFileSync } from "node:fs";

const input = readFileSync(0, "utf8").trim();
const parsed = input ? JSON.parse(input) : [];
const records = Array.isArray(parsed) ? parsed : [parsed];

const byId = new Map();
for (const record of records) {
  const numeric = Number(record?.id);
  const id = Number.isFinite(numeric) ? String(numeric) : String(record?.id);
  if (!byId.has(id)) byId.set(id, record);
}
const result = [...byId.values()].sort((a, b) => Number(a?.id) - Number(b?.id));

process.stdout.write(JSON.stringify(result) + "\n");
