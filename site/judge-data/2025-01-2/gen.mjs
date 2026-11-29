import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20250112);
const word = (len, letters = 'abcdefghijklmnopqrstuvwxyz') => Array.from({ length: len }, () => letters[r.int(0, letters.length - 1)]).join('');
const lit = (s, ops) => ({ input: `${s}\n${ops.length}\n${ops.join('\n')}\n` });
const ops = (k, kinds = [0, 1, 2]) => Array.from({ length: k }, () => kinds[r.int(0, kinds.length - 1)]);

// Subtask 1: at most 10 letters and a single perfect shuffle.
const s1 = [
  lit('ab', [2]),              // two letters: nothing moves
  lit('abcd', [2]),
  lit('abcdef', [2]),
  lit('aabbccddee', [2]),
  lit('zyxwvutsrq', [2]),
  lit(word(10), [2]),
  lit(word(8), [2]),
  lit(word(10, 'ab'), [2]),
  lit(word(6), [2]),
  lit(word(4), [2]),
];

// Subtask 2.
const s2 = [
  lit('ab', [0]),
  lit('ba', [1]),
  lit('abcd', [0, 0]),                       // swapping twice restores the string
  lit('dcba', [1, 1]),                       // sorting twice changes nothing more
  lit('abcdefgh', [2, 2, 2]),                // three shuffles of 8 letters bring it back
  lit('badcfe', [1, 0, 1, 0]),
  lit(word(100), ops(100)),
  lit(word(100), ops(100, [2])),
  lit(word(100), ops(100, [0, 1])),
  lit(word(100, 'ab'), ops(100)),
  lit(word(98), ops(99)),
  lit(word(50), ops(1, [0])),
  lit(word(64), ops(37)),
  lit(word(2), ops(100)),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
