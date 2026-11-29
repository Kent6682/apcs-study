import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20180611);

const CODE = { A: '0101', B: '0111', C: '0010', D: '1101', E: '1000', F: '1100' };

/** word: the characters to encode, e.g. 'DEBD'. Checks the promises of the statement. */
function lit(word, single = false) {
  if (word.length < 1 || word.length > 4 || (single && word.length !== 1)) throw new Error('bad N');
  if ([...word].some((ch) => !(ch in CODE))) throw new Error('bad character');
  return { input: `${word.length}\n${[...word].map((ch) => [...CODE[ch]].join(' ')).join('\n')}\n` };
}
const random = (n) => Array.from({ length: n }, () => 'ABCDEF'[r.int(0, 5)]).join('');

// Subtask 1: one character. All six.
const s1 = [...'ABCDEF'].map((ch) => lit(ch, true));

// Subtask 2: up to four characters.
const s2 = [
  lit('EF'), lit('DEBD'), lit('ABCD'), lit('FEDC'), lit('AAAA'), lit('BA'), lit('CCF'),
  lit('FAD'), lit('EEB'), lit('DCBA'), lit('BFAE'), lit('C'),
  lit(random(4)), lit(random(4)), lit(random(4)), lit(random(3)), lit(random(2)), lit(random(4)),
];

export default { subtasks: [{ points: 50, tests: s1 }, { points: 50, tests: s2 }] };
