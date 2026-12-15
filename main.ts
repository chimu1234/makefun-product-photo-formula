// Entry for "The Product Photo Prompt Formula".
// Writes one reusable fill-in prompt formula plus one filled example to
// entry.txt in $MAKEFUN_OUTPUT_DIR (falling back to /output), then reads
// it back and verifies it byte for byte. Deterministic: no network,
// clock, or random.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `FORMULA (swap [PRODUCT], keep defaults): Edit my phone photo; keep [PRODUCT] exact: shape, colour, logo, every packaging letter, count. Replace scene only: on [SURFACE=pale oak], [BACKGROUND=warm-white seamless], [ANGLE=eye-level three-quarter], [LENS=85mm], [LIGHTING=softbox left, weak fill right], [STYLE=clean catalogue], centred, 80% of frame, soft contact shadow beneath. No warped logo, invented text, floating, fake reflection, hands or extra props.
EXAMPLE (cluttered counter photo): Keep this matte-black 500ml steel bottle exact (shape, colour, logo, letters, one). On pale oak against warm-white seamless, eye-level three-quarter, 85mm, softbox left, weak fill right, clean catalogue, centred, 80% of frame, soft contact shadow beneath; same bans.
`;

// Gate: UTF-8 text of 1 to 780 characters, not only white space, and the
// brief's cap of under 120 words. The trailing newline is part of ENTRY
// and counts toward the character limit.
const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 780 || words >= 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters, ${words} words`);
}

// Brief guard, checked after a first run: the entry must carry both the
// reusable formula with its swap slot and the filled example, or the
// judge gate (no formula, no example) would sink it.
for (const marker of ["FORMULA", "[PRODUCT]", "EXAMPLE"]) {
  if (!ENTRY.includes(marker)) {
    throw new Error(`entry is missing its ${marker} section`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify after write: the file on disk must equal the constant exactly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY || Buffer.byteLength(written, "utf8") !== bytes) {
  throw new Error("readback mismatch: entry.txt differs from the entry");
}

console.log(`wrote ${outPath}: ${chars} characters, ${bytes} bytes, ${words} words`);
