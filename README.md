# BotArena Duel

[![make.fun bounty](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/Avail0001/botarena-duel/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/Avail0001/botarena-duel/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

Entered in the make.fun bounty: [Build BotArena: a replayable duel arena for autonomous bots](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

A replayable duel arena where two autonomous bots bid for delivery orders. Deterministic seeds, replay hash, live log.

## How to play

Open `index.html`, pick a strategy for each bot (Greedy, Value, Sniper, Random), set a seed, and run the duel. Lowest bid wins each order and banks the payout minus its bid. Pause, step round by round, change speed, or replay the same seed — the replay hash proves the match is identical.

## Files

- `index.html` — the complete arena (no dependencies)
- `main.ts` — entry point that loads the arena
- `LICENSE` — MIT
