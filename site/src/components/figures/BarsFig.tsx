// Horizontal bars for comparing sizes, such as how many steps each complexity
// takes. On a log scale every tenfold step adds the same length.
import FigFrame from './FigFrame.tsx';
import type { BarsFig as Data } from '../../lib/figures.ts';

type Props = Omit<Data, 'kind'>;

const noop = () => {};

export default function BarsFig({ caption, items, log, note }: Props) {
  const size = (v: number) => (log ? Math.log10(Math.max(1, v)) : v);
  const max = Math.max(...items.map((it) => size(it.value)));
  return (
    <FigFrame caption={caption} note={note} k={0} n={1} onPrev={noop} onNext={noop} onReset={noop}>
      <div className="bars">
        {items.map((it) => (
          <div key={it.label} className="bars-row">
            <span className="bars-label">{it.label}</span>
            <span className="bars-track">
              <span className={'bars-fill' + (it.mark ? ` ${it.mark}` : '')} style={{ width: `${max > 0 ? Math.max(1, (size(it.value) / max) * 100) : 0}%` }} />
            </span>
            <span className="bars-text">{it.text}</span>
          </div>
        ))}
      </div>
    </FigFrame>
  );
}
