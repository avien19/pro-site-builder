// Strip em-dashes, en-dashes, and common fluff patterns from project files.
// Run from project root: node scripts/strip-fluff.js
// (or adjust the WALK_DIRS if running from a different location)

const fs = require("fs");
const path = require("path");

const WALK_DIRS = ["src", "public"];
const EXTENSIONS = /\.(ts|tsx|txt|md|css|html)$/;

const REPLACEMENTS = [
  // Punctuation
  [/—/g, "-"],
  [/–/g, "-"],
];

// Phrases to flag (not auto-replace - need human judgment)
const FLAG_PATTERNS = [
  /crafted with passion/gi,
  /every detail matters/gi,
  /meticulous attention to detail/gi,
  /truly unforgettable/gi,
  /delve into/gi,
  /dive into/gi,
  /in today['']?s world/gi,
  /in the realm of/gi,
  /a testament to/gi,
  /at the intersection of/gi,
  /navigate the complexities/gi,
  /it is worth noting/gi,
  /it goes without saying/gi,
  /world-class/gi,
  /state-of-the-art/gi,
  /cutting-edge/gi,
  /best-in-class/gi,
];

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else if (EXTENSIONS.test(entry.name)) results.push(full);
  }
  return results;
}

function main() {
  const files = WALK_DIRS.flatMap(walk);
  let totalReplacements = 0;
  const flags = [];

  for (const file of files) {
    let before = fs.readFileSync(file, "utf8");
    let after = before;
    let fileReplacements = 0;

    for (const [pattern, replacement] of REPLACEMENTS) {
      const matches = after.match(pattern);
      if (matches) {
        fileReplacements += matches.length;
        after = after.replace(pattern, replacement);
      }
    }

    for (const pattern of FLAG_PATTERNS) {
      const matches = before.match(pattern);
      if (matches) {
        for (const match of matches) {
          flags.push({ file, phrase: match });
        }
      }
    }

    if (before !== after) {
      fs.writeFileSync(file, after);
      console.log(`${file}: ${fileReplacements} auto-replaced`);
      totalReplacements += fileReplacements;
    }
  }

  console.log("");
  console.log(`=== Summary ===`);
  console.log(`Auto-replaced (punctuation): ${totalReplacements}`);
  console.log(`Phrases flagged for manual review: ${flags.length}`);

  if (flags.length > 0) {
    console.log("");
    console.log(`=== Flagged phrases (need human rewrite) ===`);
    const byFile = {};
    for (const flag of flags) {
      byFile[flag.file] = byFile[flag.file] || [];
      byFile[flag.file].push(flag.phrase);
    }
    for (const [file, phrases] of Object.entries(byFile)) {
      console.log(`  ${file}:`);
      for (const phrase of phrases) {
        console.log(`    - "${phrase}"`);
      }
    }
  }
}

main();
