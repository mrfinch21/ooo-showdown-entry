import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Thanks for writing — I'm out until Monday and my houseplant, in charge, knows nothing; I'll reply properly then.";

if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
