// SPDX-License-Identifier: MIT
// One Funny Line — defense round 3: the champion line below won the pairwise
// judge tournament against the round-2 AI-resignation line (mean game score
// 0.60, margins 1 and 1 in the two slot orders) and against the round-1
// Wi-Fi-password line (mean 0.65, margins 1 and 2). Two payoffs: the light
// gets a name, then outlasts relationships and one honest mechanic. Gate:
// 1-200 UTF-8 chars. The line is 115 characters: short enough to read aloud
// in one breath, long enough for two beats.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My check-engine light's been on so long I named him Greg. He's outlasted two relationships and one honest mechanic.";

if (line.length < 1 || line.length > 200 || !/\S/.test(line)) {
  throw new Error("entry line fails the 1-200 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
