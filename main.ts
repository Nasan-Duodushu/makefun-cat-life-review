// Your Cat's One-Line Review of Your Life Choices — the cat reviews the human's retirement plan.
// Writes one line (at most 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The human's retirement plan is a lottery ticket and a houseplant she never remembers to water. I have eaten the plant. I am the retirement plan now.";
const LIMIT = 199;

const n = [...LINE].length;
if (n < 1 || n > LIMIT) {
  throw new Error(`entry is ${n} chars, must be 1-${LIMIT}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${n} chars to /output/entry.txt`);
