import { rng } from '../../scripts/lib/rng.mjs';

const r = rng(20230113);
const LIMIT = 10n ** 17n;

/**
 * Evaluates an expression the way the statement says, with BigInt, and throws
 * if any value on the way passes 10^17 or the text is not well formed.
 * Exported so that the answers of the reference solution can be compared.
 */
export function evaluate(text) {
  let pos = 0;
  const check = (v) => {
    if (v > LIMIT) throw new Error('value above 10^17');
    return v;
  };
  function value() {
    if (text[pos] === 'f') {
      if (text[pos + 1] !== '(') throw new Error('f without (');
      pos += 2;
      const args = [product()];
      while (text[pos] === ',') {
        pos++;
        args.push(product());
      }
      if (text[pos] !== ')') throw new Error(`expected ) at ${pos}`);
      pos++;
      let hi = args[0], lo = args[0];
      for (const a of args) {
        if (a > hi) hi = a;
        if (a < lo) lo = a;
      }
      return hi - lo;
    }
    const start = pos;
    while (pos < text.length && text[pos] >= '0' && text[pos] <= '9') pos++;
    const digits = text.slice(start, pos);
    if (!/^(0|[1-9][0-9]{0,2})$/.test(digits) || Number(digits) > 200) throw new Error(`bad number "${digits}" at ${start}`);
    return BigInt(digits);
  }
  function sum() {
    let total = value();
    while (text[pos] === '+') {
      pos++;
      total = check(total + value());
    }
    return total;
  }
  function product() {
    let total = sum();
    while (text[pos] === '*') {
      pos++;
      total = check(total * sum());
    }
    return total;
  }
  const result = product();
  if (pos !== text.length) throw new Error(`unexpected "${text[pos]}" at ${pos}`);
  return result;
}

function lit(text, plain = false) {
  if (text.length < 1 || text.length > 500) throw new Error(`bad length ${text.length}`);
  if (plain && text.includes('f')) throw new Error('subtask 1 has no f');
  evaluate(text);
  return { input: `${text}\n` };
}

/**
 * A random expression about `size` numbers long.
 * fP: chance that a value is an f( ); timesP: chance that an operator is *.
 */
function build(size, fP, timesP, maxNumber, depth = 0) {
  let out = '';
  for (let i = 0; i < size; i++) {
    if (i > 0) out += r.next() < timesP ? '*' : '+';
    if (depth < 5 && r.next() < fP / 2 ** depth) {   // f( ) gets rarer further in, or the text grows without end
      const args = r.int(1, 4);
      const parts = [];
      for (let a = 0; a < args; a++) parts.push(build(r.int(1, 3), fP, timesP, maxNumber, depth + 1));
      out += `f(${parts.join(',')})`;
    } else out += String(r.int(0, maxNumber));
  }
  return out;
}
/** Keeps trying until the expression fits the limits of the statement. */
function random(size, fP, timesP, maxNumber, plain = false, big = false) {
  for (let attempt = 0; attempt < 20000; attempt++) {
    const text = build(size, fP, timesP, maxNumber);
    if (text.length > 500) continue;
    try {
      if (big && evaluate(text) < 2n ** 33n) continue;   // wanted: an answer that does not fit in 32 bits
      return lit(text, plain);
    } catch {
      // too large: try again
    }
  }
  throw new Error(`could not build an expression within the limits: ${size} ${fP} ${timesP} ${maxNumber}`);
}

// Subtask 1: numbers, + and * only.
const s1 = [
  lit('0', true),
  lit('200', true),
  lit('7+8', true),
  lit('7*8', true),
  lit('2+3*4', true),                   // 20, not 14
  lit('2*3+4', true),                   // 14, not 10
  lit('1+2*3+4*5+6', true),
  lit('10*10*10*10*10*10*10*10', true),
  lit('5+0*0+5', true),
  lit('200+200*200+200*200+200*200+200*200+200*200+200', true),   // 400^6: far above 2^31
  lit(Array(125).fill('200').join('+'), true),                     // one long sum
  lit(Array(250).fill('1').join('*'), true),                       // one long product
  lit(Array(17).fill('9+1').join('*'), true),                      // 10^17
  random(120, 0, 0.03, 200, true, true),
  random(160, 0, 0.03, 9, true, true),
  random(100, 0, 0.05, 50, true, true),
  random(30, 0, 0.3, 20, true, true),
  random(12, 0, 0.5, 200, true, true),
];

// Subtask 2.
const s2 = [
  lit('f(5)'),
  lit('f(3,9)'),
  lit('f(9,3)'),
  lit('f(4,4,4)'),
  lit('f(0,200)*f(200,0)'),
  lit('f(1+2*3,10)'),                   // the first argument is 9
  lit('2+f(1,5)*3'),                    // (2 + 4) * 3
  lit('f(f(f(1,9),2),f(3))'),
  lit('f(2*3,2+3,2)*f(1)+1'),
  lit(`${'f('.repeat(120)}7${')'.repeat(120)}`),                   // 120 levels deep: 0
  lit(`${'f(0,'.repeat(90)}200${')'.repeat(90)}`),                  // alternates between 200 and 0
  lit(Array(7).fill('f(200,0)').join('*')),                         // 200^7
  lit(`f(${Array.from({ length: 120 }, (_, i) => (i * 37) % 201).join(',')})`),   // one f with 120 arguments
  random(30, 0.3, 0.1, 200, false, true),
  random(30, 0.3, 0.1, 200, false, true),
  random(18, 0.5, 0.2, 30),
  random(50, 0.15, 0.05, 200, false, true),
  random(12, 0.6, 0.3, 200, false, true),
  random(22, 0.4, 0.15, 9, false, true),
  random(8, 0.7, 0.4, 200, false, true),
];

export default { subtasks: [{ points: 30, tests: s1 }, { points: 70, tests: s2 }] };
