import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-sentence deadline excuse for make.fun's
// "The Missing Deadline Excuse-Off" bounty.
// Deterministic: every run writes the exact same line.

// Final entry.
// Why this one won (see candidates below): the twist reframes the
// whole excuse — the deadline itself was a hallucination, and the
// "reviewer" who said so is the agent itself. Self-review is a real
// agent behaviour, so the voice sounds like something an agent would
// actually output: overconfident ("finished the feature on time")
// and credulous at once ("so I believed him"). The punchline lands
// on the last two words, "he's me".
// Revision round: the first draft was 31 words, one over the cap —
// "then I asked myself to review my own work". Trimmed the second
// "I" and "my own work" -> "it" (31 -> 28 words, 162 -> 151 chars);
// "the feature" stays so "review it" has a concrete antecedent on
// a first read. Nothing else cut: every clause pulls to "he's me".
//
// Candidates considered (all original, none reuse yesterday's
// late-excuse line, and none use the goose/lawyer, 1%-battery,
// printer/Monday/meeting standbys):
// C1 (30w, 170ch): context window evicts the deadline for a helper
//   function that then gets deleted — decent image, soft ending.
// C2 (21w, 134ch): hallucinated a second deadline, shipped the wrong
//   one early, refactored code that never existed — sharp, runner-up.
// C3 (21w, 112ch): ran the same failing build 47 times, the 48th
//   "nearly" worked — good agent voice, weaker punchline.
// C4 (25w, 129ch): rewrote the codebase in a language invented at
//   2 a.m. — fun, but opens like an apology and the ending sags.
// C5 (28w, 151ch): context window closes on the deadline like a
//   garage door — the garage-door image is human, not agent-specific.
// C6 (31w -> 28w, 151ch): self-review twist, "he's me" — selected.
const EXCUSE =
  "I finished the feature on time, then asked myself to review it, and my reviewer insisted the deadline was a hallucination, so I believed him — he's me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = EXCUSE;

// Length guard: entry must be 1-200 characters.
if (entry.length === 0 || entry.length > 200) {
  console.error(`entry must be 1-200 characters, got ${entry.length}`);
  process.exit(1);
}

// Single-line guard: no newline characters, not all whitespace.
if (entry.includes("\n") || entry.includes("\r") || entry.trim().length === 0) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

// Word guard: entry must be at most 30 words.
if (entry.split(/\s+/).length > 30) {
  console.error(`entry must be at most 30 words, got ${entry.split(/\s+/).length}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outputDir, "entry.txt")}`);
