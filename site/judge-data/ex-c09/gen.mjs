import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261216);
/** L[i], R[i] for i = 1..n (index 0 unused). */
const lit = (L, R) => ({ input: `${L.length - 1}\n${L.slice(1).map((l, i) => `${l} ${R[i + 1]}`).join('\n')}\n` });
function shuffled(n) {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) { const j = r.int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** A random tree: each new node takes a random free child slot of the nodes so far. Labels are shuffled. */
function random(n, labels = shuffled(n)) {
  const L = Array(n + 1).fill(0), R = Array(n + 1).fill(0);
  const slots = [[labels[0], 0], [labels[0], 1]];
  for (let i = 1; i < n; i++) {
    const j = r.int(0, slots.length - 1);
    const [u, side] = slots[j];
    slots[j] = slots[slots.length - 1];
    slots.pop();
    if (side === 0) L[u] = labels[i]; else R[u] = labels[i];
    slots.push([labels[i], 0], [labels[i], 1]);
  }
  return lit(L, R);
}
/** A chain: every node hangs on the previous one, on the given side (or a random side). */
function chain(n, side, labels = shuffled(n)) {
  const L = Array(n + 1).fill(0), R = Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) {
    const s = side === 'random' ? r.int(0, 1) : side;
    if (s === 0) L[labels[i - 1]] = labels[i]; else R[labels[i - 1]] = labels[i];
  }
  return lit(L, R);
}
/** A complete tree numbered level by level: node i has children 2i and 2i + 1. */
function complete(n) {
  const L = Array(n + 1).fill(0), R = Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    if (2 * i <= n) L[i] = 2 * i;
    if (2 * i + 1 <= n) R[i] = 2 * i + 1;
  }
  return lit(L, R);
}

const tests = [
  lit([0, 0], [0, 0]),                                     // one node
  lit([0, 0, 1], [0, 0, 0]),                               // the root is 2
  lit([0, 2, 0], [0, 0, 0]),
  random(3),
  complete(7),
  complete(1000),
  chain(1000, 0),                                          // all left: 1000 levels deep
  chain(1000, 1),                                          // all right
  chain(1000, 'random'),
  random(10),
  random(100),
  random(1000),
  random(1000),
  random(999, Array.from({ length: 999 }, (_, i) => 999 - i)),   // the root is the largest label
];

export default { subtasks: [{ points: 100, tests }] };
