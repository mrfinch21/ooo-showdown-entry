import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

const line =
  "Thanks for writing — I'm out until Monday and my houseplant, in charge, knows nothing; I'll reply properly then.";

const charCount = [...line].length;
if (charCount < 1 || charCount > MAX_CHARS || line.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");

// Read back and confirm the file round-trips byte-identically.
const written = readFileSync(OUTPUT_PATH);
if (!written.equals(Buffer.from(line, "utf8"))) {
  throw new Error("written entry does not match the intended line");
}
