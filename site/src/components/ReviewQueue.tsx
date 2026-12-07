// 每日複習: the 程式識讀 and lesson-quiz questions answered wrong come back
// after 1, 3, 7 and 14 days. One question at a time; the answer moves it to the
// next interval or back to the start. Problems due in the mistake notebook are
// listed too, since they are redone on their own pages.
import { useEffect, useState } from 'react';
import ReadingCard from './ReadingCard.tsx';
import type { ClientQuestion } from './ReadingCard.tsx';
import { CARD_DAYS, dueCards, recordQuiz, recordReading, removeCard, useProgress } from '../lib/progress.ts';

type Q = ClientQuestion & { lessonHref?: string };

interface Props {
  readingUrl: string;
  quizUrl: string;
  /** Problem ids with their titles and pages, for the notebook part. */
  problems: Record<string, { title: string; href: string }>;
  readingTypeNames: Record<string, string>;
  notebookHref: string;
}

const DAY = 24 * 60 * 60 * 1000;

export default function ReviewQueue({ readingUrl, quizUrl, problems, readingTypeNames, notebookHref }: Props) {
  const progress = useProgress();
  const [bank, setBank] = useState<Map<string, Q> | null>(null);
  const [failed, setFailed] = useState(false);
  // The queue is fixed when the page opens, so a question answered wrong does not come straight back.
  const [queue, setQueue] = useState<string[] | null>(null);
  const [pos, setPos] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [right, setRight] = useState(0);

  useEffect(() => {
    const get = (u: string) => fetch(u).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
    Promise.all([get(readingUrl), get(quizUrl)])
      .then(([reading, quiz]: [Q[], Q[]]) => {
        const m = new Map<string, Q>();
        reading.forEach((q) => m.set(`r:${q.id}`, { ...q, topic: `${readingTypeNames[q.type] ?? ''}・${q.topic}` }));
        quiz.forEach((q) => m.set(`q:${q.id}`, q));
        setBank(m);
      })
      .catch(() => setFailed(true));
  }, [readingUrl, quizUrl]);

  useEffect(() => {
    if (bank && queue === null) setQueue(dueCards(progress).filter((k) => bank.has(k)));
  }, [bank, progress, queue]);

  const now = Date.now();
  const cards = Object.entries(progress.cards ?? {});
  const later = (days: number) => cards.filter(([, c]) => c.due > now && c.due <= now + days * DAY).length;
  const dueProblems = Object.entries(progress.reviews ?? {})
    .filter(([id, r]) => r.due <= now && problems[id])
    .map(([id]) => ({ id, ...problems[id] }));

  if (failed) return <p className="notice">讀不到題目，請檢查網路後重新整理。</p>;
  if (!bank || queue === null) return <p className="ws-busy">載入中…</p>;

  const key = queue[pos];
  const q = key ? bank.get(key) : undefined;
  const done = pos >= queue.length;

  function check() {
    if (!q || selected === null || !key) return;
    const ok = selected === q.answer;
    setRevealed(true);
    if (ok) setRight((r) => r + 1);
    if (key.startsWith('r:')) recordReading(key.slice(2), ok);
    else recordQuiz(key.slice(2), ok);
  }

  function next() {
    setPos((p) => p + 1);
    setSelected(null);
    setRevealed(false);
  }

  const step = key ? progress.cards?.[key]?.step : undefined;

  return (
    <div className="report review">
      <div className="report-cards">
        <div className="report-card">
          <span className="report-label">今天要複習</span>
          <span className="report-num">
            <b>{queue.length}</b> 題
          </span>
        </div>
        <div className="report-card">
          <span className="report-label">明天到期</span>
          <span className="report-num">
            <b>{later(1)}</b> 題
          </span>
        </div>
        <div className="report-card">
          <span className="report-label">一週內到期</span>
          <span className="report-num">
            <b>{later(7)}</b> 題
          </span>
        </div>
      </div>

      {queue.length === 0 ? (
        <p className="notice">今天沒有要複習的選擇題。答錯的程式識讀題和課後小測驗，會在隔天出現在這裡。</p>
      ) : done ? (
        <p className="notice" role="status">
          今天的 {queue.length} 題複習完了，答對 {right} 題。答對的題目隔更久再出現，答錯的明天再來一次。
        </p>
      ) : q && key ? (
        <>
          <p className="report-note">
            第 {pos + 1} / {queue.length} 題。{step !== undefined && step > 0 ? `這是第 ${step + 1} 次複習。` : ''}
            {(step ?? 0) + 1 >= CARD_DAYS.length ? '這次答對，它就不會再出現了。' : `答對之後，隔 ${CARD_DAYS[(step ?? 0) + 1]} 天再出現。`}
          </p>
          <ReadingCard q={q} label={key.startsWith('r:') ? '程式識讀' : '課後小測驗'} typeName="" selected={selected} onSelect={setSelected} reveal={revealed} />
          <div className="exam-start">
            {!revealed ? (
              <button type="button" className="btn btn-primary" onClick={check} disabled={selected === null}>
                確認答案
              </button>
            ) : (
              <>
                <button type="button" className="btn btn-primary" onClick={next}>
                  {pos + 1 < queue.length ? '下一題' : '完成'}
                </button>
                {q.lessonHref ? (
                  <a className="btn" href={q.lessonHref}>
                    回去看這一課
                  </a>
                ) : null}
              </>
            )}
            {!revealed ? (
              <button
                type="button"
                className="btn-quiet"
                onClick={() => {
                  removeCard(key);
                  next();
                }}
              >
                已經會了，不用再複習
              </button>
            ) : null}
          </div>
        </>
      ) : null}

      <h2>錯題本：今天要重做的題目</h2>
      {dueProblems.length === 0 ? (
        <p className="report-note">
          今天沒有要重做的程式題。完整的錯題本在<a href={notebookHref}>我的進度</a>。
        </p>
      ) : (
        <ul className="report-list">
          {dueProblems.map((p) => (
            <li key={p.id}>
              <a href={p.href}>{p.title}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
