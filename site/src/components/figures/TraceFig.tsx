// Step through a piece of code: the line that runs is highlighted, and the
// variables and the output show what that line did. Values that just changed
// are highlighted too.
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

function VarBox({ name, v, prev, focus, first }: { name: string; v: Val; prev: Val; focus?: number[]; first: boolean }) {
  if (Array.isArray(v)) {
    const pv = Array.isArray(prev) ? prev : null;
    return (
      <div className={'tv tv-list' + (!first && !pv ? ' is-new' : '')}>
        <span className="tv-name">{name}</span>
        {v.length === 0 ? <span className="tv-val is-none">空的</span> : null}
        <span className="tv-arr">
          {v.map((x, i) => (
            <span key={i} className={'tv-cell' + (focus?.includes(i) ? ' is-focus' : '') + (!first && pv && pv[i] !== x ? ' is-new' : '')}>
              <small>{i}</small>
              <b>{show(x)}</b>
            </span>
          ))}
        </span>
      </div>
    );
  }
  const none = v === undefined || v === null;
  return (
    <div className={'tv' + (!first && !none && !same(v, prev) ? ' is-new' : '')}>
      <span className="tv-name">{name}</span>
      <span className={'tv-val' + (none ? ' is-none' : '')}>{none ? '—' : show(v)}</span>
    </div>
  );
}

export default function TraceFig({ caption, lines, steps, stdin }: Props) {
  const { k, prev, next, reset } = useStep(steps.length);
  const s = steps[k];
  const p = k > 0 ? steps[k - 1] : undefined;
  const names: string[] = [];
  for (const st of steps) for (const name of Object.keys(st.vars)) if (!names.includes(name)) names.push(name);
  const before = p && s.out.startsWith(p.out) ? p.out : s.out;
  const added = s.out.slice(before.length);

  return (
    <FigFrame caption={caption} note={s.note} k={k} n={steps.length} onPrev={prev} onNext={next} onReset={reset}>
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
                <VarBox key={name} name={name} v={s.vars[name]} prev={p?.vars[name]} focus={s.focus?.[name]} first={!p} />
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
