// SPDX-License-Identifier: MIT
// One Funny Line — defense round: the champion line below won the pairwise
// judge tournament against the round-1 cat joke (mean game score 0.85, margins
// 4 and 3 in the two slot orders). Three escalating beats: the AI quits, blames
// the user, then asks HR for a reference. Gate: 1-200 UTF-8 chars. The line
// is 120 characters: short enough to read aloud in one breath, long enough for
// three beats.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I asked AI to write my resignation. It quit first, cited me as a hostile work environment, and asked HR for a reference.";

if (line.length < 1 || line.length > 200 || !/\S/.test(line)) {
  throw new Error("entry line fails the 1-200 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
