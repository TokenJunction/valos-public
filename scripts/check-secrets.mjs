#!/usr/bin/env node
// Scans every text file in the repository for anything that must never be public:
// keys and tokens by shape, credential-bearing connection strings, internal
// hostnames and private address ranges, postal addresses, phone numbers, and
// email addresses other than the ones this project has deliberately published.
//
// It is a gate, not a proof. The patterns below are the shapes we know about; a
// shape we did not think of passes. Human review is the second control.
//
// Usage: node scripts/check-secrets.mjs [root]

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const ROOT = resolve(process.argv[2] || process.cwd());
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', 'build', 'out']);
// The scanner's own rule list contains the patterns it looks for, and this
// script's name is in its own skip list, which would otherwise match itself.
const SKIP_FILES = new Set(['.env', '.env.local', 'check-secrets.mjs']);
const MAX_BYTES = 2 * 1024 * 1024;

// Addresses this project publishes on purpose. RFC 2606 example addresses are
// documentation placeholders, not real people.
const ALLOWED_EMAILS = new Set(['keene.jos@gmail.com']);
const ALLOWED_EMAIL_PATTERN = /@example\.(?:com|org|net)$/i;

const RULES = [
  ['private key block', /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----/],
  ['AWS access key id', /\bAKIA[0-9A-Z]{16}\b/],
  ['GitHub token', /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/],
  ['GitHub fine-grained token', /\bgithub_pat_[A-Za-z0-9_]{20,}\b/],
  ['Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/],
  ['OpenAI-style secret key', /\bsk-[A-Za-z0-9_-]{20,}\b/],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{30,}\b/],
  ['JSON web token', /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/],
  ['credential in a connection string', /\b(?:postgres(?:ql)?|mysql|mariadb|mongodb(?:\+srv)?|redis|rediss|amqp|amqps):\/\/[^\s/)]+:[^\s/)]+@/i],
  ['internal hostname suffix', /\.(?:internal|intranet|corp|lan|local|home\.arpa)\b/i],
  ['loopback or wildcard bind address', /(?:^|[^\w.-])(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[?::1\]?)(?:[^\w-]|$)/i],
  ['private IPv4 address (10/8)', /(?:^|[^\d.])10\.(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){2}(?:[^\d]|$)/],
  ['private IPv4 address (172.16/12)', /(?:^|[^\d.])172\.(?:1[6-9]|2\d|3[01])(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){2}(?:[^\d]|$)/],
  ['private IPv4 address (192.168/16)', /(?:^|[^\d.])192\.168(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){2}(?:[^\d]|$)/],
  ['hosted platform wildcard host', /\.(?:workers\.dev|vercel\.app|netlify\.app|pages\.dev|onrender\.com|supabase\.co|r2\.cloudflarestorage\.com|cloudflareaccess\.com|ngrok(?:-free)?\.(?:io|app)|trycloudflare\.com|herokuapp\.com|fly\.dev|railway\.app)\b/i],
  ['postal street address', /\b\d{1,6}\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3}\s+(?:Street|St|Avenue|Ave|Road|Rd|Drive|Dr|Lane|Ln|Boulevard|Blvd|Court|Ct|Terrace|Ter|Way|Place|Pl|Circle|Cir|Parkway|Pkwy)\b\.?/],
  ['US ZIP code', /(?<!\bISO )\b(?:[A-Z]{2}\s+\d{5}(?:-\d{4})?|\d{5}-\d{4})\b/],
  ['phone number', /(?:^|[^\d])(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?:[^\d]|$)/],
  ['long opaque token', /\b(?=[A-Za-z0-9+/=_-]{32,}\b)(?=[^\s]*\d)(?=[^\s]*[A-Za-z])[A-Za-z0-9+/=_-]{32,}\b/],
  ['email address', /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/]
];

function walk(dir, files = []) {
  for (const name of readdirSync(dir).sort()) {
    if (SKIP_DIRS.has(name) || SKIP_FILES.has(name)) continue;
    const full = join(dir, name);
    const stat = statSync(full);
    if (stat.isDirectory()) walk(full, files);
    else if (stat.isFile() && stat.size <= MAX_BYTES) files.push(full);
  }
  return files;
}

// Long runs of hex or digits are legitimate in a checksum and a version number,
// but a 32+ character mixed-case token is not something a document needs.
function isEmailAllowed(value) {
  return ALLOWED_EMAILS.has(value.toLowerCase()) || ALLOWED_EMAIL_PATTERN.test(value);
}

// Rules that describe a value's shape rather than a credential's: they run over
// a copy of the line with URLs removed, because a URL is not a secret. The
// credential rules below still run over the raw line, so a key inside a URL is
// still caught.
const SHAPE_RULES = new Set(['postal street address', 'US ZIP code', 'phone number', 'long opaque token', 'email address']);

const findings = [];
let scanned = 0;

for (const file of walk(ROOT)) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  if (text.includes('\u0000')) continue;
  scanned += 1;
  const lines = text.split('\n');
  lines.forEach((line, index) => {
    const withoutUrls = line.replace(/\bhttps?:\/\/\S+/gi, '<url>');
    for (const [label, pattern] of RULES) {
      const match = pattern.exec(SHAPE_RULES.has(label) ? withoutUrls : line);
      if (!match) continue;
      const value = match[0].trim();
      if (label === 'email address' && isEmailAllowed(value)) continue;
      // A checksum manifest line is a hash we published on purpose.
      if (label === 'long opaque token' && /^[0-9a-f]{40,}$/i.test(value)) continue;
      findings.push(`${relative(ROOT, file)}:${index + 1}: ${label} — ${value.length > 60 ? `${value.slice(0, 60)}…` : value}`);
    }
  });
}

if (findings.length) {
  console.error(`check-secrets: ${findings.length} finding(s) in ${scanned} file(s):`);
  for (const finding of findings) console.error(`  ${finding}`);
  console.error('\nRemove the value, rotate it if it was real, and rewrite the commit history if it was already pushed.');
  process.exit(1);
}

console.log(`check-secrets: ok — ${scanned} file(s) scanned, ${RULES.length} rules, no findings.`);
