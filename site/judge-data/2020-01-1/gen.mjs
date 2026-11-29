import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20200111);

const MOVES = [0, 2, 5];
const BEATS = { 0: 5, 2: 0, 5: 2 };      // BEATS[x] wins against x
const LOSES = { 0: 2, 2: 5, 5: 0 };      // LOSES[x] loses against x

/** sub: 1 (N = 1), 2 (N = 2, different moves) or 3. Checks the promises of the statement. */
function lit(f, y, sub = 3) {
  if (!MOVES.includes(f) || y.some((v) => !MOVES.includes(v))) throw new Error('bad move');
  if (y.length < 1 || y.length > 10) throw new Error('bad N');
  if (sub === 1 && y.length !== 1) throw new Error('subtask 1 has N = 1');
  if (sub === 2 && (y.length !== 2 || y[0] === y[1])) throw new Error('subtask 2 has two different moves');
  return { input: `${f}\n${y.length}\n${y.join(' ')}\n` };
}
/** What the brother plays in round k + 1 (k from 0), given the sister's moves so far. */
const brother = (f, y, k) => (k === 0 ? f : k >= 2 && y[k - 1] === y[k - 2] ? BEATS[y[k - 1]] : y[k - 1]);
/** The sister's moves that keep the first `rounds` rounds level when the brother opens with f. */
function level(f, rounds) {
  const y = [];
  for (let k = 0; k < rounds; k++) y.push(brother(f, y, k));
  return y;
}
/** Level until round k, where the brother wins or loses; the moves after that are random and must not be used. */
function decided(f, k, n, brotherWins) {
  const y = level(f, k);
  const mine = y[k - 1];
  y[k - 1] = brotherWins ? LOSES[mine] : BEATS[mine];
  while (y.length < n) y.push(MOVES[r.int(0, 2)]);
  return lit(f, y);
}

// Subtask 1: one round. All nine games.
const s1 = [];
for (const f of MOVES) for (const y of MOVES) s1.push(lit(f, [y], 1));

// Subtask 2: two rounds, the sister's moves differ. Three games end in round 1, six in round 2.
const s2 = [
  lit(0, [2, 5], 2), lit(2, [0, 5], 2), lit(5, [2, 0], 2),
  lit(0, [0, 2], 2), lit(0, [0, 5], 2), lit(2, [2, 0], 2),
  lit(2, [2, 5], 2), lit(5, [5, 0], 2), lit(5, [5, 2], 2),
];

// Subtask 3.
const s3 = [
  lit(0, level(0, 10)), lit(2, level(2, 10)), lit(5, level(5, 10)),   // level to the end
  lit(5, level(5, 2)), lit(0, level(0, 3)),
  decided(0, 3, 10, true), decided(2, 3, 10, false), decided(5, 3, 3, true),
  decided(5, 4, 10, false), decided(0, 4, 10, true),
  decided(2, 5, 10, true), decided(0, 6, 10, false),
  decided(2, 7, 10, false), decided(0, 7, 10, true),
  decided(5, 8, 10, true), decided(0, 9, 10, false),
  decided(5, 10, 10, false), decided(0, 10, 10, true),
];

export default { subtasks: [{ points: 20, tests: s1 }, { points: 20, tests: s2 }, { points: 60, tests: s3 }] };
