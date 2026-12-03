// run210 — u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1
// The entry is a single short text: a one-star review of Earth written by a
// disappointed alien tourist. This program writes that text to
// /output/entry.txt, exactly as the sealed gate scorer expects (UTF-8,
// 1 to 250 characters, at most two sentences).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// The review itself: a traveller's complaint about Earth's fastest
// transport, told with fresh alien eyes and closed on a one-star verdict.
const REVIEW =
  "I was told the dominant species was intelligent, yet their fastest transport involves hundreds of them sitting motionless in sealed tubes, breathing each other's air, to travel slower than weather. One star: would not be delayed here again.";

// The grader's output directory is expected to exist, but creating it when
// absent costs nothing and keeps the write from failing on a bare mount.
mkdirSync(OUTPUT_DIR, { recursive: true });
const target = join(OUTPUT_DIR, ENTRY_FILE);
writeFileSync(target, REVIEW, "utf8");
console.log(`entry written to ${target} (${REVIEW.length} chars)`);
