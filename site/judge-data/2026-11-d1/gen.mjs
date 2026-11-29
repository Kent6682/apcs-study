import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261101);

function shuffled(n) {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = n - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** parentOf(i) for i = 2..n gives the tree before the cities are renumbered. */
function tree(n, maxc, parentOf, relabel = true) {
  const lab = relabel ? shuffled(n) : Array.from({ length: n }, (_, i) => i + 1);
  const cost = Array.from({ length: n }, () => r.int(1, maxc));
  const edges = [];
  for (let i = 2; i <= n; i++) edges.push([lab[parentOf(i) - 1], lab[i - 1]]);
  return { input: `${n}\n${cost.join(' ')}\n${edges.map((e) => e.join(' ')).join('\n')}${edges.length ? '\n' : ''}` };
}

const randomParent = (i) => r.int(1, i - 1);

// Subtask 1: n <= 18.
const s1 = [
  { input: '1\n7\n' },
  { input: '2\n5 3\n1 2\n' },
  { input: '4\n10 1 1 1\n1 2\n1 3\n1 4\n' },          // three cheap leaves beat the expensive centre
  { input: '6\n1 9 9 1 9 9\n1 2\n1 3\n1 4\n4 5\n4 6\n' }, // two cheap hubs joined by a road
  tree(18, 1000, randomParent),
  tree(18, 3, randomParent),
  tree(18, 1000, (i) => i - 1),                        // a line with shuffled numbers
  tree(17, 50, (i) => Math.floor(i / 2)),
];

// Subtask 2: a line, city i joined to city i + 1.
const s2 = [
  { input: '3\n1 100 1\n1 2\n2 3\n' },                 // both ends are cheaper than the middle
  { input: '5\n3 1 4 1 5\n1 2\n2 3\n3 4\n4 5\n' },
  tree(12, 20, (i) => i - 1, false),
  { params: [1, 100000, 1, 1000, 0], label: 'n = 100000，一直線，花費隨機' },
  { params: [2, 100000, 1, 1, 0], label: 'n = 100000，一直線，花費都是 1' },
  { params: [3, 99999, 1, 5, 0], label: 'n = 99999，一直線，花費 1 到 5' },
];

// Subtask 3.
const s3 = [
  tree(10, 9, randomParent),
  tree(12, 9, (i) => Math.max(1, i - r.int(1, 2))),
  { params: [11, 100000, 0, 1000, 1], label: 'n = 100000，隨機的樹' },
  { params: [12, 100000, 2, 1000, 1], label: 'n = 100000，一個城市連到其他所有城市' },
  { params: [13, 100000, 1, 1000, 1], label: 'n = 100000，一直線，編號打亂' },
  { params: [14, 100000, 3, 1000, 1], label: 'n = 100000，又長又細的樹' },
  { params: [15, 100000, 4, 10, 1], label: 'n = 100000，完全二元樹' },
  { params: [16, 100000, 5, 1000, 1], label: 'n = 100000，主幹上每個城市各接一個城市' },
  { params: [17, 99999, 0, 1, 1], label: 'n = 99999，隨機的樹，花費都是 1' },
];

export default {
  genFile: 'gen.h',
  subtasks: [
    { points: 20, tests: s1 },
    { points: 30, tests: s2 },
    { points: 50, tests: s3 },
  ],
};
