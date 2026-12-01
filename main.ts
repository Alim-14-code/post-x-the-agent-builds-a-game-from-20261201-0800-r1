// Rocket Dodger — make.fun entry "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800, Node 22, standard library only).
//
// The entry is the X post itself: an AI agent built a tiny browser game
// (game.html) from a single prompt, made a short video about it (video.mp4),
// and the post carrying that video is handed in through POST.json.
// This program copies POST.json from the repository root to /output/POST.json,
// where the gate reads it. That is all it has to do: the house reads the post
// and its counts from X itself, never from anything this program writes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Small validation before the copy: POST.json must be a JSON object with a
// string `url`. The placeholder address the repo ships with passes this check
// on purpose — it is replaced with the real post address once the video is up
// on X, and the gate, not this program, judges whether that address is real.
const postPath = join(BOT_DIR, 'POST.json');
let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post !== 'object' || post === null || typeof (post as { url?: unknown }).url !== 'string') {
  console.error('POST.json must be a JSON object with a string "url" field.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
