import { useRef, useState } from 'react';
import CodeEditor from './CodeEditor.tsx';
import RunOutput, { ServiceError } from './RunOutput.tsx';
import { runCpp } from '../lib/runner/index.ts';
import type { RunResult } from '../lib/runner/index.ts';

interface Props {
  code: string;
  /** Pass a string (even empty) to show the input box. */
  stdin?: string;
}

type State = { kind: 'idle' } | { kind: 'running' } | { kind: 'done'; result: RunResult } | { kind: 'error'; message: string };

/** A runnable example inside a lesson. */
export default function Playground({ code, stdin }: Props) {
  const initial = code.replace(/^\n/, '').replace(/\s+$/, '') + '\n';
  const current = useRef(initial);
  const [version, setVersion] = useState(0);
  const [input, setInput] = useState(stdin ?? '');
  const [state, setState] = useState<State>({ kind: 'idle' });

  async function run() {
    setState({ kind: 'running' });
    try {
      const result = await runCpp({ code: current.current, stdin: input, timeLimit: 2 });
      setState({ kind: 'done', result });
    } catch (e) {
      setState({ kind: 'error', message: (e as Error).message });
    }
  }

  function reset() {
    current.current = initial;
    setInput(stdin ?? '');
    setVersion((v) => v + 1);
    setState({ kind: 'idle' });
  }

  return (
    <div className="pg">
      <CodeEditor key={version} initial={initial} onChange={(c) => (current.current = c)} label="範例程式，可以直接修改" minHeight={120} maxHeight={420} />
      {stdin !== undefined && (
        <label className="pg-stdin">
          <span>輸入（程式執行時 cin 會讀到這些內容）</span>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={Math.min(6, Math.max(2, input.split('\n').length))} spellCheck={false} />
        </label>
      )}
      <div className="pg-actions">
        <button type="button" className="btn btn-primary" onClick={run} disabled={state.kind === 'running'}>
          {state.kind === 'running' ? '執行中…' : '執行'}
        </button>
        <button type="button" className="btn" onClick={reset} disabled={state.kind === 'running'}>
          還原範例
        </button>
      </div>
      <div aria-live="polite">
        {state.kind === 'done' && <RunOutput result={state.result} />}
        {state.kind === 'error' && <ServiceError message={state.message} />}
      </div>
    </div>
  );
}
