// Tiny RLE — readable reference for the golfed main.mjs entry.
// Competition: "Tiny RLE: Shortest Node 22 Run-Length Encoder Wins"
// Slug: u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e
//
// Input (stdin): line 1 = T (number of test cases), then T lines,
// each a non-empty string of uppercase ASCII letters.
// Output (stdout): one line per test case, the run-length encoding
// where each maximal run of identical characters becomes <count><char>.
// Example: AAABBC -> 3A2B1C

import fs from 'fs';

// Read all of stdin (fd 0) as a string and split into lines.
// `readFileSync(0)` returns a Buffer; `+ ''` coerces it to a string.
const lines = (fs.readFileSync(0) + '').split('\n');
const t = Number(lines[0]);

for (let i = 1; i <= t; i++) {
  const line = lines[i];
  // /(.)\1*/g matches each maximal run of one repeated character.
  // Replace every run with its length followed by the character.
  console.log(line.replace(/(.)\1*/g, (match, char) => match.length + char));
}
