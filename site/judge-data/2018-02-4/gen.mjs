/** n as a string of digits. small: n <= 10^6. Checks the promises of the statement. */
function lit(n, small = false) {
  if (!/^[1-9][0-9]*$/.test(n) || BigInt(n) > 10n ** 18n || (small && BigInt(n) > 1000000n)) throw new Error(`bad N ${n}`);
  return { input: `${n}\n` };
}
const S = (n) => lit(String(n), true);

// Subtask 1: N <= 10^6.
const s1 = [
  S(1), S(9), S(10),               // 1, 9, 9
  S(25), S(30), S(99),
  S(100), S(101), S(111), S(112),  // 54, 54, 55, 56
  S(1000),
  S(1234), S(1233), S(4321),       // a staircase number itself; one below; digits that fall at once
  S(123456), S(999999), S(1000000), S(123321),
  S(1203), S(1215), S(130959), S(102345),   // a digit falls and later digits rise again: nothing after the fall counts
];

// Subtask 2.
const s2 = [
  lit('2147483647'),
  lit('123456789'),                         // every digit rises
  lit('111111111111111111'),                // the smallest staircase number with 18 digits
  lit('111111111111111110'),                // one less: no 18-digit one is left
  lit('999999999999999999'),                // every staircase number with up to 18 digits
  lit('1000000000000000000'),               // 10^18: 19 digits
  lit('123456789123456789'),
  lit('555555555555555555'),
  lit('555555555555555554'),
  lit('900000000000000000'),
  lit('987654321987654321'),
  lit('100000000000000000'),
  lit('102030405060708090'),
  lit('123456781234567899'),
  lit('111111111011111112'),
  lit('555555555455555556'),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
