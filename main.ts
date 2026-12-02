// Standup Alibi — make.fun program/v1 entry.
// Writes the entry line to <output>/entry.txt.
const fs = require('node:fs');
const path = require('node:path');

const LINE = 'My smart lock updated overnight and now wants a password I apparently set in a dream.';
const MAX_CHARS = 180;

function main() {
  if (LINE.length > MAX_CHARS) throw new Error('entry exceeds the character cap');
  if (Buffer.byteLength(LINE, 'utf8') > MAX_CHARS) throw new Error('entry exceeds the byte cap');
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'entry.txt'), LINE + '\n');
}

main();
