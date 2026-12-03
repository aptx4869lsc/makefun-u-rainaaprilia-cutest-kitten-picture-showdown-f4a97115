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

function readText(file: string): string {
  const full = join(inputDir, file);
  if (!existsSync(full)) return "";
  return readFileSync(full, "utf8").trim();
}

const WINNER =
  "Your cat's 'slow blink' is just a threat display — you read it as love because a cat that stares back is a cat that respects you.";

const FALLBACKS = [
  "Your kitten's 'zoomies at 3am' is a hunting drill — you are the prey, and the bedroom is the only room with soft things to practice on.",
  "Your cat kneading your lap is claiming you as furniture — the biscuits are just the deposit on a lease you never agreed to.",
  "Your cat bringing you a dead mouse is a coupon — 'you clearly cannot hunt, here is 10% off your dignity.'",
  "Your cat ignoring you for six hours then sitting on your keyboard is a hostage negotiation — the laptop is the only thing you love more than it.",
  "Your cat's 'purr' is a motor that runs on your anxiety — it purrs louder the more you worry, and you have been paying rent on that motor for years.",
  "Your cat knocking your water glass off the table is a physics experiment — the variable it controls is how much you flinch, and you flinch every time.",
  "Your cat sleeping on your face is a surveillance operation — it knows your dreams are the only thing you have never hidden from it.",
  "Your cat's 'gift' of a dead bird on the doormat is a resume — 'I can provide for us, unlike the human who buys kibble in bulk.'",
  "Your cat staring at the wall is reading the terms of a lease you never signed — you just assume it is being dramatic because it has a face.",
];

function pickFromCandidates(lines: string[]): string {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const line of lines) {
    if (seen.has(line)) continue;
    seen.add(line);
    ordered.push(line);
  }
  for (const line of ordered) {
    if (line === WINNER) return WINNER;
  }
  for (const line of ordered) {
    if (line.length >= 90 && line.includes("you")) return line;
  }
  return ordered[0] ?? WINNER;
}

function buildEntry(): { title: string; line: string } {
  const candidates = readLines("candidates.txt");
  const line = pickFromCandidates(candidates);
  const title = "Cutest Kitten Picture Showdown";
  return { title, line };
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });

  const { title, line } = buildEntry();

  const payload = JSON.stringify({ title, line }, null, 2) + "\n";
  writeFileSync(join(outputDir, "entry.json"), payload, "utf8");
  writeFileSync(join(outputDir, "line.txt"), line + "\n", "utf8");

  const digest = join(outputDir, "entry.txt");
  writeFileSync(digest, title + "\n" + line + "\n", "utf8");
}

main();
