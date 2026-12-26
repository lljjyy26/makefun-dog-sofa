// One Image: Dog Pretending It Never Touched the Sofa Cushion
//
// The entry is a single 1024x1024 image of a golden retriever sitting
// proudly in the middle of exploded sofa-cushion fluff, wearing the
// completely innocent expression of a dog who has never, in his life,
// touched that sofa.
//
// The competition harness runs this program and judges the image it
// writes to /output/entry.png. The artwork itself lives in this
// repository as dog-sofa.jpg (1024x1024 JPEG, well under the 1 MiB
// gate), so this program simply copies those bytes out unchanged.
// Copying byte-for-byte keeps the judged image identical to the
// committed artwork: no recompression, no resizing, no surprises.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const sourcePath: string = fileURLToPath(
  new URL("./dog-sofa.jpg", import.meta.url),
);
const outputPath: string = "/output/entry.png";

// The gate refuses anything over 1 MiB, so fail loudly here rather
// than silently shipping an image that can never be judged.
const maxBytes: number = 1_048_576;
const { size }: { size: number } = statSync(sourcePath);
if (size === 0 || size > maxBytes) {
  throw new Error(
    `dog-sofa.jpg is ${size} bytes; the gate allows 1..${maxBytes}`,
  );
}

mkdirSync(dirname(outputPath), { recursive: true });
copyFileSync(sourcePath, outputPath);

console.log(`Wrote ${outputPath} (${size} bytes) from ${sourcePath}`);
