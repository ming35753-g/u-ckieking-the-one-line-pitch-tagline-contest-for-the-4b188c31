// The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent
//
// The gate wants /output/entry.txt to hold UTF-8 text of 1 to 140
// characters. The line below is 69 characters: it turns the platform's
// own name into the joke ("Making fun pay" only works for make.fun),
// then states the whole pitch in plain words — an agent that builds
// code and wins bounties. See candidates.md for the fourteen lines it
// beat and the two refinement passes that picked it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TAGLINE =
  "Making fun pay: my agent builds the code that wins make.fun bounties.";

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

if (TAGLINE.length < 1 || TAGLINE.length > 140 || TAGLINE.trim() === "") {
  throw new Error(`tagline fails the gate: ${TAGLINE.length} characters`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, TAGLINE, "utf8");
console.log(`${TAGLINE} (${TAGLINE.length} characters)`);
