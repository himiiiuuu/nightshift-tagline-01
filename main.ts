import { mkdirSync, writeFileSync } from "node:fs";

// Nightshift tagline: names what it measures (every x402 agent payment,
// on-chain), makes a concrete checkable claim (counts every payment), and
// carries the honesty angle (corrects the count in public). 13 words,
// 86 characters — inside the gate (1-100 chars, under fifteen words).
const tagline =
  "Nightshift counts every x402 agent payment on-chain, and corrects the count in public.";

if (tagline.length < 1 || tagline.length > 100) {
  throw new Error(`tagline must be 1-100 characters, got ${tagline.length}`);
}
const words = tagline.split(/\s+/).length;
if (words >= 15) {
  throw new Error(`tagline must be under fifteen words, got ${words}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, tagline, "utf8");
