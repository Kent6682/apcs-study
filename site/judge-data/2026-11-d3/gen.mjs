import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261103);

const digits = (n, pool = '0123456789') => Array.from({ length: n }, () => pool[r.int(0, pool.length - 1)]).join('');
const digitSum = (s) => [...s].reduce((a, c) => a + Number(c), 0);

/** k is a number, or 'sum' for the smallest k the statement allows. */
function test(s, k) {
  const limit = k === 'sum' ? digitSum(s) : k;
  if (limit < digitSum(s) || limit < 1 || limit > 2_000_000_000) throw new Error(`bad k for ${s}`);
  return { input: `${s}\n${limit}\n` };
}

// Subtask 1: |S| <= 20. Trying all 2^19 ways is fast enough.
const s1 = [
  test('10', 1),
  test('99', 98),
  test('0'.repeat(20), 1),                      // every way gives 0: 2^19 ways
  test('9'.repeat(20), 'sum'),                  // only the all-single-digits way fits
  test('1' + '0'.repeat(18) + '1', 2),          // leading zeros decide the count
  test(digits(20), 2_000_000_000),
  test(digits(20), 5000),
  test('12'.repeat(10), 300),
  test('19'.repeat(10), 1_000_000),
  test(digits(19, '0011223'), 77777),
];

// Subtask 2: up to 40 digits.
const s2 = [
  test(digits(40), 2_000_000_000),
  test(digits(40), 1_000_000),
  test(digits(40), 999),
  test(digits(40), 'sum'),
  test('1'.repeat(40), 2_000_000_000),
  test('9'.repeat(40), 'sum'),
  test('9'.repeat(40), 2_000_000_000),
  test('5'.repeat(40), 1_234_567_890),
  test('0'.repeat(31), 1),                      // 2^30 ways, the largest count in the tests
  test(digits(40, '01'), 100_000_000),
  test(digits(39), 123_456_789),
  test(digits(40, '123456789'), 2_000_000_000),
  test(digits(40, '000123456789'), 1_999_999_999),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
