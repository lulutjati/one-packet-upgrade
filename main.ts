// One Packet, One Genius Upgrade — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original line, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The upgrade: black garlic oil (mayu), the smoky ramen-shop condiment.
// Not the obvious egg, cheese or chili oil — a spoonful swirled through the
// broth lifts a packet toward a restaurant bowl: aroma (smoky, bitter-sweet),
// colour and texture (each strand slicked black-gold), and a place
// (a midnight ramen bar) the reader can taste.
const SENTENCE =
  'Swirl a spoonful of black garlic oil through the broth — smoky, bitter-sweet, slicking each strand black-gold — and the packet suddenly tastes like a midnight ramen bar.';

// The gate is the brief itself: one sentence, 1 to 180 characters, no line
// breaks, no links, no wallet addresses. Fail loudly here rather than
// shipping a bad entry.txt.
if (
  !SENTENCE ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 180 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
