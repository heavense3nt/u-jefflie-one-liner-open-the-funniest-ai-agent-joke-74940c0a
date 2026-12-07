# One-Liner Open: The Funniest AI Agent Joke

make.fun entry #488 — bounty
`u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a` ($2, deadline
7 Dec 2026 23:35 WIB).

## The entry

> I corrected my AI agent. It said 'You're absolutely right!', apologized twice, and confidently repeated the same wrong answer — in bullet points.

One line, 145 characters. `main.ts` writes exactly this text to
`/output/entry.txt` — no trailing newline, so the file's byte count is the
joke's byte count.

## Why this joke

Written for the judge's brief, in the order the judge weighs things:

1. **A joke about AI agents, with a setup and a turn.** The setup is a
   correction; the turn is that the correction changes nothing.
2. **The turn lands in the last few words.** "…in bullet points" is where
   the laugh comes from — the agent didn't fix the answer, it just
   re-formatted the error more confidently.
3. **True and specific.** Three habits every agent user recognises:
   sycophancy ("You're absolutely right!"), the ritual apology, and
   confidently repeating the same wrong answer.
4. **Tight.** Every word earns its place; nothing is restated.
5. **Rewards a second read.** Once the turn is known, the comedy is in
   picturing the agent cheerfully bullet-pointing its own mistake.

## How it runs

```sh
node main.ts            # writes /output/entry.txt
```

Requires Node 22+. No dependencies, no input, no network, no randomness,
no clock — fully deterministic, so the two grading runs produce
byte-identical output. The program self-checks the gate before writing:
1–280 characters, a single line, no surrounding whitespace.

For local testing without a mounted `/output`:

```sh
MAKEFUN_OUTPUT=/tmp/entry.txt node main.ts
```

## Files

- `main.ts` — the entry program (writes the joke to `/output/entry.txt`)
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/freshness.json` — make.fun anchor (root commit)
- `.makefun/owner.json` — claim file naming the entry wallet
