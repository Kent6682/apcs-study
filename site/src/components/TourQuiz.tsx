// The check at the end of the C++ quick tour. Enough right answers and the
// 初級 lessons can be marked as known; otherwise it points to the lessons
// behind the questions that were missed.
import { useState } from 'react';
import ReadingCard from './ReadingCard.tsx';
import type { ClientQuestion } from './ReadingCard.tsx';
import { markLessonsKnown, recordQuiz, useProgress } from '../lib/progress.ts';

interface Props {
  questions: ClientQuestion[];
  /** Right answers needed to pass. */
  pass: number;
  /** The lessons marked known on a pass. */
  lessons: string[];
  /** Question id -> the lesson that teaches it. */
  lessonOf: Record<string, { title: string; href: string }>;
  links: { home: string; review: string };
}

export default function TourQuiz({ questions, pass, lessons, lessonOf, links }: Props) {
  const progress = useProgress();
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const answered = questions.filter((q) => shown[q.id]);
  const right = answered.filter((q) => picked[q.id] === q.answer).length;
  const finished = answered.length === questions.length;
  const known = lessons.length > 0 && lessons.every((id) => progress.lessons[id]);

  const missed = questions.filter((q) => shown[q.id] && picked[q.id] !== q.answer);
  const toRead = [...new Map(missed.map((q) => [lessonOf[q.id]?.href, lessonOf[q.id]])).values()].filter(Boolean);

  function check(q: ClientQuestion) {
    const choice = picked[q.id];
    if (choice === undefined) return;
    setShown((s) => ({ ...s, [q.id]: true }));
    recordQuiz(q.id, choice === q.answer);
  }

  return (
    <div className="quiz">
      {questions.map((q, i) => (
        <div key={q.id} className="quiz-item">
          <ReadingCard q={q} label={`第 ${i + 1} 題`} typeName="語法速覽" selected={picked[q.id] ?? null} onSelect={(c) => setPicked((p) => ({ ...p, [q.id]: c }))} reveal={!!shown[q.id]} />
          {!shown[q.id] ? (
            <div className="exam-start">
              <button type="button" className="btn btn-primary" onClick={() => check(q)} disabled={picked[q.id] === undefined}>
                確認答案
              </button>
            </div>
          ) : null}
        </div>
      ))}
      {finished ? (
        right >= pass ? (
          <div className="placement-apply" role="status">
            <p className="notice is-ok">
              答對 {right} / {questions.length} 題，通過了。初級的 {lessons.length} 課可以標成「已會」，學習路線會從中級接著排。
            </p>
            {known ? (
              <p>
                已標成已會。<a href={links.home}>回到學習路線</a>看下一步。
              </p>
            ) : (
              <button type="button" className="btn btn-primary" onClick={() => markLessonsKnown(lessons)}>
                把初級的 {lessons.length} 課標成已會
              </button>
            )}
          </div>
        ) : (
          <div className="notice" role="status">
            <p>
              答對 {right} / {questions.length} 題，要 {pass} 題才算通過。先讀答錯的題目對應的課，再回來做一次：
            </p>
            <ul>
              {toRead.map((l) => (
                <li key={l!.href}>
                  <a href={l!.href}>{l!.title}</a>
                </li>
              ))}
            </ul>
            <p>
              答錯的題目也會在明天出現在<a href={links.review}>每日複習</a>。
            </p>
          </div>
        )
      ) : null}
    </div>
  );
}
