// The Alarm Clock's Funniest Excuse — make.fun entry (program/v1).
//
// Writes a single one-line excuse, spoken by the alarm clock itself,
// to /output/entry.txt. The line is at most 100 characters, plain ASCII,
// one line, no trailing blank lines.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang, you snoozed me, I rang, you snoozed me. At some point this is a you problem.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
