// The short quiz at the end of a lesson: answer, check, read why. A wrong
// answer goes into the review queue and comes back a day later.
import { useState } from 'react';
import ReadingCard from './ReadingCard.tsx';
import type { ClientQuestion } from './ReadingCard.tsx';
import { recordQuiz, useProgress } from '../lib/progress.ts';

interface Props {
  questions: ClientQuestion[];
  /** 程式識讀 questions on the same topic, if any. */
  practice?: { href: string; topic: string };
  reviewHref: string;
}

export default function LessonQuiz({ questions, practice, reviewHref }: Props) {
  const progress = useProgress();
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const answered = questions.filter((q) => shown[q.id]);
  const right = answered.filter((q) => picked[q.id] === q.answer).length;
  const before = questions.filter((q) => progress.quiz?.[q.id]?.lastRight).length;

  function check(q: ClientQuestion) {
    const choice = picked[q.id];
    if (choice === undefined) return;
    setShown((s) => ({ ...s, [q.id]: true }));
    recordQuiz(q.id, choice === q.answer);
  }

  return (
    <div className="quiz">
      {before > 0 && answered.length === 0 ? (
        <p className="report-note">
          上次做這份小測驗，最後答對了 {before} / {questions.length} 題。
        </p>
      ) : null}
      {questions.map((q, i) => (
        <div key={q.id} className="quiz-item">
          <ReadingCard
            q={q}
            label={`第 ${i + 1} 題`}
            typeName="小測驗"
            selected={picked[q.id] ?? null}
            onSelect={(c) => setPicked((p) => ({ ...p, [q.id]: c }))}
            reveal={!!shown[q.id]}
          />
          {!shown[q.id] ? (
            <div className="exam-start">
              <button type="button" className="btn btn-primary" onClick={() => check(q)} disabled={picked[q.id] === undefined}>
                確認答案
              </button>
            </div>
          ) : null}
        </div>
      ))}
      {answered.length === questions.length ? (
        <p className="notice" role="status">
          答對 {right} / {questions.length} 題。
          {right < questions.length ? (
            <>
              答錯的題目會在明天出現在<a href={reviewHref}>每日複習</a>，隔幾天再考一次，比較記得住。
            </>
          ) : (
            '全部答對，可以往下一課了。'
          )}
        </p>
      ) : null}
      {practice ? (
        <p className="report-note">
          想多練一點：<a href={practice.href}>程式識讀裡「{practice.topic}」的題目</a>（用 C 寫的，觀念相同）。
        </p>
      ) : null}
    </div>
  );
}
