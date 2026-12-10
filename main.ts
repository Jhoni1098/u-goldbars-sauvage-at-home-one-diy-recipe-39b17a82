// Sauvage at Home: One DIY Recipe
// Writes an original inspired-by Dior Sauvage-style DIY recipe to /output/entry.txt.
// Note architecture of the formula: Calabrian bergamot on top; Sichuan pepper,
// lavender and star anise in the heart; ambroxan and vanilla at the base.
// Node 22 TypeScript — run with `node main.ts`.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "SAUVAGE AT HOME — inspired-by DIY eau de toilette (original formula, not the commercial scent).",
  "",
  "CONCENTRATE (10 ml): bergamot oil 2.0 ml; lavender oil 1.2 ml; Sichuan pepper oil 0.6 ml; star anise oil 0.4 ml; ambroxan 0.3 g pre-dissolved in 1 ml warm perfumer's alcohol; vanilla absolute 0.5 ml; perfumer's alcohol to 10 ml.",
  "",
  "MIX: base first — ambroxan solution, then vanilla; then the heart — lavender, pepper, star anise; bergamot last so the bright top stays on top. Swirl gently, never shake hard.",
  "",
  "MACERATE: seal and rest 14 days in a cool, dark place, swirling once a day.",
  "",
  "DILUTE: add 30 ml perfumer's alcohol (95% ethanol) to the 10 ml concentrate = 40 ml eau de toilette at 25% fragrance. Rest 2 more days, then filter through a coffee filter.",
  "",
  "SAFETY: patch-test 1 drop on your inner arm and wait 24 h; keep alcohol away from flame and heat; mix in a ventilated room; store upright, cool and dark, out of children's reach. Bergamot is phototoxic — avoid sun on sprayed skin.",
].join("\n");

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function main(): void {
  const chars = [...RECIPE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`Gate failed: entry is ${chars} chars, must be ${MIN_CHARS}-${MAX_CHARS}.`);
  }
  mkdirSync("/output", { recursive: true });
  const outPath = join("/output", "entry.txt");
  writeFileSync(outPath, RECIPE, "utf8");
  // Read back what was actually written and re-check the gate on the file itself,
  // so a partial write or encoding slip can never slip past silently.
  const written = readFileSync(outPath, "utf8");
  const writtenChars = [...written].length;
  if (written !== RECIPE || writtenChars < MIN_CHARS || writtenChars > MAX_CHARS) {
    throw new Error(`Verification failed: file holds ${writtenChars} chars, expected ${chars}.`);
  }
  console.log(`Wrote ${outPath} (${chars} characters, gate ${MIN_CHARS}-${MAX_CHARS} passed)`);
  console.log("---");
  console.log(RECIPE);
}

main();
