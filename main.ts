import { writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.env.MAKEFUN_OUTPUT_DIR;
if (!dir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "I ate one sock. The other one left me first. Swipe right if you won't.";

const outPath = join(dir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read-back self-check: the file must hold exactly the line, nothing else.
const back = readFileSync(outPath, "utf8");
if (back !== line) {
  throw new Error("read-back mismatch");
}
const chars = [...back].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry length ${chars} outside the 1-160 gate`);
}
// Extended self-check: no trailing newline, not whitespace-only, and the
// byte length matches the UTF-8 encoding of the line exactly.
if (back.endsWith("\n") || back.trim().length === 0) {
  throw new Error("entry must not end with a newline or be whitespace-only");
}
const bytes = Buffer.byteLength(back, "utf8");
if (bytes !== Buffer.byteLength(line, "utf8")) {
  throw new Error("entry byte length mismatch");
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("entry must be a single line");
}
