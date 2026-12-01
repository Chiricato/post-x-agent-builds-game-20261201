// Star Catcher entry: the video posted on X is the entry, and this program
// only hands the house that post's address. It reads POST.json out of the
// repository and writes the same bytes into the output directory — nothing
// more. The post's views, likes, reposts, quotes and replies are read from
// X itself, never from anything this program writes. Standard library only,
// Node 22, no network, no wall clock, and it never removes the output
// directory it writes into.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// POST.json must be a JSON object naming the post with a url string. The
// shape of that address (an X post link) is the gate's own check on the
// server; here we only refuse a file that is not an object with a url,
// so a placeholder still copies through for a local run.
function validatePostJson(raw: string): { url: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error('POST.json is not valid JSON');
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('POST.json must be a JSON object');
  }
  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== 'string' || url.length === 0) {
    throw new Error('POST.json must carry a url string');
  }
  return { url };
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const source = join(BOT_DIR, 'POST.json');
const target = join(OUTPUT_DIR, 'POST.json');
let text: string;
try {
  text = readFileSync(source, 'utf8');
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
validatePostJson(text);
writeFileSync(target, text);
console.log(`POST.json copied to ${target}`);
