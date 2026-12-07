// Step through a piece of code: the line that runs is highlighted, and the
// variables and the output show what that line did. Values that just changed
// are highlighted too.
//
// 猜猜看 mode: before a step's new value is shown, the reader types what they
// think it will be, then sees whether they were right.
import { useState } from 'react';
import FigFrame, { useStep } from './FigFrame.tsx';
import type { Scalar, TraceStep, Val } from '../../lib/figures.ts';

interface Props {
  caption: string;
  /** Highlighted HTML, one entry per line of code. */
  lines: string[];
  steps: TraceStep[];
  stdin?: string;
}

const show = (x: Scalar) => (typeof x === 'boolean' ? (x ? 'true' : 'false') : String(x));
const same = (a: Val, b: Val) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

/** What the reader is asked to guess: a whole variable, or one cell of an array. */
interface Ask {
  name: string;
  cell?: number;
  label: string;
  answer: string;
}

function askFor(names: string[], from: TraceStep, to: TraceStep): Ask | null {
  for (const name of names) {
    const a = from.vars[name];
    const b = to.vars[name];
    if ((typeof b === 'number' || typeof b === 'boolean') && !same(a, b)) return { name, label: name, answer: show(b) };
  }
  for (const name of names) {
    const a = from.vars[name];
    const b = to.vars[name];
    if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) {
      const i = b.findIndex((x, j) => x !== a[j]);
      if (i >= 0) return { name, cell: i, label: `${name}[${i}]`, answer: show(b[i]) };
    }
  }
  return null;
}

const norm = (s: string) => s.trim().replace(/^'(.*)'$/, '$1').replace(/\s+/g, '').toLowerCase();

function VarBox({ name, v, prev, focus, first, hide }: { name: string; v: Val; prev: Val; focus?: number[]; first: boolean; hide?: number | 'all' }) {
  if (Array.isArray(v)) {
    const pv = Array.isArray(prev) ? prev : null;
    return (
      <div className={'tv tv-list' + (!first && !pv ? ' is-new' : '')}>
        <span className="tv-name">{name}</span>
        {v.length === 0 ? <span className="tv-val is-none">空的</span> : null}
        <span className="tv-arr">
          {v.map((x, i) => (
            <span key={i} className={'tv-cell' + (focus?.includes(i) ? ' is-focus' : '') + (!first && pv && pv[i] !== x && hide !== i ? ' is-new' : '') + (hide === i ? ' is-ask' : '')}>
              <small>{i}</small>
              <b>{hide === i ? '?' : show(x)}</b>
            </span>
          ))}
        </span>
      </div>
    );
  }
  const none = v === undefined || v === null;
  if (hide === 'all') {
    return (
      <div className="tv is-ask">
        <span className="tv-name">{name}</span>
        <span className="tv-val">?</span>
      </div>
    );
  }
  return (
    <div className={'tv' + (!first && !none && !same(v, prev) ? ' is-new' : '')}>
      <span className="tv-name">{name}</span>
      <span className={'tv-val' + (none ? ' is-none' : '')}>{none ? '—' : show(v)}</span>
    </div>
  );
}

export default function TraceFig({ caption, lines, steps, stdin }: Props) {
  const { k, prev, next, reset } = useStep(steps.length);
  const [guessing, setGuessing] = useState(false);
  const [ask, setAsk] = useState<Ask | null>(null);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [said, setSaid] = useState<string | null>(null);
  const s = steps[k];
  const p = k > 0 ? steps[k - 1] : undefined;
  const names: string[] = [];
  for (const st of steps) for (const name of Object.keys(st.vars)) if (!names.includes(name)) names.push(name);
  const before = p && s.out.startsWith(p.out) ? p.out : s.out;
  const added = ask ? '' : s.out.slice(before.length);

  const clear = () => {
    setAsk(null);
    setSaid(null);
    setError('');
  };
  const goNext = () => {
    if (k >= steps.length - 1) return;
    clear();
    if (guessing) {
      const a = askFor(names, steps[k], steps[k + 1]);
      if (a) {
        setAsk(a);
        setInput('');
      }
    }
    next();
  };
  const answer = (giveUp: boolean) => {
    if (!ask) return;
    if (!giveUp && input.trim() === '') {
      setError('先填一個答案，或按「直接看答案」。');
      return;
    }
    const right = !giveUp && norm(input) === norm(ask.answer);
    setSaid(giveUp ? `${ask.label} 是 ${ask.answer}。` : right ? `猜對了，${ask.label} 是 ${ask.answer}。` : `${ask.label} 是 ${ask.answer}，不是 ${input.trim()}。`);
    setAsk(null);
    setError('');
  };

  const askBox = ask ? (
    <form
      className="fig-guess-form"
      onSubmit={(e) => {
        e.preventDefault();
        answer(false);
      }}
    >
      <label>
        第 {s.line} 行執行完，<code>{ask.label}</code> 會變成多少？
        <input value={input} onChange={(e) => (setInput(e.target.value), setError(''))} autoFocus inputMode="text" aria-describedby={error ? 'guess-error' : undefined} />
      </label>
      <button type="submit" className="btn btn-primary fig-btn">
        確定
      </button>
      <button type="button" className="btn-quiet fig-btn" onClick={() => answer(true)}>
        直接看答案
      </button>
      {error ? (
        <span className="fig-guess-error" id="guess-error" role="alert">
          {error}
        </span>
      ) : null}
    </form>
  ) : undefined;

  const toggle = (
    <button
      type="button"
      className={'btn-quiet fig-btn fig-guess' + (guessing ? ' is-on' : '')}
      aria-pressed={guessing}
      onClick={() => {
        setGuessing(!guessing);
        clear();
      }}
    >
      猜猜看：{guessing ? '開' : '關'}
    </button>
  );

  return (
    <FigFrame
      caption={caption}
      note={said ? `${said}${s.note}` : s.note}
      k={k}
      n={steps.length}
      onPrev={() => (clear(), prev())}
      onNext={goNext}
      onReset={() => (clear(), reset())}
      ask={askBox}
      tools={toggle}
      hold={!!ask}
    >
      <div className="trace">
        <pre className="astro-code trace-code">
          <code>
            {lines.map((html, i) => (
              <span key={i} className={'trace-line' + (i + 1 === s.line ? ' is-cur' : '')} aria-current={i + 1 === s.line ? 'step' : undefined}>
                <span className="trace-no">{i + 1}</span>
                <span dangerouslySetInnerHTML={{ __html: html }} />
              </span>
            ))}
          </code>
        </pre>
        <div className="trace-side">
          {names.length > 0 ? (
            <div className="trace-vars">
              {names.map((name) => (
                <VarBox key={name} name={name} v={s.vars[name]} prev={p?.vars[name]} focus={s.focus?.[name]} first={!p} hide={ask && ask.name === name ? (ask.cell ?? 'all') : undefined} />
              ))}
            </div>
          ) : null}
          {stdin !== undefined ? (
            <div className="trace-io">
              <span className="trace-label">輸入</span>
              <pre>{stdin.replace(/\n$/, '')}</pre>
            </div>
          ) : null}
          <div className="trace-io">
            <span className="trace-label">輸出</span>
            <pre>
              {before}
              {added ? <mark>{added}</mark> : null}
            </pre>
          </div>
        </div>
      </div>
    </FigFrame>
  );
}
