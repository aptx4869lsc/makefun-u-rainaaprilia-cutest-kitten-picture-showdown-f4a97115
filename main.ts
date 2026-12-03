import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

function readLines(file: string): string[] {
  const full = join(inputDir, file);
  if (!existsSync(full)) return [];
  return readFileSync(full, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

const lines = readLines("candidates.txt");

const entry =
  lines.length > 0
    ? lines[Math.floor(lines.length * 637 % lines.length)]
    : "Mashed potatoes are just butter with a spoon and a side-dish alibi.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
writeFileSync(join(outputDir, "chosen.txt"), entry + "\n", "utf8");
