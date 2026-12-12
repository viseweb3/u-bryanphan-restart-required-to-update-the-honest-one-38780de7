// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// The honest restart popup, unsaved tabs and all: it admits what restart
// costs and what snoozing really buys — one more interruption, mid-sentence.
const entry =
  "Update ready. Restart now to lose 40 unsaved tabs, one half-written apology, and the only copy of that form — or snooze me and I'll ask again mid-sentence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
