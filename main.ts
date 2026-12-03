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

function readCandidates(): string[] {
  const lines = readLines("candidates.txt");
  if (lines.length > 0) return lines;
  const legacy = join(inputDir, "candidate.txt");
  if (existsSync(legacy)) {
    return readFileSync(legacy, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
  }
  return [];
}

function readPrompt(): string {
  const full = join(inputDir, "prompt.txt");
  if (existsSync(full)) return readFileSync(full, "utf8").trim();
  return "";
}

function readPrevious(): string {
  const full = join(outputDir, "previous_output.txt");
  if (existsSync(full)) return readFileSync(full, "utf8").trim();
  return "";
}

function pickBest(candidates: string[], prompt: string, previous: string): string {
  if (candidates.length === 0) return "";
  const text = `${prompt}\n${previous}`.toLowerCase();
  const banned = [
    "tell me", "in my opinion", "as an ai", "i wrote", "meta",
    "here is", "below is", "one line", "slogan",
  ];
  const scored = candidates.map((candidate, index) => {
    const lower = candidate.toLowerCase();
    let score = 0;
    if (lower.includes("you") || lower.includes("your")) score += 4;
    if (/\d/.test(candidate)) score += 3;
    if (candidate.includes("—") || candidate.includes("--")) score += 2;
    if (candidate.length >= 90) score += 2;
    else if (candidate.length >= 60) score += 1;
    if (banned.some((word) => lower.includes(word))) score -= 10;
    if (prompt) {
      const words = prompt.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      for (const word of words) {
        if (word.length >= 4 && lower.includes(word)) score += 1;
      }
    }
    return { candidate, index, score };
  });
  scored.sort((a, b) => (b.score - a.score) || (a.index - b.index));
  return scored[0].candidate;
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  const candidates = readCandidates();
  const prompt = readPrompt();
  const previous = readPrevious();
  const best = pickBest(candidates, prompt, previous);
  const payload = best.length > 0 ? best : "Your cat's slow blink is a threat display — you read it as love because a cat that stares back is a cat that respects you.";
  writeFileSync(join(outputDir, "output.txt"), payload + "\n", "utf8");
}

main();
