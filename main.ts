import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One image: a golden retriever sitting perfectly still on a burst sofa
// cushion, fluff on its head, nose and paws, side-eyeing away from the
// camera as if it never touched the thing. 1024x1024, no text.
//
// The bundled PNG is the default entry. If the harness asks for a .jpg
// path (ENTRY_OUTPUT_PATH), the bundled JPEG of the same image is copied
// instead, so the bytes always match the extension.
const here = dirname(fileURLToPath(import.meta.url));

const outputPath =
  process.env.ENTRY_OUTPUT_PATH ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.png")
    : "/output/entry.png");

const ext = extname(outputPath).toLowerCase();
const source =
  ext === ".jpg" || ext === ".jpeg"
    ? join(here, "dog-sofa.jpg")
    : join(here, "dog-sofa.png");

const { size } = statSync(source);
if (size < 10_000) {
  throw new Error(`Entry image looks truncated (${size} bytes)`);
}

mkdirSync(dirname(outputPath), { recursive: true });
copyFileSync(source, outputPath);
