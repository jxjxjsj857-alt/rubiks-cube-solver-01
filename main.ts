// Rubik's Cube solver for make.fun's rubiks-cube-solver-01 (6 December 2026).
//
// One program answers all 10 instances of a set in a single run: it reads
// /input/<id>/cube.txt (a 54-letter facelet string) and writes
// /output/<id>/solution.txt (moves separated by spaces, half-turn metric).
//
// Method: Herbert Kociemba's two-phase algorithm as cubejs 1.3.2 implements it
// (twophase.mjs, MIT — see NOTICE), driven in stages by fixed node budgets.
// Node budgets, never the wall clock, bound the work, so the two graded
// executions write identical bytes. Per cube:
//   1. seek a solution of at most 20 moves with 20,000,000 search nodes;
//   2. if none fits, seek at most 21 moves with 8,000,000 nodes;
//   3. if still none, take the first solution of at most 22 moves
//      (the house baseline's own answer), so every instance is answered.
// Scrambles are 16–18 moves, so a solution of 20 or fewer already beats the
// house baseline's first-solution-at-22 on most cubes; the staged budgets
// spend the search where shorter solutions are actually reachable.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let r = solve(cube, { maxLength: 20, nodes: 20000000 });
  if (!r.moves) r = solve(cube, { maxLength: 21, nodes: 8000000 });
  if (!r.moves) r = solve(cube, { maxLength: 22, first: true });
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (r.moves ?? []).map(moveName).join(' ') + '\n');
}
