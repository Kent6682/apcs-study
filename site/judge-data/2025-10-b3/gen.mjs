import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20251023);

const digits = (n) => Array.from({ length: n }, () => r.int(0, 9)).join('');

/** The digit that makes the first 12 digits a valid barcode. */
function checkDigit(first12) {
  let odd = 0, even = 0;
  for (let p = 0; p < 12; p++) (p % 2 === 0 ? (odd += Number(first12[p])) : (even += Number(first12[p])));
  return (10 - ((odd + 3 * even) % 10)) % 10;
}
const isValid = (code) => checkDigit(code.slice(0, 12)) === Number(code[12]);

const good = (origin) => {
  const first12 = origin + digits(9);
  return first12 + checkDigit(first12);
};
const bad = (origin) => {
  const first12 = origin + digits(9);
  return first12 + ((checkDigit(first12) + r.int(1, 9)) % 10);
};

/** The statement promises one clear winner among the origins. */
function lit(codes) {
  const count = new Map();
  for (const c of codes) {
    if (!/^\d{13}$/.test(c)) throw new Error(`bad code ${c}`);
    if (isValid(c)) count.set(c.slice(0, 3), (count.get(c.slice(0, 3)) ?? 0) + 1);
  }
  const top = [...count.values()].sort((a, b) => b - a);
  if (top.length === 0 || (top.length > 1 && top[0] === top[1])) throw new Error('no single winner');
  return { input: `${codes.length}\n${codes.join('\n')}\n` };
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = r.int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** spec: [origin, valid count, invalid count] for each origin. */
const build = (spec) => lit(shuffle(spec.flatMap(([o, g, b]) => [...Array.from({ length: g }, () => good(o)), ...Array.from({ length: b }, () => bad(o))])));

const origin = () => String(r.int(0, 999)).padStart(3, '0');
/** n origins with distinct valid counts, so the winner is unique. */
function random(n, maxValid, invalid) {
  const counts = shuffle(Array.from({ length: n }, (_, i) => maxValid - i).filter((c) => c >= 0));
  const used = new Set();
  const spec = counts.map((c) => {
    let o;
    do o = origin(); while (used.has(o));
    used.add(o);
    return [o, c, r.int(0, invalid)];
  });
  const total = spec.reduce((s, x) => s + x[1] + x[2], 0);
  if (total > 100) throw new Error(`too many codes: ${total}`);
  return build(spec);
}

// Subtask 1: every barcode is valid.
const s1 = [
  build([['471', 1, 0]]),
  build([['000', 2, 0], ['999', 1, 0]]),          // origin 000
  build([['007', 3, 0], ['070', 2, 0], ['700', 1, 0]]),   // leading zeros must be printed
  build([['123', 5, 0], ['124', 4, 0], ['132', 3, 0]]),   // origins that look alike
  build([['471', 60, 0], ['690', 40, 0]]),
  lit(['0000000000000', '0000000000000', '1111111111116']),   // all zeros is valid; the 1s sum to 24, check 6
  random(5, 20, 0),
  random(10, 14, 0),
  random(13, 13, 0),
  random(2, 50, 0),
  random(8, 16, 0),
];

// Subtask 2: invalid barcodes are mixed in.
const s2 = [
  build([['471', 1, 5], ['690', 2, 0]]),          // 471 appears most often but is mostly invalid
  build([['300', 0, 30], ['301', 1, 0]]),
  build([['888', 3, 3], ['889', 2, 20]]),
  build([['050', 4, 40], ['500', 5, 0], ['005', 3, 40]]),
  random(5, 12, 8),
  random(8, 9, 6),
  random(6, 10, 9),
  random(3, 30, 3),
  random(10, 9, 5),
  random(4, 14, 9),
  random(7, 7, 10),
  random(2, 49, 1),
];

export default { subtasks: [{ points: 60, tests: s1 }, { points: 40, tests: s2 }] };
