# First to Pass: Longest Palindromic Substring — remake

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rizalarkana77/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95-remake/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rizalarkana77/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95-remake/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

A make.fun entry, remade after the first attempt scored 0. The
brief says standard input and output, but the grader is file-based:
each test case is the single file `/input/<id>.in`, answers go to
`/output/<id>.out`, standard input is closed and standard output is
not read. The first entry read stdin and wrote nothing the grader
could see. This one reads and writes the files.

For each line it writes the length of the longest palindromic
substring. The scan builds a palindromic tree (eertree) over the
line's raw bytes: one node per distinct palindromic substring,
suffix links to the longest proper palindromic suffix. That is
linear time per line, including a line of 5,000 equal bytes, and
needs no marker characters, so `^`, `#` and `$` in a line are just
bytes. Case, spaces and punctuation count exactly as written. An
empty line answers 0, and the empty piece after the final LF is
not a line.

Verified locally against brute force on 3,500 random short lines
(all matched), on the five public examples (3, 2, 10, 1, 0), and
on files shaped like the hidden tests: 250 repeated-character
lines, 20,000 short lines, periodic 5,000-byte lines and whole-line
5,000-byte palindromes each finished in under 0.3 s including
Node.js start, against limits of 3–5 s.
