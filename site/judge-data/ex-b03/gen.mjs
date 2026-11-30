import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261206);
const lit = (k, text) => ({ input: `${k}\n${text}\n` });
const LETTERS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const MIXED = LETTERS + LETTERS + '0123456789 .,!?-:;()';
/** Random text that neither starts nor ends with a space. */
function text(len, chars) {
  let s = Array.from({ length: len }, () => chars[r.int(0, chars.length - 1)]).join('');
  return 'x' + s.slice(1, -1) + 'Z';
}

const tests = [
  lit(1, 'z'),
  lit(1, 'Z'),
  lit(-1, 'a'),
  lit(-1, 'A'),
  lit(0, 'Nothing moves.'),
  lit(26, 'A full turn'),                      // 26 is a whole turn
  lit(-26, 'A full turn back'),
  lit(25, 'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ'),
  lit(-25, 'abcdefghijklmnopqrstuvwxyz ABCDEFGHIJKLMNOPQRSTUVWXYZ'),
  lit(1000, 'Big shift: 1000 = 38 * 26 + 12'),
  lit(-1000, 'Big shift back, 12 places'),
  lit(13, 'Two  spaces  in  a  row, kept as they are.'),
  lit(7, '0123456789 .,!?-:;()'),               // nothing to change
  lit(r.int(-1000, 1000), text(1000, MIXED)),
  lit(r.int(-1000, -1), text(1000, MIXED)),
  lit(r.int(1, 1000), text(999, LETTERS)),
  lit(r.int(-30, 30), text(500, MIXED)),
];

export default { subtasks: [{ points: 100, tests }] };
