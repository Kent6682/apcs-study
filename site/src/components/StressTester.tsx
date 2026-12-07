// 對拍練習器: a generator, a brute force and a solution. Each round sends one
// program to the compile service with a new seed; the first round whose two
// answers differ stops the run and shows that input.
import { useRef, useState } from 'react';
import CodeEditor from './CodeEditor.tsx';
import { ServiceError } from './RunOutput.tsx';
import { explainCompileError } from '../lib/compileHints.ts';
import { normalizeOutput, sameOutput } from '../lib/judge.ts';
import { loadCode, saveCode } from '../lib/progress.ts';
import { BackendError, describeExit, runCpp } from '../lib/runner/index.ts';
import { PART_FILE, buildStressSource, parseStressOutput } from '../lib/stress.ts';
import type { StressPart } from '../lib/stress.ts';

interface Props {
  defaults: Record<StressPart, string>;
}

const PARTS: { id: StressPart; label: string; note: string }[] = [
  {
    id: 'gen',
    label: '產生測資',
    note: '從 cin 讀進一個整數 seed，用它產生一組隨機的輸入，印出來。每一輪的 seed 都不同。',
  },
  {
    id: 'brute',
    label: '暴力解',
    note: '最直接、慢但一定對的寫法。讀輸入、印答案，和平常寫題目一樣。',
  },
  { id: 'sol', label: '你的解', note: '要檢查的解。讀同一組輸入、印答案。' },
];
const PART_NAME: Record<StressPart, string> = {
  gen: '產生測資的程式',
  brute: '暴力解',
  sol: '你的解',
};
const ROUND_CHOICES = [10, 20, 50];
const TIME_LIMIT = 3;

type Round = 'ok' | 'bad' | 'none';
type Result =
  | { kind: 'pass'; rounds: number }
  | { kind: 'stopped'; rounds: number }
  | {
      kind: 'diff';
      round: number;
      seed: number;
      input: string;
      brute: string;
      sol: string;
    }
  | {
      kind: 'fail';
      round: number;
      seed: number;
      part: StressPart;
      why: string;
      input?: string;
      brute?: string;
    }
  | { kind: 'ce'; output: string }
  | { kind: 'problem'; part: StressPart; message: string }
  | { kind: 'service'; message: string };

const storeKey = (p: StressPart) => `stress-${p}`;
const clip = (s: string, n = 4000) => (s.length > n ? `${s.slice(0, n)}\n…（後面省略）` : s);

function firstDiff(a: string, b: string): { line: number; brute: string; sol: string } | null {
  const x = normalizeOutput(a).split('\n');
  const y = normalizeOutput(b).split('\n');
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if (x[i] !== y[i])
      return {
        line: i + 1,
        brute: x[i] ?? '（沒有這一行）',
        sol: y[i] ?? '（沒有這一行）',
      };
  }
  return null;
}

export default function StressTester({ defaults }: Props) {
  const code = useRef<Record<StressPart, string>>({
    gen: loadCode(storeKey('gen')) ?? defaults.gen,
    brute: loadCode(storeKey('brute')) ?? defaults.brute,
    sol: loadCode(storeKey('sol')) ?? defaults.sol,
  });
  const [tab, setTab] = useState<StressPart>('gen');
  const [version, setVersion] = useState(0);
  const [rounds, setRounds] = useState(20);
  const [log, setLog] = useState<Round[]>([]);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const stop = useRef(false);

  function edit(part: StressPart, text: string) {
    code.current[part] = text;
    saveCode(storeKey(part), text);
  }

  function reset() {
    if (!window.confirm('要把三個程式都換回範例嗎？你改過的內容會不見。')) return;
    code.current = { ...defaults };
    (Object.keys(defaults) as StressPart[]).forEach((p) => saveCode(storeKey(p), defaults[p]));
    setVersion((v) => v + 1);
    setResult(null);
    setLog([]);
  }

  async function start() {
    const built = buildStressSource(code.current);
    setResult(null);
    if ('message' in built) {
      setResult({ kind: 'problem', part: built.part, message: built.message });
      return;
    }
    stop.current = false;
    setRunning(true);
    const marks: Round[] = Array(rounds).fill('none');
    setLog([...marks]);
    const base = Math.floor(Math.random() * 900000) + 100000;
    try {
      for (let i = 0; i < rounds; i++) {
        if (stop.current) {
          setResult({ kind: 'stopped', rounds: i });
          return;
        }
        const seed = base + i;
        const r = await runCpp({
          code: built.source,
          stdin: `${seed}\n`,
          timeLimit: TIME_LIMIT,
        });
        if (r.verdict === 'CE') {
          setResult({ kind: 'ce', output: r.compileOutput });
          setLog([]);
          return;
        }
        const o = parseStressOutput(r.stdout);
        const fail = (part: StressPart, why: string) => {
          marks[i] = 'bad';
          setLog([...marks]);
          setResult({
            kind: 'fail',
            round: i + 1,
            seed,
            part,
            why,
            input: o.input,
            brute: o.brute,
          });
        };
        const why = r.verdict === 'TLE' ? `執行超過 ${TIME_LIMIT} 秒被中止` : r.verdict === 'RE' ? describeExit(r.exitCode) : '沒有正常結束';
        if (o.input === undefined) return fail('gen', why);
        if (o.input.trim() === '') return fail('gen', '沒有印出任何東西');
        if (o.brute === undefined) return fail('brute', why);
        if (o.sol === undefined || !o.done) return fail('sol', why);
        if (!sameOutput(o.brute, o.sol)) {
          marks[i] = 'bad';
          setLog([...marks]);
          setResult({
            kind: 'diff',
            round: i + 1,
            seed,
            input: o.input,
            brute: o.brute,
            sol: o.sol,
          });
          return;
        }
        marks[i] = 'ok';
        setLog([...marks]);
      }
      setResult({ kind: 'pass', rounds });
    } catch (e) {
      setResult({
        kind: 'service',
        message: e instanceof BackendError ? e.message : String(e),
      });
    } finally {
      setRunning(false);
    }
  }

  const part = PARTS.find((p) => p.id === tab)!;
  const done = log.filter((x) => x !== 'none').length;

  return (
    <section className="ws stress" aria-label="對拍練習器">
      <div className="stress-tabs" role="tablist" aria-label="三個程式">
        {PARTS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            id={`st-${p.id}`}
            aria-selected={tab === p.id}
            aria-controls="st-panel"
            className={tab === p.id ? 'is-on' : ''}
            onClick={() => setTab(p.id)}
          >
            {p.label}
            <small>{PART_FILE[p.id]}</small>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="st-panel" aria-labelledby={`st-${tab}`}>
        <p className="ws-note">{part.note}</p>
        <CodeEditor key={`${tab}-${version}`} initial={code.current[tab]} onChange={(t) => edit(tab, t)} label={`${part.label}的程式碼`} minHeight={220} maxHeight={480} />
      </div>
      <p className="ws-note">三個程式都會自動存在這個瀏覽器裡。輸入輸出請用 cin、cout。</p>

      <div className="ws-actions">
        <label className="plan-pick">
          <span>輪數</span>
          <select value={rounds} onChange={(e) => setRounds(Number(e.target.value))} disabled={running}>
            {ROUND_CHOICES.map((n) => (
              <option key={n} value={n}>
                {n} 輪
              </option>
            ))}
          </select>
        </label>
        {running ? (
          <button type="button" className="btn" onClick={() => (stop.current = true)}>
            停止
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={start}>
            開始對拍
          </button>
        )}
        <button type="button" className="btn btn-quiet" onClick={reset} disabled={running}>
          換回範例
        </button>
      </div>

      <div className="ws-result" aria-live="polite">
        {log.length > 0 && (
          <div className="res">
            <p className="res-row">{running ? `對拍中：第 ${Math.min(done + 1, log.length)} / ${log.length} 輪` : `跑了 ${done} 輪`}</p>
            <ol className="res-tests" aria-label="每一輪的結果">
              {log.map((x, i) => (
                <li key={i} className={`chip ${x === 'ok' ? 'chip-ok' : x === 'bad' ? 'chip-bad' : 'chip-none'}`} title={`第 ${i + 1} 輪`}>
                  {x === 'ok' ? '同' : x === 'bad' ? '異' : '—'}
                </li>
              ))}
            </ol>
          </div>
        )}
        {result && <ResultView result={result} />}
      </div>
    </section>
  );
}

function ResultView({ result }: { result: Result }) {
  switch (result.kind) {
    case 'pass':
      return (
        <div className="out">
          <p className="out-title">{result.rounds} 輪的答案都一樣。</p>
          <p>這不代表一定對。可以把產生器的範圍調大一點，或專門產生邊界的情況（n = 1、數字全部一樣、全部是負數、最大值），再跑一次。</p>
        </div>
      );
    case 'stopped':
      return <p className="ws-note">已停止。前 {result.rounds} 輪的答案都一樣。</p>;
    case 'diff': {
      const d = firstDiff(result.brute, result.sol);
      return (
        <div className="out out-bad">
          <p className="out-title">
            第 {result.round} 輪找到答案不一樣的輸入（seed {result.seed}）
          </p>
          {d && (
            <p>
              第 {d.line} 行不同：暴力解是 <code>{d.brute}</code>，你的解是 <code>{d.sol}</code>。
            </p>
          )}
          <p className="out-label">輸入</p>
          <pre className="out-pre">{clip(result.input)}</pre>
          <div className="res-diff">
            <div>
              <p className="out-label">暴力解的輸出</p>
              <pre className="out-pre">{clip(result.brute) || '（沒有輸出）'}</pre>
            </div>
            <div>
              <p className="out-label">你的解的輸出</p>
              <pre className="out-pre">{clip(result.sol) || '（沒有輸出）'}</pre>
            </div>
          </div>
          <p>拿這組輸入，在紙上或用 cout 印出中間的值，一步一步追你的解，看哪一步和暴力解想的不一樣。如果暴力解自己也可能錯，先用手算確認它的答案。</p>
        </div>
      );
    }
    case 'fail':
      return (
        <div className="out out-bad">
          <p className="out-title">
            第 {result.round} 輪，{PART_NAME[result.part]}出了問題：{result.why}
          </p>
          {result.input !== undefined && result.input.trim() !== '' && (
            <>
              <p className="out-label">這一輪的輸入</p>
              <pre className="out-pre">{clip(result.input)}</pre>
            </>
          )}
          {result.part === 'sol' && result.brute !== undefined && (
            <>
              <p className="out-label">暴力解的輸出</p>
              <pre className="out-pre">{clip(result.brute) || '（沒有輸出）'}</pre>
            </>
          )}
          {result.part === 'gen' && <p>產生器要先用 cin 讀進 seed，再印出一組輸入。</p>}
          {result.part === 'brute' && <p>暴力解在小的輸入上應該很快。如果它超時，把產生器的 n 調小。</p>}
        </div>
      );
    case 'ce': {
      const lines = result.output.split('\n').filter((l) => /^(gen|brute|sol)\.cpp:\d+:\d+: (fatal error|error):/.test(l));
      const tips = explainCompileError(result.output);
      return (
        <div className="out out-bad">
          <p className="out-title">編譯失敗</p>
          <p>gen.cpp 是產生測資的程式，brute.cpp 是暴力解，sol.cpp 是你的解。冒號後面的第一個數字是行號。</p>
          {tips.length > 0 && (
            <ul className="out-tips">
              {tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <pre className="out-pre">{lines.length > 0 ? lines.slice(0, 8).join('\n') : clip(result.output)}</pre>
        </div>
      );
    }
    case 'problem':
      return (
        <div className="out out-bad">
          <p className="out-title">
            {PART_NAME[result.part]}（{PART_FILE[result.part]}）：
            {result.message}
          </p>
        </div>
      );
    case 'service':
      return <ServiceError message={result.message} />;
  }
}
