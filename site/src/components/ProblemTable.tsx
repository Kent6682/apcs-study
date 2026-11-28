import { useState } from 'react';
import { LEVELS } from '../lib/levels.ts';
import type { LevelId } from '../lib/levels.ts';
import { useProgress } from '../lib/progress.ts';

export interface ProblemRow {
  id: string;
  title: string;
  level: LevelId;
  kind: 'past' | 'exercise';
  source: string;
  topics: string[];
  href: string;
}

type KindFilter = 'all' | 'past' | 'exercise';

export default function ProblemTable({ problems }: { problems: ProblemRow[] }) {
  const progress = useProgress();
  const [level, setLevel] = useState<LevelId | 'all'>('all');
  const [kind, setKind] = useState<KindFilter>('all');
  const rows = problems.filter((p) => (level === 'all' || p.level === level) && (kind === 'all' || p.kind === kind));

  return (
    <div className="ptable">
      <div className="filters">
        <div className="filter" role="group" aria-label="依題本篩選">
          <button type="button" className={level === 'all' ? 'is-on' : ''} aria-pressed={level === 'all'} onClick={() => setLevel('all')}>
            全部題本
          </button>
          {LEVELS.map((l) => (
            <button key={l.id} type="button" className={level === l.id ? 'is-on' : ''} aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>
              {l.booklet}
            </button>
          ))}
        </div>
        <div className="filter" role="group" aria-label="依類型篩選">
          {(
            [
              ['all', '全部類型'],
              ['past', '歷屆試題'],
              ['exercise', '課後練習'],
            ] as [KindFilter, string][]
          ).map(([k, label]) => (
            <button key={k} type="button" className={kind === k ? 'is-on' : ''} aria-pressed={kind === k} onClick={() => setKind(k)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="route-empty">這個條件下還沒有可以在站內作答的題目。換一個篩選條件，或到下面的歷屆總表找 ZeroJudge 連結。</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">題目</th>
              <th scope="col">題本</th>
              <th scope="col">出處</th>
              <th scope="col">主題</th>
              <th scope="col" className="num">
                最佳分數
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const best = progress.problems[p.id]?.best;
              return (
                <tr key={p.id}>
                  <th scope="row">
                    <a href={p.href}>{p.title}</a>
                  </th>
                  <td>{LEVELS.find((l) => l.id === p.level)!.booklet}</td>
                  <td>{p.source}</td>
                  <td>{p.topics.join('、')}</td>
                  <td className="num">{best === undefined ? '—' : <span className={`chip ${best >= 100 ? 'chip-ok' : 'chip-none'}`}>{best}</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
