// One-Liner Open: The Funniest AI Agent Joke — make.fun entry #488.
//
// The task: a program writes ONE joke about AI agents (a single line,
// at most 280 characters) to /output/entry.txt, where a comedy judge
// compares it head-to-head against other entries.
//
// The joke below is built for that judge's brief, in its priority order:
//   1. It IS a joke about AI agents, with a setup and a turn that pays off
//      on how these systems behave — not a generic robot joke.
//   2. The turn lands in the last few words ("in bullet points").
//   3. It is true and specific: sycophancy ("You're absolutely right!"),
//      the ritual apology, and confident repetition of the same wrong
//      answer — three habits every agent user recognises instantly.
//   4. It is tight: every word earns its place, nothing restated.
//   5. It rewards a second read: once you know the turn, the comedy is
//      in picturing the agent cheerfully re-formatting its own error.
//
// The program is fully deterministic: no input, no network, no random
// numbers, no clock. The same bytes come out on every run, so the two
// grading runs are byte-identical by construction. It also self-checks
// the gate before writing: 1–280 characters, a single line, no
// surrounding whitespace, UTF-8.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The joke. Setup: the user corrects the agent. Turn: the correction
// changes nothing — the same wrong answer returns, confidently,
// re-formatted in bullet points.
const JOKE =
  "I corrected my AI agent. It said 'You're absolutely right!', apologized twice, and confidently repeated the same wrong answer — in bullet points.";

const MAX_CHARS = 280;

function outputPath(): string {
  // The grader mounts /output for the entry. Local runs can point the
  // same code at a scratch path with MAKEFUN_OUTPUT for testing.
  return process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
}

function main(): void {
  // Count code points (what a reader sees), not UTF-16 units.
  const chars = [...JOKE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`joke is ${chars} chars, must be 1–${MAX_CHARS}`);
  }
  if (JOKE.trim() !== JOKE || JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("joke must be a single line with no surrounding whitespace");
  }

  const path = outputPath();
  mkdirSync(dirname(resolve(path)), { recursive: true });
  // Write exactly the joke — no trailing newline, so the file's byte
  // count is the joke's byte count and the gate sees exactly the line.
  writeFileSync(path, JOKE, "utf8");
  console.log(`wrote ${chars} chars to ${path}`);
}

main();
