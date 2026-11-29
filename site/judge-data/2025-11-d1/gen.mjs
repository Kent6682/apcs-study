import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20251111);

/** stacks: arrays of [letter, score], top first. */
const lit = (stacks) => ({ input: `${stacks.length}\n${stacks.map((s) => `${s.length} ${s.map((x) => x.join(' ')).join(' ')}`).join('\n')}\n` });
/** Shorthand: 'A1 B5' is a stack with A (1 point) on top of B (5 points). */
const st = (text) => text.split(' ').map((x) => [x[0], Number(x.slice(1))]);

const stack = (len, letters, maxScore = 10) => Array.from({ length: len }, () => [letters[r.int(0, letters.length - 1)], r.int(1, maxScore)]);
const random = (k, minLen, maxLen, letters, maxScore) => lit(Array.from({ length: k }, () => stack(r.int(minLen, maxLen), letters, maxScore)));

// Subtask 1: three stacks.
const s1 = [
  lit([st('A1'), st('B1'), st('C1')]),                               // nothing matches
  lit([st('A1'), st('A2'), st('A9')]),                               // only one pair can go: take the two best
  lit([st('A1 B5'), st('A1 B5'), st('A9')]),                         // the greedy first move loses
  lit([st('A1 A1 A1 A1'), st('A1 A1'), st('A1 A1')]),                // 8 items, all can go
  lit([st('A5 A5 A5'), st('A5'), st('B9 A5')]),                      // the B blocks one A for good
  lit([st('X1 A9 A9'), st('X1 A9 A9'), st('Y1')]),
  random(3, 4, 6, 'AB'),
  random(3, 12, 12, 'A'),                                            // one letter: every pair of tops matches
  random(3, 12, 12, 'AB'),
  random(3, 12, 12, 'ABC'),
  random(3, 8, 12, 'AB', 1),                                         // all scores 1: count the pairs
  random(3, 12, 12, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'),
];

// Subtask 2.
const s2 = [
  lit([st('A3 B4'), st('A5 B1')]),
  lit([st('A1'), st('A1'), st('A1'), st('A1'), st('A1'), st('A7')]), // six tops, three pairs
  lit([st('A9 B1'), st('A9 C1'), st('B5 C5'), st('C5 B5')]),
  random(4, 12, 12, 'AB'),
  random(5, 12, 12, 'AB'),
  random(6, 12, 12, 'A'),                                            // the largest number of positions to remember
  random(6, 12, 12, 'AB'),
  random(6, 12, 12, 'ABC'),
  random(6, 12, 12, 'ABCD'),
  random(6, 1, 12, 'AB'),
  random(6, 12, 12, 'AAAB'),                                         // mostly one letter
  random(6, 12, 12, 'A', 1),
  random(2, 12, 12, 'AB'),
  random(6, 11, 12, 'ABC', 2),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
