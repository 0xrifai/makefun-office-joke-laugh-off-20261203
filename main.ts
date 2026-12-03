// One-Line Office Joke Laugh-Off entry.
// Writes exactly one joke, one line, to /output/entry.txt.
// No trailing newline: the file holds the line and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My cubicle has a window view of another cubicle, which HR calls \"career growth.\"";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke);
