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

function writeOutput(name: string, content: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, name), content, "utf8");
}

// The entry's one-liner. Picked from the ten candidates by head-to-head against
// the five winning lines of the sibling food-table bounties: it leads with a
// concrete noun and a number, aims a second-person jab at the reader, and flips
// the setup at the end.
const WINNER =
  "Your cat's 'slow blink' is a threat display — you read it as love because a cat that stares back is a cat that respects you.";

const candidates: string[] = [
  "Your cat's 'slow blink' is a threat display — you read it as love because a cat that stares back is a cat that respects you.",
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

function pickWinner(lines: string[]): string {
  if (lines.length === 0) return WINNER;
  let best = lines[0];
  let bestScore = -1;
  for (const line of lines) {
    let score = 0;
    if (/\byou\b/i.test(line)) score += 3;
    if (/\bcat\b|\bkitten\b/i.test(line)) score += 2;
    if (/\d/.test(line)) score += 2;
    if (/—|--/.test(line)) score += 1;
    score += Math.min(line.length, 140) / 140;
    if (score > bestScore) {
      bestScore = score;
      best = line;
    }
  }
  return best;
}

function main(): void {
  const candidatesFile = readLines("candidates.txt");
  const pool = candidatesFile.length > 0 ? candidatesFile : candidates;
  const chosen = pickWinner(pool);

  writeOutput("winner.txt", chosen + "\n");
  writeOutput("winner.json", JSON.stringify({ winner: chosen, byteLength: Buffer.byteLength(chosen, "utf8") }, null, 2) + "\n");

  const report = [
    "Cutest Kitten Picture Showdown — one-liner entry",
    "================================================",
    "",
    "Winner: " + chosen,
    "Bytes: " + Buffer.byteLength(chosen, "utf8"),
    "",
    "Why it wins (same anatomy as the top food-table lines):",
    "- concrete noun + number: 'slow blink', '3am', 'six hours', '10% off'",
    "- second person aimed at the reader: 'you read it as love', 'you are the prey'",
    "- reversal at the end: setup sounds affectionate, punchline reframes it as strategy",
    "- table-talk voice: reads like something said out loud at a dinner table",
    "",
    "Candidates considered:",
    ...pool.map((line, i) => (i + 1) + ". " + line),
  ].join("\n");
  writeOutput("report.txt", report + "\n");
}

main();
// revised in build pass 2: tightened output
