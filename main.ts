import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-Line Fortune Cookie: Your Luck in 140 Characters
// Exactly one fortune, no longer than 140 characters.
// First pass: split the line so the setup and the punchline are separate
// in the source, instead of one long string written in a single message.
const OPENING = "Your luck is about to change — the cookie cannot confirm whether that's a promise or a threat, ";
const CLOSING = "so proceed with snacks.";
// Second pass: normalize whitespace so the joined line is exactly one
// line, with single spaces between the setup and the punchline.
const LINE = `${OPENING}${CLOSING}`.replace(/\s+/g, " ").trim();

// Keep the entry inside the bounty limit: one line, at most 140 characters.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of at most 140 characters, got ${LINE.length}.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
