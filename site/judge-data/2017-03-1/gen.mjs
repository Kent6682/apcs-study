import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20170311);

/** sub: 1 (four digits), 2 (up to 9 digits) or 3. Checks the promises of the statement. */
function lit(x, sub = 3) {
  if (!/^[1-9][0-9]{0,999}$/.test(x)) throw new Error('bad X');
  if ((sub === 1 && x.length !== 4) || (sub === 2 && x.length > 9)) throw new Error('too long for the subtask');
  return { input: `${x}\n` };
}
/** A number with `len` digits; digits in odd places from [a, b], in even places from [c, d]. */
function number(len, a = 0, b = 9, c = 0, d = 9) {
  let x = '';
  for (let i = 0; i < len; i++) x += i % 2 === 0 ? r.int(a, b) : r.int(c, d);
  return (x[0] === '0' ? '1' : x[0]) + x.slice(1);
}

// Subtask 1: four digits.
const s1 = [
  lit('1000', 1), lit('9999', 1), lit('9090', 1), lit('1090', 1), lit('7294', 1), lit('1001', 1),
  lit(number(4), 1), lit(number(4), 1), lit(number(4), 1), lit(number(4), 1),
];

// Subtask 2: up to 9 digits.
const s2 = [
  lit('5', 2), lit('10', 2), lit('131', 2), lit('263541', 2), lit('909090909', 2), lit('999999999', 2),
  lit('100000000', 2), lit('214748364', 2),
  lit(number(9), 2), lit(number(8), 2), lit(number(7, 5, 9, 0, 4), 2), lit(number(5, 0, 3, 6, 9), 2),
];

// Subtask 3: up to 1000 digits.
const s3 = [
  lit('123456789012345678901234567890'),
  lit('9'.repeat(1000)),                          // 0
  lit('90'.repeat(500)),                          // 4500
  lit('09'.repeat(500).replace(/^0/, '1')),       // nearly the same the other way round
  lit('1' + '0'.repeat(999)),                     // 1
  lit(number(1000)),
  lit(number(1000, 7, 9, 0, 2)),
  lit(number(1000, 0, 1, 8, 9)),
  lit(number(999)),
  lit(number(999, 9, 9, 0, 0)),                   // 500 nines against 499 zeros
  lit(number(20)),
  lit(number(19)),
  lit(number(10)),
  lit(number(500, 0, 9, 0, 9)),
];

export default { subtasks: [{ points: 20, tests: s1 }, { points: 30, tests: s2 }, { points: 50, tests: s3 }] };
