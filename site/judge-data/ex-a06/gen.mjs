import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20261202);
// Kept as strings: numbers past 2^53 lose digits in JavaScript.
const digits = (len) => String(r.int(1, 9)) + Array.from({ length: len - 1 }, () => r.int(0, 9)).join('');

const ns = [
  '0', '7', '10', '100', '1200', '9075',
  '2147483647', '2147483648',          // the edge of int and one past it
  '4294967296',
  '999999999999999999',                // the largest digit sum
  '1000000000000000000',               // the limit: 19 digits, reversed is 1
  '123456789012345678',
  '908070605040302010',
  '100000000000000001',
  digits(18), digits(17), digits(12),
];
export default { subtasks: [{ points: 100, tests: ns.map((n) => ({ input: `${n}\n` })) }] };
