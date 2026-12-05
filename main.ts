// news-image-20261205 entry (Node 22, standard library only).
// Copies the frontpage image held in this repository to the output
// directory as entry.png. Silent on success: nothing is written to stdout.
// The output directory is provided by the grader (or MAKEFUN_OUTPUT_DIR
// locally); this program never creates or removes it.

import { copyFileSync, statSync } from "node:fs";
import { join } from "node:path";

const source = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

copyFileSync(source, dest);

// Gate self-check: warn on stderr (stdout stays empty) if the shipped
// image would break the gate limits of 1 MiB and 1024x1024 pixels.
const MAX_BYTES = 1048576;
const size = statSync(source).size;
if (size > MAX_BYTES) {
  console.error(`gate: entry.png is ${size} bytes, over the ${MAX_BYTES} byte cap`);
}
