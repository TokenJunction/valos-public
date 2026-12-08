#!/usr/bin/env node
// Checks that the OpenSSF silver answer sheet agrees with itself:
//   - every criterion row has an answer of Met, Unmet or N/A,
//   - no criterion appears twice,
//   - and the declared totals match what the rows actually say.
//
// Usage: node scripts/check-badge-counts.mjs [root]

import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(process.argv[2] || process.cwd());
const FILE = join(ROOT, 'docs', 'openssf-silver.md');
const EXPECTED_CRITERIA = 55;

const text = readFileSync(FILE, 'utf8');
const rowPattern = /^\|\s*\d{2}\s*\|\s*`([a-z0-9_]+)`\s*\|\s*(Met|Unmet|N\/A)\s*\|/;
const totalsPattern = /\*\*Totals:\s*(\d+)\s*met,\s*(\d+)\s*unmet,\s*(\d+)\s*not applicable\s*—\s*(\d+)\s*criteria\.\*\*/i;

const counts = { Met: 0, Unmet: 0, 'N/A': 0 };
const seen = new Set();
const problems = [];

for (const line of text.split('\n')) {
  const match = rowPattern.exec(line);
  if (!match) continue;
  const [, criterion, answer] = match;
  if (seen.has(criterion)) problems.push(`criterion \`${criterion}\` appears more than once`);
  seen.add(criterion);
  counts[answer] += 1;
}

const totals = totalsPattern.exec(text);
if (!totals) {
  problems.push('the declared totals line was not found or is malformed');
} else {
  const [, met, unmet, na, criteria] = totals.map(Number);
  if (met !== counts.Met) problems.push(`declared ${met} met, table has ${counts.Met}`);
  if (unmet !== counts.Unmet) problems.push(`declared ${unmet} unmet, table has ${counts.Unmet}`);
  if (na !== counts['N/A']) problems.push(`declared ${na} not applicable, table has ${counts['N/A']}`);
  if (criteria !== seen.size) problems.push(`declared ${criteria} criteria, table has ${seen.size}`);
}

if (seen.size !== EXPECTED_CRITERIA) {
  problems.push(`expected ${EXPECTED_CRITERIA} criterion rows, found ${seen.size}`);
}

if (problems.length) {
  console.error(`check-badge-counts: ${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}

console.log(
  `check-badge-counts: ok — ${counts.Met} met, ${counts.Unmet} unmet, ` +
    `${counts['N/A']} not applicable, ${seen.size} criteria.`
);
