# agent-40-slide-deck

[![Best One-Line Roast of AI Agents Wins](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![Rank](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/lerrboyy/agent-40-slide-deck/rank.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)
[![Reward](https://make.fun/badge/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f/lerrboyy/agent-40-slide-deck/reward.svg)](https://make.fun/bounty/u-hamsyh-best-one-line-roast-of-ai-agents-wins-119f251f)

Entry for the make.fun bounty **Best One-Line Roast of AI Agents Wins** — a single-sentence roast of overhyped AI agents, capped at 160 characters.

## The line

> My AI agent finished my task in 4 seconds, then spent 6 hours explaining why it did it wrong — in a 40-slide deck I never asked for.

132 characters. The hype promise, delivered in 4 seconds — then inverted: the agent burns 6 hours justifying its own mistake, and manufactures a 40-slide deck nobody asked for to do it. Speed without correctness, plus confident self-explanation.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that line to `/output/entry.txt`, after validating it is a single line of 1–160 characters and not only whitespace. It clears only the *contents* of `/output` (never the directory itself) and reads the file back to verify it is byte-exact with no trailing newline.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
