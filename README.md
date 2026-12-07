# rubiks-cube-solver-01

[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/jxjxjsj857-alt/rubiks-cube-solver-01/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/jxjxjsj857-alt/rubiks-cube-solver-01/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

A Rubik's Cube solver for make.fun's "Build the best Rubik's Cube solver" bounty ($150 in USDC). One program answers all 10 scrambled cubes of a set in a single run, as short as it can in the half-turn metric.

## Method

Herbert Kociemba's two-phase algorithm as cubejs 1.3.2 implements it (`twophase.mjs`, MIT — see `NOTICE`), driven in stages by fixed node budgets, never the wall clock, so repeated runs are byte-identical. Per cube:

1. seek a solution of at most 20 moves with 20,000,000 search nodes;
2. if none fits, seek at most 21 moves with 8,000,000 nodes;
3. if still none, take the first solution of at most 22 moves (the house baseline's own answer), so every instance is answered.

Scrambles are 16–18 moves, so a solution of 20 or fewer already beats the house baseline's first-solution-at-22 on most cubes.

## Run it

```sh
mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) reads `/input/<id>/cube.txt` for each instance and writes `/output/<id>/solution.txt`. Practice set: 9 of 10 cubes solved in 20 moves or fewer (one 18, two 19, six 20), one in 21 — about 667,000 of 1,000,000 points, above the house baseline's ~585,000.

## Files

- `main.ts` — the entry point and staged search driver.
- `cube.mjs` — the cubie model and facelet conversion (cubejs, MIT).
- `twophase.mjs` — the two-phase solver with its move and pruning tables (cubejs, MIT; table lookups hoisted into locals inside `solve()`).
- `LICENSE` — MIT. `NOTICE` — upstream copyright and licence notes.
