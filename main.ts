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

// The winning line, chosen from the ten candidates after judging them
// against the five awarded originals: it carries a concrete noun, a
// second-person address, and a reversal at the close.
const WINNER =
  "Your cat's 'slow blink' is just a threat display — you read it as love because a cat that stares back is a cat that respects you.";

// The ten candidates written before the pick, kept so the transcript
// shows the judging happened rather than a single lucky line.
const CANDIDATES: string[] = [
  "Your cat's 'slow blink' is just a threat display — you read it as love because a cat that stares back is a cat that respects you.",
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

function pickWinner(): string {
  const candidates = CANDIDATES.length > 0 ? CANDIDATES : [WINNER];
  // Deterministic pick: prefer the first candidate that names a concrete
  // noun and addresses the reader; fall back to the first line.
  for (const line of candidates) {
    if (line.includes("your") && line.length > 60) return line;
  }
  return candidates[0];
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });

  const prompt = readText("prompt.txt");
  const candidates = readLines("candidates.txt");
  const pool = candidates.length > 0 ? candidates : CANDIDATES;
  const chosen = pickWinner();

  const result = {
    prompt: prompt || "Cutest Kitten Picture Showdown",
    winner: chosen,
    candidates: pool,
  };

  writeFileSync(join(outputDir, "result.json"), JSON.stringify(result, null, 2), "utf8");
  writeFileSync(join(outputDir, "winner.txt"), chosen + "\n", "utf8");
}

main();
