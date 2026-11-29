import type { GenSpec } from './types.ts';

// Lines placed before the learner's code. A static object runs before main():
// it optionally generates the test input and swaps it in as fd 0, then sets a
// CPU limit so a runaway program dies with SIGXCPU. `#line 1` keeps compiler
// messages pointing at the learner's own line numbers.
//
// Digest mode is for answers too long for the compile service, which keeps
// only about 32 KB of output. The program's stdout is collected in memory and,
// when the program ends, replaced by one line holding a hash and the length of
// the whole output, followed by its first part for display. Two outputs are
// then equal exactly when these short texts are equal.

/** How much of a long output is still shown after the digest line. */
const DIGEST_HEAD = 1000;

// Same normalisation as normalizeOutput() in judge.ts: trailing whitespace on a
// line and blank lines at the end are dropped before hashing.
const DIGEST_CODE =
  `static int OUT=-1,REAL=-1;` +
  `static void finish(){std::cout.flush();fflush(stdout);if(OUT<0||REAL<0)return;` +
  `long long size=lseek(OUT,0,SEEK_END);lseek(OUT,0,SEEK_SET);std::string s((size_t)(size>0?size:0),'\\0');` +
  `size_t o=0;while(o<s.size()){ssize_t g=read(OUT,&s[o],s.size()-o);if(g<=0)break;o+=g;}` +
  `std::string norm;norm.reserve(s.size());size_t i=0;` +
  `while(i<=s.size()){size_t e=s.find('\\n',i);if(e==std::string::npos)e=s.size();size_t t=e;` +
  `while(t>i&&(s[t-1]==' '||s[t-1]=='\\t'||s[t-1]=='\\r'||s[t-1]=='\\v'||s[t-1]=='\\f'))t--;` +
  `norm.append(s,i,t-i);norm+='\\n';i=e+1;}` +
  `while(!norm.empty()&&norm.back()=='\\n')norm.pop_back();` +
  `unsigned long long h=1469598103934665603ULL;for(unsigned char c:norm){h^=c;h*=1099511628211ULL;}` +
  `std::string msg="#digest "+std::to_string(h)+" "+std::to_string(norm.size())+"\\n"+norm.substr(0,${DIGEST_HEAD});` +
  `if(norm.size()>${DIGEST_HEAD})msg+="\\n...";msg+="\\n";` +
  `size_t w=0;while(w<msg.size()){ssize_t g=write(REAL,msg.data()+w,msg.size()-w);if(g<=0)break;w+=g;}}\n`;

// Redirects stdout into memory. The size limit stops a program that prints
// without end from filling the machine's memory before the CPU limit fires.
const DIGEST_SETUP =
  `REAL=dup(1);OUT=memfd_create("out",0);if(OUT<0){FILE*f=tmpfile();OUT=f?fileno(f):-1;}` +
  `if(OUT>=0)dup2(OUT,1);rlimit fs{64u<<20,64u<<20};setrlimit(RLIMIT_FSIZE,&fs);`;

export function wrapSource(code: string, timeLimit: number, gen?: GenSpec, digest = false): string {
  const t = Math.max(1, Math.ceil(timeLimit));
  const limit = `rlimit r{${t},${t + 1}};setrlimit(RLIMIT_CPU,&r);`;
  if (!gen && !digest) {
    return (
      `#include <sys/resource.h>\n` +
      `namespace __apcs{struct Init{Init(){${limit}}}init;}\n` +
      `#line 1 "main.cpp"\n` +
      code
    );
  }
  let setup = '';
  if (gen) {
    const params = gen.params.map((p) => `${Math.trunc(p)}LL`).join(',');
    setup +=
      `static const long long P[]={${params}};std::string s;gen(P,s);` +
      `int fd=memfd_create("in",0);if(fd<0){FILE*f=tmpfile();fd=f?fileno(f):-1;}` +
      `if(fd>=0){size_t o=0;while(o<s.size()){ssize_t w=write(fd,s.data()+o,s.size()-o);if(w<=0)break;o+=w;}` +
      `lseek(fd,0,SEEK_SET);dup2(fd,0);}`;
  }
  if (digest) setup += DIGEST_SETUP;
  return (
    `#include <sys/resource.h>\n#include <sys/mman.h>\n#include <unistd.h>\n#include <cstdio>\n#include <string>\n` +
    (digest ? `#include <iostream>\n` : '') +
    `namespace __apcs{\n` +
    (gen ? `${gen.code}\n` : '') +
    (digest ? DIGEST_CODE : '') +
    `struct Init{Init(){${setup}${limit}}${digest ? '~Init(){finish();}' : ''}}init;}\n` +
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
  25: '輸出的資料量太大（常見原因：迴圈停不下來，一直在印東西）',
};

export function describeExit(code: number | null): string {
  if (code === null) return '';
  if (code > 128) return SIGNALS[code - 128] ?? `程式被系統中止（訊號 ${code - 128}）`;
  return `main 回傳了 ${code}，正常結束應該回傳 0`;
}
