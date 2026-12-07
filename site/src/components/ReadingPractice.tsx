import { useEffect, useState } from 'react';
import ReadingCard, { useQuestions } from './ReadingCard.tsx';
import type { ClientQuestion } from './ReadingCard.tsx';
import { recordReading, useProgress } from '../lib/progress.ts';

interface Props {
  /** The shared question bank (reading-data.json). */
  dataUrl: string;
  typeNames: Record<string, string>;
  topics: string[];
}

type Which = 'all' | 'todo';

export default function ReadingPractice({ dataUrl, typeNames, topics }: Props) {
  const { questions, failed } = useQuestions(dataUrl);
  if (failed) return <p className="notice">讀不到題目，請檢查網路後重新整理。</p>;
  if (!questions) return <p className="ws-busy">載入中…</p>;
  return <Practice questions={questions} typeNames={typeNames} topics={topics} />;
}

function Practice({ questions, typeNames, topics }: { questions: ClientQuestion[]; typeNames: Record<string, string>; topics: string[] }) {
  const progress = useProgress();
  const reading = progress.reading ?? {};
  const [type, setType] = useState<string>('all');
  const [topic, setTopic] = useState<string>('all');
  const [which, setWhich] = useState<Which>('all');
  const [pos, setPos] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  // The question being explained stays on screen even if answering it takes it out of the filtered list.
  const [shown, setShown] = useState<{ id: string; at: number } | null>(null);

  // The progress page links here with ?type=..., a lesson with ?topic=..., to practise one kind of question.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('type');
    if (t && typeNames[t]) setType(t);
    const tp = params.get('topic');
    if (tp && topics.includes(tp)) setTopic(tp);
  }, []);

  const todo = (id: string) => !reading[id] || !reading[id].lastRight;
  const list = questions.filter((q) => (type === 'all' || q.type === type) && (topic === 'all' || q.topic === topic) && (which === 'all' || todo(q.id)));
  const at = list.length === 0 ? 0 : Math.min(pos, list.length - 1);
  const here = revealed && shown ? (questions.find((q) => q.id === shown.id) ?? null) : list.length === 0 ? null : list[at];
  const hereAt = revealed && shown ? shown.at : at;
  const answered = questions.filter((q) => reading[q.id]).length;
  const right = questions.filter((q) => reading[q.id]?.lastRight).length;

  function go(i: number) {
    setPos(i);
    setSelected(null);
    setRevealed(false);
    setShown(null);
  }

  function changeFilter(f: () => void) {
    f();
    go(0);
  }

  function check() {
    if (!here || selected === null) return;
    setShown({ id: here.id, at });
    setRevealed(true);
    recordReading(here.id, selected === here.answer);
  }

  function next() {
    if (list.length === 0) return go(0);
    const i = shown ? list.findIndex((q) => q.id === shown.id) : -1;
    // Still in the list: take the one after it. Gone (answered right under "還沒答對的"): the same position is now the next one.
    go(i >= 0 ? (i + 1) % list.length : Math.min(pos, list.length - 1) % list.length);
  }

  return (
    <div className="practice">
      <p className="report-note">
        練習過 {answered} / {questions.length} 題，最近一次答對 {right} 題。
      </p>

      <div className="filters">
        <div className="filter" role="group" aria-label="依題型篩選">
          <button type="button" className={type === 'all' ? 'is-on' : ''} aria-pressed={type === 'all'} onClick={() => changeFilter(() => setType('all'))}>
            全部題型
          </button>
          {Object.entries(typeNames).map(([k, name]) => (
            <button key={k} type="button" className={type === k ? 'is-on' : ''} aria-pressed={type === k} onClick={() => changeFilter(() => setType(k))}>
              {name}
            </button>
          ))}
        </div>
        <div className="filter" role="group" aria-label="依主題篩選">
          <button type="button" className={topic === 'all' ? 'is-on' : ''} aria-pressed={topic === 'all'} onClick={() => changeFilter(() => setTopic('all'))}>
            全部主題
          </button>
          {topics.map((t) => (
            <button key={t} type="button" className={topic === t ? 'is-on' : ''} aria-pressed={topic === t} onClick={() => changeFilter(() => setTopic(t))}>
              {t}
            </button>
          ))}
        </div>
        <div className="filter" role="group" aria-label="要練哪些題目">
          <button type="button" className={which === 'all' ? 'is-on' : ''} aria-pressed={which === 'all'} onClick={() => changeFilter(() => setWhich('all'))}>
            全部題目
          </button>
          <button type="button" className={which === 'todo' ? 'is-on' : ''} aria-pressed={which === 'todo'} onClick={() => changeFilter(() => setWhich('todo'))}>
            還沒答對的
          </button>
        </div>
      </div>

      {list.length > 0 && (
        <nav className="rq-nav" aria-label="題號">
          {list.map((q, i) => {
            const r = reading[q.id];
            const mark = !r ? '' : r.lastRight ? ' is-right' : ' is-wrong';
            return (
              <button key={q.id} type="button" className={`rq-dot${mark}${here && q.id === here.id ? ' is-here' : ''}`} onClick={() => go(i)} aria-label={`第 ${i + 1} 題${!r ? '，還沒做' : r.lastRight ? '，答對' : '，答錯'}`}>
                {i + 1}
              </button>
            );
          })}
        </nav>
      )}

      {here === null ? (
        <p className="notice">{which === 'todo' ? '這個條件下的題目都答對了。換一個篩選條件，或改成「全部題目」再練一次。' : '這個條件下沒有題目，換一個篩選條件試試看。'}</p>
      ) : (
        <>
          <ReadingCard
            key={here.id}
            q={here}
            label={`第 ${hereAt + 1} 題`}
            typeName={typeNames[here.type]}
            selected={selected}
            onSelect={setSelected}
            reveal={revealed}
          />
          <div className="exam-start">
            {!revealed ? (
              <button type="button" className="btn btn-primary" onClick={check} disabled={selected === null}>
                確認答案
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={next}>
                下一題
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
