#!/usr/bin/env tsx
/**
 * generate-css.ts
 *
 * Reads the design tokens and writes CSS custom properties into
 * app/globals.css between the marker comments:
 *
 *   /* -- TOKENS START -- *​/
 *   ...generated block...
 *   /* -- TOKENS END -- *​/
 *
 * Usage:
 *   npx tsx design-system/generate-css.ts          # write
 *   npx tsx design-system/generate-css.ts --check  # CI verify (exit 1 if stale)
 */

import * as fs from "node:fs";
import * as path from "node:path";

import { tokens } from "./tokens";
import { tokenKeyToCssVar } from "./utils";

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------

const ROOT = path.resolve(__dirname, "..");
const GLOBALS_CSS = path.join(ROOT, "app", "globals.css");

// ---------------------------------------------------------------------------
// Markers
// ---------------------------------------------------------------------------

const START_MARKER = "/* -- TOKENS START -- */";
const END_MARKER = "/* -- TOKENS END -- */";

// ---------------------------------------------------------------------------
// Generate the CSS block
// ---------------------------------------------------------------------------

function buildCssBlock(): string {
  const lines: string[] = [];

  lines.push(START_MARKER);
  lines.push(":root {");

  // Color tokens
  for (const [key, value] of Object.entries(tokens.colors)) {
    lines.push(`  ${tokenKeyToCssVar(key)}: ${value};`);
  }

  // Radius
  for (const [key, value] of Object.entries(tokens.radius)) {
    lines.push(`  ${tokenKeyToCssVar(key)}: ${value};`);
  }

  // Sidebar tokens
  for (const [key, value] of Object.entries(tokens.sidebar)) {
    lines.push(`  ${tokenKeyToCssVar(key)}: ${value};`);
  }

  lines.push("}");
  lines.push(END_MARKER);

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Read / splice / write
// ---------------------------------------------------------------------------

function run() {
  const checkMode = process.argv.includes("--check");

  if (!fs.existsSync(GLOBALS_CSS)) {
    console.error(`Error: ${GLOBALS_CSS} not found.`);
    process.exit(1);
  }

  const original = fs.readFileSync(GLOBALS_CSS, "utf-8");
  const generated = buildCssBlock();

  const startIdx = original.indexOf(START_MARKER);
  const endIdx = original.indexOf(END_MARKER);

  let updated: string;

  if (startIdx === -1 || endIdx === -1) {
    // Markers not found yet — insert before the first :root block or at end.
    const rootIdx = original.indexOf(":root {");
    if (rootIdx !== -1) {
      updated =
        original.slice(0, rootIdx) +
        generated +
        "\n\n" +
        original.slice(rootIdx);
    } else {
      updated = original + "\n\n" + generated + "\n";
    }
  } else {
    // Replace everything between (and including) the markers.
    updated =
      original.slice(0, startIdx) +
      generated +
      original.slice(endIdx + END_MARKER.length);
  }

  if (checkMode) {
    if (updated !== original) {
      console.error(
        "CSS tokens are out of date. Run `npx tsx design-system/generate-css.ts` to update.",
      );
      process.exit(1);
    }
    console.log("CSS tokens are up to date.");
    process.exit(0);
  }

  fs.writeFileSync(GLOBALS_CSS, updated, "utf-8");
  console.log(`Wrote design tokens to ${path.relative(ROOT, GLOBALS_CSS)}`);
}

run();
