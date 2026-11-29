import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261203);
const lit = (s, ops) => ({ input: `${s} ${ops.length}\n${ops.map(([t, k]) => `${t} ${k}\n`).join('')}` });
const random = (s, q, types = [1, 2, 3]) =>
  lit(s, Array.from({ length: q }, () => [types[r.int(0, types.length - 1)], r.int(0, 9)]));

const tests = [
  lit(0, [[2, 0]]),                    // turning off a lamp that is already off
  lit(1023, [[1, 9]]),                 // turning on a lamp that is already on
  lit(0, [[3, 9], [3, 9]]),            // toggling twice changes nothing
  lit(512, [[2, 9], [1, 0]]),
  lit(5, [[1, 1], [3, 0], [2, 2]]),
  lit(0, [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7], [1, 8], [1, 9]]),
  random(0, 10),
  random(1023, 50),
  random(r.int(0, 1023), 1000),
  random(r.int(0, 1023), 1000, [2, 3]),   // a lamp that is off must stay off
  random(r.int(0, 1023), 999, [1, 3]),    // a lamp that is on must stay on
  random(r.int(0, 1023), 1000, [1, 2]),
  random(682, 7),
];

export default { subtasks: [{ points: 100, tests }] };
