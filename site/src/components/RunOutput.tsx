import type { RunResult } from '../lib/runner/index.ts';
import { describeExit } from '../lib/runner/index.ts';
import { explainCompileError, mainErrors } from '../lib/compileHints.ts';

export function CompileError({ output }: { output: string }) {
  const tips = explainCompileError(output);
  const short = mainErrors(output);
  return (
    <div className="out out-bad">
      <p className="out-title">編譯失敗：程式有語法錯誤，還沒辦法執行</p>
      {tips.length > 0 && (
        <ul className="out-tips">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      )}
      {short !== '' ? (
        <>
          <p className="out-label">編譯器指出的錯誤（main.cpp: 後面的第一個數字是行號）</p>
          <pre className="out-pre">{short}</pre>
          {short.length < output.length && (
            <details>
              <summary>看編譯器的完整訊息</summary>
              <pre className="out-pre">{output}</pre>
            </details>
          )}
        </>
      ) : (
        <>
          <p className="out-label">編譯器的訊息</p>
          <pre className="out-pre">{output || '（沒有訊息）'}</pre>
        </>
      )}
    </div>
  );
}

export function ServiceError({ message }: { message: string }) {
  return (
    <div className="out out-bad">
      <p className="out-title">線上編譯服務沒有回應</p>
      <p>你的程式沒有問題，是執行程式的服務暫時連不上。等一下再按一次。</p>
      <p className="out-label">{message}</p>
    </div>
  );
}

export default function RunOutput({ result }: { result: RunResult }) {
  if (result.verdict === 'CE') return <CompileError output={result.compileOutput} />;
  const bad = result.verdict !== 'OK';
  return (
    <div className={bad ? 'out out-bad' : 'out'}>
      {result.verdict === 'TLE' && <p className="out-title">執行太久被中止。檢查迴圈有沒有結束的條件。</p>}
      {result.verdict === 'RE' && <p className="out-title">執行時發生錯誤：{describeExit(result.exitCode)}</p>}
      <p className="out-label">輸出</p>
      <pre className="out-pre">{result.stdout === '' ? '（沒有輸出）' : result.stdout}</pre>
      {result.stderr.trim() !== '' && (
        <>
          <p className="out-label">錯誤訊息</p>
          <pre className="out-pre">{result.stderr}</pre>
        </>
      )}
    </div>
  );
}
