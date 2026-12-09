import { mkdirSync, writeFileSync } from "node:fs";

// One-line Yelp review written by a dog (<=200 chars).
const review =
  "★★★★★ The dishwasher. It hums, it steams, and sometimes the big human opens it and there's CHEESE on a plate at my exact height. I have never told anyone.";

// The gate only accepts 1-200 characters, so refuse to write an over-long review.
if (review.length === 0 || review.length > 200) {
  throw new Error(`Review must be 1-200 characters, got ${review.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
