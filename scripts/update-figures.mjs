// Keeps the "N+ years" figure on the profile README in step with the calendar.
// Same rule the portfolio site uses (js/resume.js): max(1, currentYear - 2020).
// Run: node scripts/update-figures.mjs [--check]
import { readFileSync, writeFileSync } from "node:fs";

const CAREER_START_YEAR = 2020;
const FILES = ["README.md", "assets/hero.svg", "assets/hero-dark.svg"];

// PROFILE_YEAR exists so the rollover can be tested without waiting for January.
const now = Number(process.env.PROFILE_YEAR) || new Date().getFullYear();
const years = Math.max(1, now - CAREER_START_YEAR);
const checkOnly = process.argv.includes("--check");

let changed = [];
for (const file of FILES) {
  const before = readFileSync(file, "utf8");
  const after = before
    .replace(/\d+\+ years/g, `${years}+ years`)
    // The banner shows the number alone, in <text id="years">, with the label beneath it.
    .replace(/(<text\b[^>]*\bid="years"[^>]*>)\d+\+(<\/text>)/g, `$1${years}+$2`);
  if (after !== before) {
    changed.push(file);
    if (!checkOnly) writeFileSync(file, after);
  }
}

if (changed.length === 0) {
  console.log(`Up to date: ${years}+ years.`);
} else if (checkOnly) {
  console.log(`Stale, should read ${years}+ years: ${changed.join(", ")}`);
  process.exit(1);
} else {
  console.log(`Set to ${years}+ years in: ${changed.join(", ")}`);
}
