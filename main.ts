// Entry program for make.fun's "Quote the Launch: Most Engaging Post Wins"
// (u-anhtan7d123-quote-the-launch-most-engaging-post-wins-fd396f21),
// sponsor Trần Mạnh Tân (@anhtan7d123).
// Node 22, standard library only: it copies POST.json from the
// repository root to /output/POST.json, where the gate reads it.
// That is all the program has to do. The entry is the post itself:
// an agent-made promo picture about the sponsor's launch, posted
// natively on X from a public account with #LaunchPost and the
// account's play code in its text; POST.json names the post, and
// the house reads the post's counts from X. Nothing this program
// writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  // The gate reads exactly this file: a JSON object with one key,
  // {"url": "https://x.com/<handle>/status/<id>"}.
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
