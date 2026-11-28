import type { GenSpec } from './types.ts';

// Lines placed before the learner's code. A static object runs before main():
// it optionally generates the test input and swaps it in as fd 0, then sets a
// CPU limit so a runaway program dies with SIGXCPU. `#line 1` keeps compiler
// messages pointing at the learner's own line numbers.
export function wrapSource(code: string, timeLimit: number, gen?: GenSpec): string {
  const t = Math.max(1, Math.ceil(timeLimit));
  const limit = `rlimit r{${t},${t + 1}};setrlimit(RLIMIT_CPU,&r);`;
  if (!gen) {
    return (
      `#include <sys/resource.h>\n` +
      `namespace __apcs{struct Init{Init(){${limit}}}init;}\n` +
      `#line 1 "main.cpp"\n` +
      code
    );
  }
  const params = gen.params.map((p) => `${Math.trunc(p)}LL`).join(',');
  return (
    `#include <sys/resource.h>\n#include <sys/mman.h>\n#include <unistd.h>\n#include <cstdio>\n#include <string>\n` +
    `namespace __apcs{\n${gen.code}\n` +
    `struct Init{Init(){static const long long P[]={${params}};std::string s;gen(P,s);` +
    `int fd=memfd_create("in",0);if(fd<0){FILE*f=tmpfile();fd=f?fileno(f):-1;}` +
    `if(fd>=0){size_t o=0;while(o<s.size()){ssize_t w=write(fd,s.data()+o,s.size()-o);if(w<=0)break;o+=w;}` +
    `lseek(fd,0,SEEK_SET);dup2(fd,0);}` +
    `${limit}}}init;}\n` +
    `#line 1 "main.cpp"\n` +
    code
  );
}

/** Map a process exit status to a verdict. 128+N means killed by signal N. */
export function verdictFromExit(code: number | null, timedOut = false): 'OK' | 'RE' | 'TLE' {
  if (timedOut) return 'TLE';
  if (code === 0) return 'OK';
  if (code === 128 + 24 || code === 128 + 9 || code === 128 + 14) return 'TLE';
  return 'RE';
}

const SIGNALS: Record<number, string> = {
  6: '程式呼叫了 abort（常見原因：assert 失敗，或 vector 的 at() 超出範圍）',
  8: '除以零',
  11: '記憶體存取錯誤（常見原因：陣列索引超出範圍、遞迴太深）',
};

export function describeExit(code: number | null): string {
  if (code === null) return '';
  if (code > 128) return SIGNALS[code - 128] ?? `程式被系統中止（訊號 ${code - 128}）`;
  return `main 回傳了 ${code}，正常結束應該回傳 0`;
}
