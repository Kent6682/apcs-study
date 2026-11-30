// Cells drawn like squares on graph paper: a 1-D array (with pointers under
// it), a 2-D grid (with row and column numbers), or a stack standing upright.
import type { CSSProperties } from 'react';
import FigFrame, { useStep } from './FigFrame.tsx';
import { GAP } from '../../lib/figures.ts';
import type { Cell, CellFig as Data } from '../../lib/figures.ts';

type Props = Omit<Data, 'kind'>;

const text = (v: Cell) => (v === null ? '' : typeof v === 'boolean' ? (v ? 'T' : 'F') : String(v));

export default function CellFig({ caption, frames, index = true, rowNames, colNames, stack, width }: Props) {
  const { k, prev, next, reset } = useStep(frames.length);
  const f = frames[k];
  // Size the drawing for the largest frame, so it does not jump while stepping.
  const rows = Math.max(...frames.map((x) => x.cells.length));
  const cols = Math.max(...frames.map((x) => Math.max(...x.cells.map((r) => r.length))));
  const style = { '--cw': `${width ?? 2.6}em` } as CSSProperties;

  const has = (r: number, c: number) => r < f.cells.length && c < f.cells[r].length && f.cells[r][c] !== GAP;
  const cell = (r: number, c: number) => {
    const exists = has(r, c);
    const mark = f.mark?.[`${r},${c}`];
    return (
      <span key={`${r},${c}`} className={'cell' + (exists ? '' : ' is-gone') + (mark ? ` ${mark}` : '')}>
        {exists ? text(f.cells[r][c]) : ''}
      </span>
    );
  };
  const ptrs = (i: number) => Object.entries(f.ptr ?? {}).filter(([, at]) => at === i).map(([name]) => name);
  // Positions that hold nothing in this frame get no number either.
  const colIdx = (c: number) => (f.cells.some((_, r) => has(r, c)) ? (colNames?.[c] ?? c) : '');

  let body;
  if (stack) {
    // One column, element 0 at the bottom; pointers on the right.
    body = (
      <div className="cells cells-stack" style={{ ...style, gridTemplateColumns: 'auto var(--cw) auto' }}>
        {Array.from({ length: cols }, (_, j) => cols - 1 - j).map((i) => (
          <span key={i} style={{ display: 'contents' }}>
            <span className="cell-idx">{index ? colIdx(i) : ''}</span>
            {cell(0, i)}
            <span className="cell-ptr cell-ptr-side">{ptrs(i).length ? `← ${ptrs(i).join(' ')}` : ''}</span>
          </span>
        ))}
      </div>
    );
  } else if (rows === 1) {
    body = (
      <div className="cells" style={{ ...style, gridTemplateColumns: `repeat(${cols}, var(--cw))` }}>
        {index ? Array.from({ length: cols }, (_, c) => <span key={`i${c}`} className="cell-idx">{colIdx(c)}</span>) : null}
        {Array.from({ length: cols }, (_, c) => cell(0, c))}
        {f.ptr
          ? Array.from({ length: cols }, (_, c) => {
              const names = ptrs(c);
              return (
                <span key={`p${c}`} className="cell-ptr">
                  {names.length ? '↑' : ''}
                  {names.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </span>
              );
            })
          : null}
      </div>
    );
  } else {
    body = (
      <div className="cells" style={{ ...style, gridTemplateColumns: index ? `auto repeat(${cols}, var(--cw))` : `repeat(${cols}, var(--cw))` }}>
        {index ? (
          <>
            <span className="cell-idx" />
            {Array.from({ length: cols }, (_, c) => (
              <span key={`i${c}`} className="cell-idx">
                {colIdx(c)}
              </span>
            ))}
          </>
        ) : null}
        {Array.from({ length: rows }, (_, r) => (
          <span key={`r${r}`} style={{ display: 'contents' }}>
            {index ? <span className="cell-idx cell-idx-row">{r < f.cells.length ? ((f.rowNames ?? rowNames)?.[r] ?? r) : ''}</span> : null}
            {Array.from({ length: cols }, (_, c) => cell(r, c))}
          </span>
        ))}
      </div>
    );
  }

  return (
    <FigFrame caption={caption} note={f.note} k={k} n={frames.length} onPrev={prev} onNext={next} onReset={reset}>
      {body}
    </FigFrame>
  );
}
