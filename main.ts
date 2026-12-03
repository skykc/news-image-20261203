// News-image entry: Thursday 3 December 2026 (Node 22, standard library only).
//
// The entry is a single picture, entry.png, drawn as frontpage.html and rendered
// to 1024x1024. This program copies that picture to the output directory the
// grader hands it (/output, or MAKEFUN_OUTPUT_DIR outside the grader) and
// nothing else. It is deterministic: the same input bytes always produce the
// same output bytes, and it never touches the network, the clock, or the
// environment beyond the output directory name.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Read the picture once, check it against the gate's limits, then write it.
const picture = readFileSync(source);
const limits = { maxBytes: 1048576, maxWidth: 1024, maxHeight: 1024 };
const problems = gateProblems(picture, limits);
for (const p of problems) console.error(`main.ts: ${p}`);

// Create only the output directory itself (never delete it: on the grader it
// is a mount point). Then write the exact bytes through.
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`main.ts: wrote ${target} (${picture.length} bytes)`);

/** Every gate limit the picture breaks, as plain lines; empty when it is fine. */
function gateProblems(buf: Buffer, lim: { maxBytes: number; maxWidth: number; maxHeight: number }): string[] {
  const found: string[] = [];
  if (buf.length > lim.maxBytes) found.push(`picture cap: entry.png is ${buf.length} bytes (max ${lim.maxBytes})`);
  const dims = pngDims(buf);
  if (dims === null) {
    found.push('picture: entry.png is not a PNG whose size can be read');
  } else {
    if (dims.width > lim.maxWidth || dims.height > lim.maxHeight) {
      found.push(`picture cap: entry.png is ${dims.width}x${dims.height} (max ${lim.maxWidth}x${lim.maxHeight})`);
    }
    if (dims.width < 1 || dims.height < 1) found.push(`picture: entry.png is ${dims.width}x${dims.height}`);
  }
  return found;
}

/** Width and height from a PNG's IHDR chunk, or null when it is not a PNG. */
function pngDims(buf: Buffer): { width: number; height: number } | null {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (buf.length < 24 || !sig.every((v, i) => buf[i] === v)) return null;
  if (buf.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}
