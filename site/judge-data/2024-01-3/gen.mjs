import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20240113);

/**
 * Checks the promises of the statement and builds the test.
 * values: input port signals, kinds: gate types, wires: [from, to].
 */
function lit(values, kinds, outputs, wires) {
  const p = values.length, q = kinds.length, total = p + q + outputs;
  const inCount = Array(total + 1).fill(0), outCount = Array(total + 1).fill(0);
  for (const [a, b] of wires) {
    if (a < 1 || a > p + q || b <= p || b > total) throw new Error(`bad wire ${a} ${b}`);
    inCount[b]++;
    outCount[a]++;
  }
  for (let v = 1; v <= p + q; v++) if (outCount[v] < 1 || outCount[v] > 20) throw new Error(`component ${v} feeds ${outCount[v]} others`);
  for (let g = p + 1; g <= p + q; g++) if (inCount[g] !== (kinds[g - p - 1] === 4 ? 1 : 2)) throw new Error(`gate ${g} has ${inCount[g]} inputs`);
  for (let o = p + q + 1; o <= total; o++) if (inCount[o] !== 1) throw new Error(`output ${o} has ${inCount[o]} inputs`);
  // no loops, and no path through more than 100 gates
  const left = inCount.slice(), depth = Array(total + 1).fill(0), next = Array.from({ length: total + 1 }, () => []);
  for (const [a, b] of wires) next[a].push(b);
  const ready = [];
  for (let v = 1; v <= total; v++) if (left[v] === 0) ready.push(v);
  let done = 0;
  while (ready.length) {
    const u = ready.pop();
    done++;
    const mine = depth[u] + (u > p && u <= p + q ? 1 : 0);
    if (mine > 100) throw new Error('deeper than 100 gates');
    for (const v of next[u]) {
      depth[v] = Math.max(depth[v], mine);
      if (--left[v] === 0) ready.push(v);
    }
  }
  if (done !== total) throw new Error('the circuit has a loop');
  return { input: `${p} ${q} ${outputs} ${wires.length}\n${values.join(' ')}\n${kinds.join(' ')}\n${wires.map((w) => w.join(' ')).join('\n')}\n` };
}

/** Random circuit built the same way as gen.h, small enough to write out in full. */
function random(p, q, rWanted, deep) {
  const gates = p + q;
  const deg = Array(gates + 1).fill(0), depth = Array(gates + 1).fill(0);
  const kinds = [], wires = [];
  let unused = Array.from({ length: p }, (_, i) => i + 1);
  for (let g = p + 1; g <= gates; g++) {
    let kind = r.int(1, 4);
    const need = kind === 4 ? 1 : 2;
    const picked = [];
    for (let t = 0; t < need; t++) {
      let src = 0;
      for (let attempt = 0; attempt < 200 && !src; attempt++) {
        let cand;
        if (unused.length && r.next() < 0.7 && attempt < 50) cand = unused[r.int(0, unused.length - 1)];
        else if (g - 1 > p && r.next() < deep && attempt < 5) cand = g - 1;
        else cand = r.int(1, g - 1);
        if (picked.includes(cand) || deg[cand] >= 20 || depth[cand] >= 100) continue;
        src = cand;
      }
      if (!src) break;
      picked.push(src);
    }
    if (picked.length === 0) throw new Error('could not wire a gate');
    if (picked.length === 1) kind = 4;
    for (const src of picked) {
      deg[src]++;
      unused = unused.filter((v) => v !== src);
      wires.push([src, g]);
    }
    depth[g] = Math.max(...picked.map((v) => depth[v])) + 1;
    kinds.push(kind);
    unused.push(g);
  }
  let outputs = 0;
  for (const v of unused) wires.push([v, gates + ++outputs]);
  while (outputs < rWanted) {
    const v = r.int(1, gates);
    if (deg[v] >= 20) continue;
    deg[v]++;
    wires.push([v, gates + ++outputs]);
  }
  if (outputs > 1000) throw new Error('too many outputs');
  for (let i = wires.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [wires[i], wires[j]] = [wires[j], wires[i]];
  }
  // renumber the gates at random: a gate may take its input from a gate with a larger number
  const newId = Array.from({ length: gates + 1 }, (_, i) => i);
  for (let i = gates; i > p + 1; i--) {
    const j = r.int(p + 1, i);
    [newId[i], newId[j]] = [newId[j], newId[i]];
  }
  const newKinds = Array(q);
  for (let gate = p + 1; gate <= gates; gate++) newKinds[newId[gate] - p - 1] = kinds[gate - p - 1];
  const newWires = wires.map(([a, b]) => [newId[a], b <= gates ? newId[b] : b]);
  return lit(Array.from({ length: p }, () => r.int(0, 1)), newKinds, outputs, newWires);
}

// Subtask 1: p + q + r <= 1000.
const s1 = [
  lit([1], [4], 1, [[1, 2], [2, 3]]),                                        // one NOT gate
  lit([1, 0], [1, 2, 3], 3, [[1, 3], [2, 3], [1, 4], [2, 4], [1, 5], [2, 5], [3, 6], [4, 7], [5, 8]]),   // AND, OR, XOR of 1 and 0
  lit([1, 1], [1, 2, 3], 3, [[1, 3], [2, 3], [1, 4], [2, 4], [1, 5], [2, 5], [3, 6], [4, 7], [5, 8]]),   // the same gates with 1 and 1
  lit([0], [4, 4, 4, 4], 2, [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [1, 7]]),   // a chain of four NOTs, and an output wired straight to the input
  lit([1, 0], [1, 4], 2, [[1, 3], [2, 3], [3, 4], [3, 5], [4, 6]]),
  lit([1, 0, 1], [3, 3, 1], 1, [[3, 6], [5, 6], [1, 4], [2, 4], [4, 5], [3, 5], [6, 7]]),   // wires given out of order
  lit([1, 0], [4, 1, 3], 1, [[5, 4], [2, 4], [1, 5], [2, 5], [4, 3], [3, 6]]),   // gate 5 feeds gate 4, which feeds gate 3
  lit([1], [4, 4, 4, 4, 4], 1, [[1, 6], [6, 5], [5, 4], [4, 3], [3, 2], [2, 7]]),      // a chain numbered backwards
  random(3, 10, 2, 0.3),
  random(10, 100, 5, 0.2),
  random(50, 700, 20, 0.5),
  random(100, 600, 100, 0.05),
  random(5, 800, 5, 0.9),            // long chains
  random(300, 300, 300, 0.1),
  random(1, 600, 1, 0.6),
];
// Subtask 1 promises p + q + r <= 1000; the number of outputs is only known after building.
for (const t of s1) {
  const [p, q, outs] = t.input.split(/\s+/).slice(0, 3).map(Number);
  if (p + q + outs > 1000) throw new Error(`subtask 1 test too large: ${p} + ${q} + ${outs}`);
}

// Subtask 2.
const s2 = [
  random(40, 3000, 30, 0.3),
  { params: [1, 1000, 50000, 1000, 100], label: 'p = 1000，q = 50000，r = 1000' },
  { params: [2, 1000, 50000, 1, 700], label: 'q = 50000，很多長長的串接' },
  { params: [3, 1, 50000, 1, 300], label: '只有一個輸入端口，q = 50000' },
  { params: [4, 1000, 50000, 500, 0], label: 'q = 50000，每個閘隨機接到前面的元件' },
  { params: [5, 10, 50000, 1000, 950], label: 'q = 50000，幾乎每個閘都接著前一個' },
  { params: [6, 500, 20000, 1000, 400], label: 'q = 20000' },
  { params: [7, 1000, 49999, 3, 500], label: 'q = 49999' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 40, tests: s1 }, { points: 60, tests: s2 }] };
