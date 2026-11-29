import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20190614);

/** colours: a list of strings. sub: 1 (n <= 10000, colours 1..m), 2 (fits an int) or 3. Checks the promises of the statement. */
function lit(m, colours, sub = 3) {
  const n = colours.length;
  if (m < 1 || m > n || n > 2000) throw new Error('bad m or n');
  for (const c of colours) {
    if (!/^(0|[1-9][0-9]*)$/.test(c)) throw new Error(`bad colour ${c}`);
    if (c.length > 151 || (c.length === 151 && c !== '1' + '0'.repeat(150))) throw new Error('colour above 10^150');
    if (sub === 1 && (BigInt(c) < 1n || BigInt(c) > BigInt(m))) throw new Error('subtask 1 has colours 1..m');
    if (sub === 2 && BigInt(c) > 2147483647n) throw new Error('subtask 2 colours fit an int');
  }
  return { input: `${m} ${n}\n${colours.join(' ')}\n` };
}
const nums = (m, list, sub) => lit(m, list.map(String), sub);
const arr = (n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
const BIG = '9'.repeat(40);

// Subtask 1: n <= 10000, colours 1..m.
const s1 = [
  nums(1, [1], 1),
  nums(1, [1, 1, 1, 1], 1),                             // every cell on its own counts
  nums(3, [1, 2, 3], 1),
  nums(3, [1, 2, 2], 1),
  nums(3, [1, 2, 3, 1, 2, 3, 3, 2, 1], 1),              // 123 231 312 123 are fine, 233 332 are not, 321 is
  nums(2, [1, 1, 2, 2, 1, 1], 1),
  nums(4, [2, 1, 4, 3, 2, 1, 4, 2, 3, 1, 4], 1),
  nums(5, arr(40, 1, 5), 1),
  { params: [1, 5, 10000, 0, 5, 0], label: 'm = 5，n = 10000，隨機' },
  { params: [2, 3, 10000, 0, 3, 0], label: 'm = 3，n = 10000，隨機' },
  { params: [3, 5000, 10000, 1, 5000, 0], label: 'm = 5000，n = 10000，每個區間都算' },
  { params: [4, 5000, 10000, 2, 5000, 0], label: 'm = 5000，n = 10000，偶爾有重複的顏色' },
  { params: [5, 100, 10000, 3, 100, 0], label: 'm = 100，n = 10000，一段一段的排列' },
  { params: [6, 10000, 10000, 1, 10000, 0], label: 'm = n = 10000' },
  { params: [7, 2000, 10000, 1, 1999, 0], label: 'm = 2000，只有 1999 種顏色' },
];

// Subtask 2: colours fit an int.
const s2 = [
  nums(2, [0, 2147483647, 0, 0, 2147483647], 2),
  nums(3, [1000000000, 1000000001, 1000000002, 1000000000, 1000000002, 1000000002], 2),
  nums(3, [7, 300, 7, 12, 300, 5, 12, 12], 2),
  { params: [11, 100000, 200000, 1, 100000, 1], label: 'm = 100000，n = 200000，每個區間都算' },
  { params: [12, 100000, 200000, 2, 100000, 1], label: 'm = 100000，n = 200000，偶爾有重複的顏色' },
  { params: [13, 70000, 200000, 2, 150000, 1], label: 'm = 70000，n = 200000，顏色種類很多' },
  { params: [14, 8, 200000, 0, 12, 1], label: 'm = 8，n = 200000，隨機' },
  { params: [15, 3, 200000, 0, 200000, 1], label: 'm = 3，n = 200000，幾乎沒有重複的顏色' },
  { params: [16, 500, 200000, 3, 500, 1], label: 'm = 500，n = 200000，一段一段的排列' },
  { params: [17, 199999, 200000, 1, 200000, 1], label: 'm = 199999，n = 200000' },
  { params: [18, 50000, 199999, 1, 49999, 1], label: 'm = 50000，只有 49999 種顏色' },
  { params: [19, 60000, 200000, 3, 60000, 1], label: 'm = 60000，n = 200000，一段一段的排列' },
];

// Subtask 3.
const s3 = [
  lit(2, ['123456789012345678901234567890', '123456789012345678901234567891', '123456789012345678901234567890', '123456789012345678901234567890']),
  lit(2, ['0', '1' + '0'.repeat(150), '1' + '0'.repeat(149), '1' + '0'.repeat(150), '0', '0']),          // 0, 10^150 and 10^149
  lit(3, [BIG + '1', BIG + '2', BIG + '3', BIG + '1', '1' + BIG, '2' + BIG, '2' + BIG, '3' + BIG]),      // differ at the end, or at the start
  lit(2, ['4294967296', '0', '4294967297', '1', '18446744073709551616', '0', '18446744073709551617', '1']),   // equal after wrapping round at 2^32 or 2^64
  { params: [21, 10000, 20000, 1, 10000, 150], label: '150 位數，只有最後幾位不同，每個區間都算' },
  { params: [22, 10000, 20000, 2, 10000, -150], label: '150 位數，只有開頭幾位不同' },
  { params: [23, 5, 20000, 0, 7, 150], label: '150 位數，m = 5，隨機' },
  { params: [24, 300, 20000, 3, 300, -150], label: '150 位數，一段一段的排列' },
  { params: [25, 100000, 150000, 2, 100000, 20], label: '20 位數，m = 100000，n = 150000' },
  { params: [26, 40, 60000, 0, 2000, -50], label: '50 位數，只有開頭幾位不同，m = 40，隨機' },
  { params: [27, 2, 60000, 0, 3, 50], label: '50 位數，m = 2' },
  { params: [28, 30000, 60000, 1, 29999, -50], label: '50 位數，顏色比 m 少一種' },
  { params: [29, 1000, 30000, 2, 1500, 100], label: '100 位數，m = 1000' },
];

export default { genFile: 'gen.h', subtasks: [{ points: 20, tests: s1 }, { points: 48, tests: s2 }, { points: 32, tests: s3 }] };
