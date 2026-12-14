// The Honest Excuse — make.fun bounty u-jackxyz72-the-honest-excuse-edcdb268
// Writes one line: the excuse given to a boss for missing a deadline,
// honest enough that a boss might actually accept it.
//
// The line: a flat, self-aware confession of perfectionist procrastination.
// No traffic, no sick pet — just the morning lost to one paragraph and an
// afternoon spent believing the rest would write itself.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The report is late because I spent the morning perfecting the first paragraph and the afternoon convinced the rest would write itself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
