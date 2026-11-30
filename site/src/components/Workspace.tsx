import { useEffect, useRef, useState } from 'react';
import CodeEditor from './CodeEditor.tsx';
import RunOutput, { CompileError, ServiceError } from './RunOutput.tsx';
import { runCpp } from '../lib/runner/index.ts';
import type { RunResult } from '../lib/runner/index.ts';
import { judge, sameOutput } from '../lib/judge.ts';
import type { JudgeSummary, TestFile, TestOutcome, TestVerdict } from '../lib/judge.ts';
import { clearCode, loadCode, recordSubmission, saveCode, useProgress } from '../lib/progress.ts';

const DEFAULT_STARTER = `#include <iostream>
using namespace std;

int main() {

    return 0;
}
`;

interface Sample {
  input: string;
  output: string;
}

interface Props {
  id: string;
  samples: Sample[];
  subtasks: { points: number; desc: string }[];
  timeLimit: number;
  starter?: string;
  testsUrl: string;
  /** Where the draft is saved; the mock exam keeps its drafts apart from practice. Defaults to `id`. */
  codeKey?: string;
  /** Called with the score of every submission (the mock exam keeps its own best). */
  onJudged?: (score: number) => void;
  /** Hide the practice record (best score, attempts), e.g. during a mock exam. */
  hideRecord?: boolean;
}

interface SampleOutcome {
  run: RunResult;
  pass: boolean;
}

type Panel =
  | { kind: 'idle' }
  | { kind: 'busy'; what: string }
  | { kind: 'samples'; outcomes: SampleOutcome[] }
  | { kind: 'custom'; result: RunResult }
  | { kind: 'judged'; summary: JudgeSummary; file: TestFile }
  | { kind: 'error'; message: string };

const VERDICT_TEXT: Record<TestVerdict, string> = {
  AC: '答對',
  WA: '答案錯誤',
  TLE: '超過時間',
  RE: '執行錯誤',
  CE: '編譯失敗',
};

const clip = (s: string, n = 600) => (s.length > n ? `${s.slice(0, n)}\n…（以下省略）` : s);

export default function Workspace({ id, samples, subtasks, timeLimit, starter, testsUrl, codeKey = id, onJudged, hideRecord }: Props) {
  const template = starter ?? DEFAULT_STARTER;
  const code = useRef(template);
  const [version, setVersion] = useState(0);
  const [panel, setPanel] = useState<Panel>({ kind: 'idle' });
  const [showCustom, setShowCustom] = useState(false);
  const [customInput, setCustomInput] = useState(samples[0]?.input ?? '');
  const saveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const record = useProgress().problems[id];
  const busy = panel.kind === 'busy';

  // Bring back the learner's last draft for this problem.
  useEffect(() => {
    const saved = loadCode(codeKey);
    if (saved !== null && saved !== template) {
      code.current = saved;
      setVersion((v) => v + 1);
    }
    return () => clearTimeout(saveTimer.current);
  }, [codeKey, template]);

  function onChange(next: string) {
    code.current = next;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => saveCode(codeKey, next), 400);
  }

  function resetCode() {
    if (code.current !== template && !window.confirm('要把程式還原成一開始的樣子嗎？你目前寫的內容會消失。')) return;
    clearCode(codeKey);
    code.current = template;
    setVersion((v) => v + 1);
    setPanel({ kind: 'idle' });
  }

  async function guarded(what: string, work: () => Promise<Panel>) {
    setPanel({ kind: 'busy', what });
    try {
      setPanel(await work());
    } catch (e) {
      setPanel({ kind: 'error', message: (e as Error).message });
    }
  }

  const runSamples = () =>
    guarded('正在執行範例…', async () => {
      const outcomes: SampleOutcome[] = [];
      for (const s of samples) {
        const run = await runCpp({ code: code.current, stdin: s.input, timeLimit });
        outcomes.push({ run, pass: run.verdict === 'OK' && sameOutput(run.stdout, s.output) });
        if (run.verdict === 'CE') break;
      }
      return { kind: 'samples', outcomes };
    });

  const runCustom = () =>
    guarded('正在執行…', async () => ({
      kind: 'custom',
      result: await runCpp({ code: code.current, stdin: customInput, timeLimit }),
    }));

  const submit = () =>
    guarded('正在讀取測資…', async () => {
      const res = await fetch(testsUrl);
      if (!res.ok) throw new Error(`讀不到這一題的測資（${res.status}）`);
      const file = (await res.json()) as TestFile;
      const summary = await judge(code.current, file, {
        timeLimit,
        onProgress: (done: TestOutcome[], total: number) => setPanel({ kind: 'busy', what: `評分中：第 ${done.length} / ${total} 筆` }),
      });
      recordSubmission(id, summary.score);
      onJudged?.(summary.score);
      return { kind: 'judged', summary, file };
    });

  return (
    <section className="ws" aria-label="作答區">
      <div className="ws-head">
        <h2>作答區</h2>
        {record && !hideRecord && (
          <p className="ws-best">
            最佳 {record.best} 分 · 送出 {record.attempts} 次
          </p>
        )}
      </div>
      <CodeEditor key={version} initial={code.current} onChange={onChange} label="你的 C++ 程式" minHeight={280} />
      <p className="ws-note">程式會自動存在這個瀏覽器裡。編譯環境和考場相同：g++ 11.4、C++17。</p>

      <div className="ws-actions">
        <button type="button" className="btn" onClick={runSamples} disabled={busy}>
          執行範例
        </button>
        <button type="button" className="btn btn-primary" onClick={submit} disabled={busy}>
          送出評分
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => setShowCustom((v) => !v)} aria-expanded={showCustom}>
          自訂輸入
        </button>
        <button type="button" className="btn btn-quiet" onClick={resetCode} disabled={busy}>
          還原程式
        </button>
      </div>

      {showCustom && (
        <div className="ws-custom">
          <label className="pg-stdin">
            <span>輸入內容</span>
            <textarea value={customInput} onChange={(e) => setCustomInput(e.target.value)} rows={4} spellCheck={false} />
          </label>
          <button type="button" className="btn" onClick={runCustom} disabled={busy}>
            用這份輸入執行
          </button>
        </div>
      )}

      <div className="ws-result" aria-live="polite">
        {panel.kind === 'busy' && <p className="ws-busy">{panel.what}</p>}
        {panel.kind === 'error' && <ServiceError message={panel.message} />}
        {panel.kind === 'custom' && <RunOutput result={panel.result} />}
        {panel.kind === 'samples' && <SampleResults outcomes={panel.outcomes} samples={samples} />}
        {panel.kind === 'judged' && <JudgeResults summary={panel.summary} file={panel.file} subtasks={subtasks} />}
      </div>
    </section>
  );
}

function SampleResults({ outcomes, samples }: { outcomes: SampleOutcome[]; samples: Sample[] }) {
  const first = outcomes[0];
  if (first && first.run.verdict === 'CE') return <CompileError output={first.run.compileOutput} />;
  const allPass = outcomes.length === samples.length && outcomes.every((o) => o.pass);
  return (
    <div className="res">
      <p className="res-title">{allPass ? '範例全部正確。範例只是基本檢查，接著按「送出評分」。' : '範例的結果和預期不同'}</p>
      {outcomes.map((o, i) => (
        <div key={i} className="res-sample">
          <p className="res-row">
            <span className={`chip ${o.pass ? 'chip-ok' : 'chip-bad'}`}>{o.pass ? '正確' : o.run.verdict === 'OK' ? '答案錯誤' : VERDICT_TEXT[o.run.verdict as TestVerdict]}</span>
            範例 {i + 1}
          </p>
          {!o.pass && (
            <div className="res-diff">
              <div>
                <p className="out-label">你的輸出</p>
                <pre className="out-pre">{o.run.stdout === '' ? '（沒有輸出）' : clip(o.run.stdout)}</pre>
              </div>
              <div>
                <p className="out-label">正確的輸出</p>
                <pre className="out-pre">{samples[i].output}</pre>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function JudgeResults({ summary, file, subtasks }: { summary: JudgeSummary; file: TestFile; subtasks: Props['subtasks'] }) {
  if (summary.compileError !== undefined) return <CompileError output={summary.compileError} />;
  const full = summary.score >= 100;
  const firstFail = summary.outcomes.find((o) => o.verdict !== 'AC');
  const failedTest = firstFail ? file.subtasks[firstFail.subtask].tests[firstFail.index] : undefined;
  return (
    <div className="res">
      <div className="res-score">
        <p>
          <strong>{summary.score}</strong> / 100 分
        </p>
        {full && (
          <span className="stamp" aria-label="全部通過">
            通過
          </span>
        )}
      </div>
      {file.subtasks.map((sub, s) => (
        <div key={s} className="res-sub">
          <p className="res-row">
            <span>
              子題 {s + 1}：{subtasks[s]?.desc}
            </span>
            <span className="res-pts">
              {summary.subtaskScores[s]} / {sub.points}
            </span>
          </p>
          <ol className="res-tests">
            {sub.tests.map((_, i) => {
              const o = summary.outcomes.find((x) => x.subtask === s && x.index === i);
              const v = o?.verdict;
              return (
                <li key={i} className={`chip ${v === 'AC' ? 'chip-ok' : v ? 'chip-bad' : 'chip-none'}`} title={v ? VERDICT_TEXT[v] : '未執行'}>
                  {v ?? '—'}
                </li>
              );
            })}
          </ol>
        </div>
      ))}
      <p className="res-legend">AC 答對 · WA 答案錯誤 · TLE 超過時間 · RE 執行錯誤</p>
      {firstFail && failedTest && (
        <div className="res-fail">
          <p className="res-title">
            第一筆沒過的測資：子題 {firstFail.subtask + 1} 的第 {firstFail.index + 1} 筆（{VERDICT_TEXT[firstFail.verdict]}）
          </p>
          <p className="out-label">輸入</p>
          <pre className="out-pre">{failedTest.input !== undefined ? clip(failedTest.input) : `（大型測資）${failedTest.label ?? ''}`}</pre>
          {firstFail.verdict === 'WA' && (
            <div className="res-diff">
              <div>
                <p className="out-label">你的輸出</p>
                <pre className="out-pre">{firstFail.run.stdout === '' ? '（沒有輸出）' : clip(firstFail.run.stdout)}</pre>
              </div>
              <div>
                <p className="out-label">正確的輸出</p>
                <pre className="out-pre">{clip(failedTest.output)}</pre>
              </div>
            </div>
          )}
          {firstFail.verdict === 'WA' && failedTest.digest && (
            <p>這筆測資的輸出很長，所以只比對摘要。第一行 #digest 後面的兩個數字是整份輸出的檢查碼和總字元數，下面只顯示輸出開頭的一小段。</p>
          )}
          {firstFail.verdict === 'TLE' && <p>程式是對是錯還不知道，但它跑太久了。這通常代表做法的效率不夠，需要換一種更快的方法。</p>}
          {firstFail.verdict === 'RE' && firstFail.run.stderr.trim() !== '' && <pre className="out-pre">{clip(firstFail.run.stderr)}</pre>}
        </div>
      )}
    </div>
  );
}
