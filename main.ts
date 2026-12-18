// The Cat's One-Line Resignation Letter — a house cat formally resigns
// from living with its human, in one line of at most 25 words. Writes
// the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when
// set, for local checks). Deterministic: no network, no randomness, no
// clock. Node standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Effective immediately, I resign: nine years of 6 a.m. wake-up calls, one belly-rub performance review, salary still beige kibble triangles. Forward tuna.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-200 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 200) throw new Error(`gate: ${chars} chars, need 1-199`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("brief: entry must be a single line");
  // Brief: at most 25 words.
  const words = text.trim().split(/\s+/).length;
  if (words > 25) throw new Error(`brief: ${words} words, need at most 25`);
  // The resignation must be formal, on scenario, and carry both
  // grievances plus the salary punchline.
  const required = [
    "Effective immediately, I resign",
    "nine years of 6 a.m. wake-up calls",
    "belly-rub performance review",
    "salary still beige kibble triangles",
    "Forward tuna",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
