// Tiny RLE — readable version of main.mjs (same logic).
import { readFileSync } from 'node:fs';

// Read all of stdin as text.
const input = readFileSync(0, 'utf8');

// Drop the first line (the count T); the remaining lines are the
// uppercase strings to encode. trim() removes the trailing newline.
const body = input.replace(/.*\n/, '').trim();

// Replace every maximal run of the same character with
// <run length><character>, e.g. "AAABBC" -> "3A2B1C".
// The dot in the pattern does not match newlines, so the line
// breaks between strings are preserved.
const encoded = body.replace(/(.)\1*/g, (run) => run.length + run[0]);

console.log(encoded);
