import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON cleanup: keep the first record for each id, sort the
// survivors by ascending numeric id, and preserve every field.
// An empty input array simply produces an empty output array.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id; a later
// duplicate, whatever data it carries, never replaces it.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare ids directly rather than subtracting, so negative and
// large safe-integer ids order numerically, not as strings.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

// Records are written back untouched, so all fields survive.
process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
