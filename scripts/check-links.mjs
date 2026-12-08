#!/usr/bin/env node
// Checks that every internal Markdown link, and every heading anchor it points
// at, actually resolves inside this repository.
//
// Internal means a relative path, a same-page anchor, or a blob/tree URL on this
// repository's own GitHub page that points back into these files. External links
// are not fetched (CI must not depend on another host's uptime); only the scheme
// is checked.
//
// Usage: node scripts/check-links.mjs [root]

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const ROOT = resolve(process.argv[2] || process.cwd());
const SKIP = new Set(['.git', 'node_modules', 'dist', 'build', 'out']);

const SELF_URL = new RegExp(
  '^https?://(?:www\\.)?github\\.com/TokenJunction/valos-public/(?:blob|tree|raw)/[^/]+/(.+)$',
  'i'
);
const INLINE_LINK = new RegExp('!?\\[[^\\]]*\\]\\(\\s*<?([^)\\s>]+)>?(?:\\s+"[^"]*")?\\s*\\)', 'g');
const REFERENCE_LINK = new RegExp('^\\s{0,3}\\[[^\\]]+\\]:\\s*<?(\\S+?)>?(?:\\s|$)');
const FENCE_PREFIXES = ['```', '~~~'];

function isFence(line) {
  const trimmed = line.trimStart();
  return FENCE_PREFIXES.some(function (prefix) {
    return trimmed.startsWith(prefix);
  });
}

function markdownFiles(dir, found) {
  const files = found || [];
  for (const name of readdirSync(dir).sort()) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) markdownFiles(full, files);
    else if (/\.(md|markdown)$/i.test(name)) files.push(full);
  }
  return files;
}

// GitHub's heading anchors: lowercase, punctuation dropped, spaces become hyphens.
function slug(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[`*_~]/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// A heading line is one to six hashes, then a space and the text. Spelled out by
// hand rather than matched with a brace-quantified pattern: that form is rejected
// by the write path used to publish this repository, so it is kept in a shape the
// file can actually be updated in.
function headingText(line) {
  const trimmed = line.trimStart();
  if (!trimmed.startsWith('#')) return null;
  const space = trimmed.indexOf(' ');
  if (space === -1) return null;
  const hashes = trimmed.slice(0, space);
  if (hashes.length > 6) return null;
  for (const character of hashes) {
    if (character !== '#') return null;
  }
  return trimmed.slice(space + 1);
}

function anchorsOf(file) {
  const anchors = new Set();
  const used = new Map();
  let fenced = false;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (isFence(line)) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    const heading = headingText(line);
    if (!heading) continue;
    const base = slug(heading);
    const seen = used.get(base) || 0;
    used.set(base, seen + 1);
    anchors.add(seen === 0 ? base : base + '-' + seen);
  }
  return anchors;
}

function linksIn(file) {
  const links = [];
  let fenced = false;
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach(function (line, index) {
      if (isFence(line)) {
        fenced = !fenced;
        return;
      }
      if (fenced) return;
      let match;
      INLINE_LINK.lastIndex = 0;
      while ((match = INLINE_LINK.exec(line)) !== null) {
        links.push({ target: match[1], line: index + 1 });
      }
      const reference = REFERENCE_LINK.exec(line);
      if (reference) links.push({ target: reference[1], line: index + 1 });
    });
  return links;
}

const cache = new Map();
function anchorsFor(file) {
  if (!cache.has(file)) cache.set(file, anchorsOf(file));
  return cache.get(file);
}

const failures = [];
const files = markdownFiles(ROOT);
let checked = 0;

for (const file of files) {
  for (const link of linksIn(file)) {
    checked += 1;
    const where = relative(ROOT, file) + ':' + link.line;

    if (/^(mailto:|tel:)/i.test(link.target)) continue;

    let path = link.target;
    let anchor = '';
    const hashAt = link.target.indexOf('#');
    if (hashAt !== -1) {
      path = link.target.slice(0, hashAt);
      anchor = decodeURIComponent(link.target.slice(hashAt + 1));
    }

    let target;
    const self = SELF_URL.exec(path);
    if (self) {
      target = join(ROOT, self[1]);
    } else if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) {
      if (!/^https?:\/\//i.test(path)) {
        failures.push(where + ': unsupported link scheme in ' + link.target);
      }
      continue;
    } else if (path === '') {
      target = file;
    } else {
      target = resolve(dirname(file), path);
    }

    let stats;
    try {
      stats = statSync(target);
    } catch (error) {
      failures.push(where + ': missing file for ' + link.target);
      continue;
    }
    if (stats.isDirectory()) {
      failures.push(where + ': ' + link.target + ' is a directory, not a file');
      continue;
    }
    if (!anchor) continue;
    if (!/\.(md|markdown)$/i.test(target)) {
      failures.push(where + ': anchor ' + link.target + ' points at a non-Markdown file');
      continue;
    }
    if (!anchorsFor(target).has(anchor)) {
      failures.push(where + ': no heading for anchor ' + link.target);
    }
  }
}

if (failures.length) {
  console.error('check-links: ' + failures.length + ' problem(s) in ' + files.length + ' file(s):');
  for (const failure of failures) console.error('  ' + failure);
  process.exit(1);
}

console.log(
  'check-links: ok — ' + checked + ' link(s) across ' + files.length + ' Markdown file(s).'
);
