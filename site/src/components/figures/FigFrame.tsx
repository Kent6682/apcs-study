// The frame every 圖解 figure sits in: a caption tab, the picture, the note
// for the current step, and 上一步 / 下一步 when there is more than one step.
import { useState } from 'react';
import type { ReactNode } from 'react';

export function useStep(n: number) {
  const [k, setK] = useState(0);
  return {
    k: Math.min(k, n - 1),
    prev: () => setK((x) => Math.max(0, x - 1)),
    next: () => setK((x) => Math.min(n - 1, x + 1)),
    reset: () => setK(0),
  };
}

interface Props {
  caption: string;
  note?: string;
  k: number;
  n: number;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  children: ReactNode;
}

export default function FigFrame({ caption, note, k, n, onPrev, onNext, onReset, children }: Props) {
  return (
    <figure className="fig">
      <figcaption className="fig-cap">
        <span className="tab">圖解</span>
        <span>{caption}</span>
      </figcaption>
      <div className="fig-body">
        <div className="fig-view">{children}</div>
        {note ? (
          <p className="fig-note" aria-live="polite">
            {note}
          </p>
        ) : null}
        {n > 1 ? (
          <div className="fig-ctl">
            <button type="button" className="btn fig-btn" onClick={onPrev} disabled={k === 0}>
              上一步
            </button>
            <button type="button" className="btn btn-primary fig-btn" onClick={onNext} disabled={k === n - 1}>
              下一步
            </button>
            <button type="button" className="btn-quiet fig-btn" onClick={onReset} disabled={k === 0}>
              重來
            </button>
            <span className="fig-pos">
              第 {k + 1} / {n} 步
            </span>
          </div>
        ) : null}
      </div>
    </figure>
  );
}
