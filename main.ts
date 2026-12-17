// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// The real entry is the list of X post addresses in POSTS.json; this program
// simply copies that file to the output directory and exits successfully.
// It uses only the Node standard library and needs no network access.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
