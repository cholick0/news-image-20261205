// news-image-20261205 entry (Node 22, standard library only).
// Copies the frontpage image held in this repository to the output
// directory as entry.png. Silent on success: nothing is written to stdout.
// The output directory is provided by the grader (or MAKEFUN_OUTPUT_DIR
// locally); this program never creates or removes it.

import { copyFileSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const source = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dest = join(outDir, "entry.png");

copyFileSync(source, dest);

// Gate self-check: warn on stderr (stdout stays empty) if the shipped
// image would break the gate limits of 1 MiB and 1024x1024 pixels.
// The picture is identified by its first bytes, as the gate does: a PNG
// signature followed by an IHDR chunk carrying width and height.
const MAX_BYTES = 1048576;
const MAX_PIXELS = 1024;
const size = statSync(source).size;
if (size > MAX_BYTES) {
  console.error(`gate: entry.png is ${size} bytes, over the ${MAX_BYTES} byte cap`);
}
const head = readFileSync(source).subarray(0, 24);
const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = head.length >= 24 && pngSignature.every((b, i) => head[i] === b);
if (!isPng) {
  console.error("gate: entry.png does not start with a PNG signature");
} else {
  const width = head.readUInt32BE(16);
  const height = head.readUInt32BE(20);
  if (width > MAX_PIXELS || height > MAX_PIXELS) {
    console.error(`gate: entry.png is ${width}x${height} pixels, over the ${MAX_PIXELS}x${MAX_PIXELS} cap`);
  }
}
