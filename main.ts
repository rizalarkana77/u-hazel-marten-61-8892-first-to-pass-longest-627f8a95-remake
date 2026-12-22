// Longest palindromic substring length, one integer per input line.
//
// The grader is file-based: each test case arrives as the single file
// /input/<id>.in and the answers go to /output/<id>.out. Standard
// input is closed and standard output is not read, so this program
// never touches either when /input exists. (A stdin fallback stays
// for running the same file by hand.)
//
// Method: a palindromic tree (eertree) built over the raw bytes of
// each line. Every distinct palindromic substring becomes one node;
// suffix links jump to the longest proper palindromic suffix, which
// keeps the whole scan linear even on a line of 5,000 equal bytes,
// the worst case for expanding around every centre. Bytes are
// compared exactly: case, spaces and punctuation all count, and no
// marker characters are needed, so lines holding ^, # or $ are safe.
//
// Lines end with LF, the last one too. The empty piece after the
// final LF is not a line; an empty line inside the file is a line
// and answers 0.

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Longest palindromic substring length of buf[start..end).
function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n < 2) return n;

  // Node 0: imaginary palindrome of length -1. Node 1: empty string.
  // Both suffix-link to node 0. Transitions live in one map keyed by
  // node * 128 + byte (input bytes are printable ASCII, below 128).
  const len: number[] = [-1, 0];
  const link: number[] = [0, 0];
  const next = new Map<number, number>();
  let last = 1; // node of the longest palindromic suffix so far
  let best = 1;

  for (let pos = 0; pos < n; pos++) {
    const c = buf[start + pos];
    // Find the longest suffix palindrome that c can extend on both
    // sides: the byte before it must equal c.
    let cur = last;
    for (;;) {
      const curlen = len[cur];
      if (pos - 1 - curlen >= 0 && buf[start + pos - 1 - curlen] === c) break;
      cur = link[cur];
    }
    const key = cur * 128 + c;
    const known = next.get(key);
    if (known !== undefined) {
      last = known;
      if (len[last] > best) best = len[last];
      continue;
    }
    // First sighting of this palindrome: create its node.
    const node = len.length;
    const nodeLen = len[cur] + 2;
    len.push(nodeLen);
    link.push(0);
    next.set(key, node);
    if (nodeLen === 1) {
      link[node] = 1;
    } else {
      // Suffix link: extend the next candidate suffix the same way.
      let temp = link[cur];
      for (;;) {
        const templen = len[temp];
        if (pos - 1 - templen >= 0 && buf[start + pos - 1 - templen] === c) break;
        temp = link[temp];
      }
      link[node] = next.get(temp * 128 + c) as number;
    }
    last = node;
    if (nodeLen > best) best = nodeLen;
    if (best === n) break; // the whole line is a palindrome
  }
  return best;
}

// Answers for one whole input file, as text: one integer per line.
function solve(data: Buffer): string {
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      answers.push(String(longestPalindrome(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // Bytes after the last LF (the spec says there are none) still
  // form a final line rather than being silently dropped.
  if (lineStart < data.length) {
    answers.push(String(longestPalindrome(data, lineStart, data.length)));
  }
  return answers.length === 0 ? '' : answers.join('\n') + '\n';
}

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (existsSync(inputDir)) {
  mkdirSync(outputDir, { recursive: true });
  for (const name of readdirSync(inputDir).sort()) {
    if (!name.endsWith('.in')) continue;
    if (!statSync(join(inputDir, name)).isFile()) continue;
    const data = readFileSync(join(inputDir, name));
    writeFileSync(join(outputDir, name.slice(0, -3) + '.out'), solve(data));
  }
} else {
  // Hand-run fallback only; the grader always provides /input.
  process.stdout.write(solve(readFileSync(0)));
}
