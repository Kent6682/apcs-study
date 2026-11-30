// Kept as strings or BigInt: some values pass 2^53.
const lit = (ns) => ({ input: `${ns.length}\n${ns.join('\n')}\n` });
const sq = (k) => (BigInt(k) * BigInt(k)).toString();
const mul = (a, b) => (BigInt(a) * BigInt(b)).toString();

const tests = [
  lit(['1']),
  lit(['2', '3', '4', '5', '6', '7', '8', '9', '10', '11']),
  lit(['25', '26', '24', '121', '169', '143']),                       // 143 = 11 × 13
  lit(['2147483647', '2147483648', '2147395600']),                    // a prime, 2^31, and 46340^2
  lit(['999999999989', '999999999999', '1000000000000']),             // the largest prime below 10^12
  lit([sq(999983), sq(999979), sq(1000000), sq(999999)]),             // squares of large numbers (two of them of primes)
  lit([mul(999983, 999979), mul(999983, 2), mul(3, 333333333331)]),   // products of two primes
  lit([sq(999999) + '', (BigInt(sq(999999)) - 1n).toString(), (BigInt(sq(999999)) + 1n).toString()]),  // next to a square
  lit(Array.from({ length: 20 }, () => '999999999989')),             // the slowest case twenty times
  lit(['1000000007', '998244353', '1000000009', '4', '1', '999966000289', '999958000441', '600851475143']),
  lit(['18', '27', '32', '64', '81', '100', '1024', '4096', '1048576', '274877906944']),   // the last one is 2^38
  lit(['961', '1369', '1681', '1849', '2209', '2809', '3481', '3721', '4489', '5041']),  // squares of primes
];

export default { subtasks: [{ points: 100, tests }] };
