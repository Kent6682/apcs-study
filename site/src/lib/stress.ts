// 對拍: one round runs a generator, a brute force and a solution inside a single
// program on the compile service. Each learner program goes in its own
// namespace with main renamed, and cin/cout are pointed at string buffers in
// turn: the seed goes into the generator, its output into the other two. Every
// round is a new process, so globals start fresh as they would on a judge.
//
// Type-only syntax, so Node can run this file directly for checks.

export type StressPart = 'gen' | 'brute' | 'sol';

export const PART_FILE: Record<StressPart, string> = {
  gen: 'gen.cpp',
  brute: 'brute.cpp',
  sol: 'sol.cpp',
};

const MARK = '@@apcs-stress:';

/** Calls the harness cannot catch: they bypass cin/cout or end the whole program. */
const C_IO = /\b(scanf|printf|puts|getchar|putchar|gets|fgets|fputs|fprintf|fscanf|getchar_unlocked|putchar_unlocked)\s*\(/;
const EXIT = /\b(exit|_exit|quick_exit|abort)\s*\(/;
const MAIN = /\b(int|signed|int32_t|auto)(\s+)main(\s*\()/;

export interface PrepareProblem {
  part: StressPart;
  message: string;
}

/** Skips a string, char literal or comment starting at i; returns the index after it, or i if none starts there. */
function skipLiteral(s: string, i: number): number {
  const c = s[i];
  if (c === '/' && s[i + 1] === '/') {
    const e = s.indexOf('\n', i);
    return e < 0 ? s.length : e;
  }
  if (c === '/' && s[i + 1] === '*') {
    const e = s.indexOf('*/', i + 2);
    return e < 0 ? s.length : e + 2;
  }
  if (c === 'R' && s[i + 1] === '"') {
    const open = s.indexOf('(', i + 2);
    if (open < 0) return i;
    const delim = s.slice(i + 2, open);
    const e = s.indexOf(`)${delim}"`, open);
    return e < 0 ? s.length : e + delim.length + 2;
  }
  if (c === '"' || c === "'") {
    let j = i + 1;
    while (j < s.length && s[j] !== c && s[j] !== '\n') j += s[j] === '\\' ? 2 : 1;
    return j + 1;
  }
  return i;
}

/** The index of the bracket closing the one at `open`, skipping literals and comments; -1 if unbalanced. */
function matching(s: string, open: number): number {
  const o = s[open];
  const c = o === '(' ? ')' : '}';
  let depth = 0;
  for (let i = open; i < s.length;) {
    const k = skipLiteral(s, i);
    if (k !== i) {
      i = k;
      continue;
    }
    if (s[i] === o) depth++;
    else if (s[i] === c && --depth === 0) return i;
    i++;
  }
  return -1;
}

/**
 * One learner program made ready to sit inside a namespace: #include lines
 * blanked (line numbers stay), main renamed to main_ with a `return 0;` before
 * its closing brace (falling off the end of a function other than main is not
 * allowed), and the names it #defines, to #undef after it.
 */
export function prepare(part: StressPart, code: string): { body: string; macros: string[] } | PrepareProblem {
  const blanked = code.replace(/^[ \t]*#[ \t]*include\b.*$/gm, '');
  if (C_IO.test(blanked))
    return {
      part,
      message: '用了 scanf、printf 這類 C 的輸入輸出。對拍只接得住 cin 和 cout，請改用它們。',
    };
  if (EXIT.test(blanked))
    return {
      part,
      message: '呼叫了 exit 或 abort，會讓整個對拍程式一起結束。請改成從 main 用 return 結束。',
    };
  const m = MAIN.exec(blanked);
  if (!m) return { part, message: '找不到 main 函式。' };
  const paren = m.index + m[0].length - 1;
  const close = matching(blanked, paren);
  const brace = close < 0 ? -1 : blanked.indexOf('{', close);
  const end = brace < 0 ? -1 : matching(blanked, brace);
  if (end < 0) return { part, message: 'main 的括號沒有配對好，請先確認程式可以編譯。' };
  const body = blanked.slice(0, m.index) + `${m[1]}${m[2]}main_${m[3]}` + blanked.slice(paren + 1, end) + 'return 0;' + blanked.slice(end);
  const macros = [...blanked.matchAll(/^[ \t]*#[ \t]*define[ \t]+([A-Za-z_]\w*)/gm)].map((x) => x[1]);
  return { body, macros };
}

/** The program for one round; its stdin is the seed. */
export function buildStressSource(code: Record<StressPart, string>): { source: string } | PrepareProblem {
  const parts: StressPart[] = ['gen', 'brute', 'sol'];
  let source = '#include <bits/stdc++.h>\n';
  for (const part of parts) {
    const p = prepare(part, code[part]);
    if ('message' in p) return p;
    source += `namespace __stress_${part} {\n#line 1 "${PART_FILE[part]}"\n${p.body}\n}\n`;
    for (const name of new Set(p.macros)) source += `#undef ${name}\n`;
  }
  source +=
    `#line 1 "stress"\n` +
    `static std::string __stress_run(long (*f)(), const std::string& in) {` +
    `std::istringstream i(in); std::ostringstream o; std::cin.clear(); std::cin.rdbuf(i.rdbuf()); std::cout.rdbuf(o.rdbuf());` +
    `f(); std::cout.flush(); return o.str(); }\n` +
    `int main() {` +
    `std::ios::sync_with_stdio(false);` +
    `std::string seed; std::getline(std::cin, seed);` +
    `std::streambuf* out = std::cout.rdbuf(); std::streambuf* in = std::cin.rdbuf();` +
    `auto put = [&](const char* tag, const std::string& s) { std::cout.rdbuf(out); std::cout << "\\n${MARK}" << tag << "\\n" << s << std::flush; };` +
    `std::string input = __stress_run([]() -> long { return (long)__stress_gen::main_(); }, seed + "\\n"); put("input", input);` +
    `std::string b = __stress_run([]() -> long { return (long)__stress_brute::main_(); }, input); put("brute", b);` +
    `std::string s = __stress_run([]() -> long { return (long)__stress_sol::main_(); }, input); put("sol", s);` +
    `put("end", ""); std::cin.rdbuf(in); return 0; }\n`;
  return { source };
}

export interface StressOutput {
  input?: string;
  brute?: string;
  sol?: string;
  /** The program reached the end of the round. */
  done: boolean;
}

/** Splits the round's stdout at the markers. A part that is missing did not finish. */
export function parseStressOutput(stdout: string): StressOutput {
  const out: StressOutput = { done: false };
  // Every marker is written as "\n" + MARK + tag + "\n", so a part that does not end in a newline stays
  // intact. The service may drop the newline at the very end of the output.
  const re = new RegExp(`\\n${MARK}(input|brute|sol|end)(?:\\n|$)`, 'g');
  const marks = [...stdout.matchAll(re)];
  marks.forEach((m, i) => {
    const start = (m.index ?? 0) + m[0].length;
    const stop = i + 1 < marks.length ? (marks[i + 1].index ?? stdout.length) : stdout.length;
    const text = stdout.slice(start, stop);
    if (m[1] === 'end') out.done = true;
    else out[m[1] as 'input' | 'brute' | 'sol'] = text;
  });
  return out;
}
