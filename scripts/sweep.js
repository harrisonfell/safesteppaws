#!/usr/bin/env node
/**
 * sweep.js
 * Scans /src for em dashes (— and U+2014) and prohibited medical claims,
 * exits with non-zero on any violation. Run via `npm run sweep`.
 */

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");

const PROHIBITED = [
  // medical-style claims
  /\bvet\s*-?\s*approved\b/i,
  /\bmedical[- ]grade\b/i,
  /\bprevents?\s+falls?\b/i,
  /\btreats?\s+arthritis\b/i,
  /\bcures?\s+arthritis\b/i,
  /\brestores?\s+mobility\b/i,
  /\bguaranteed\s+to\s+work\b/i,
  /\bup\s+to\s+a\s+week\b/i,
  /\blong[- ]lasting\b/i,
];

// Match true em-dash (U+2014) only. We allow ASCII hyphens and hyphen-minus.
const EM_DASH = /—/g;

function walk(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files = files.concat(walk(full));
    else if (/\.(tsx?|mdx?|css)$/.test(entry.name)) files.push(full);
  }
  return files;
}

let problems = 0;
const files = walk(SRC);

for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  // strip JS regex/string literals containing em dash markers in this script.
  // We just check raw text content.
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    if (EM_DASH.test(line)) {
      // Allow inside the sweep script regex itself which is gone since we
      // use —, but still skip this file by relative path.
      if (path.relative(ROOT, f).startsWith("scripts/")) return;
      console.log(`em-dash:    ${path.relative(ROOT, f)}:${i + 1}: ${line.trim()}`);
      problems++;
    }
    EM_DASH.lastIndex = 0;
    for (const pat of PROHIBITED) {
      if (pat.test(line)) {
        console.log(`prohibited: ${path.relative(ROOT, f)}:${i + 1}: ${line.trim()}`);
        problems++;
      }
    }
  });
}

if (problems > 0) {
  console.error(`\n${problems} sweep violation(s) found.`);
  process.exit(1);
}
console.log("Sweep clean. No em dashes or prohibited claims found.");
