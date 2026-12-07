// 分級測驗: four questions a level, from 初級 up. A level is passed with 3 of 4
// right; the test stops at the first level not passed, and that is where to
// start. Passed levels can be marked as known, so the route skips their lessons.
// The answers here do not go into the daily review.
import { useRef, useState } from 'react';
import ReadingCard from './ReadingCard.tsx';
import type { ClientQuestion } from './ReadingCard.tsx';
import type { LevelId } from '../lib/levels.ts';
import { markLessonsKnown, recordPlacement, useProgress } from '../lib/progress.ts';

export interface PlacementLevel {
  id: LevelId;
  booklet: string;
  focus: string;
  questions: ClientQuestion[];
  lessons: { id: string; title: string; href: string }[];
}

interface Props {
  levels: PlacementLevel[];
  links: { home: string; exam: string };
}

const PASS = 3;

function dateText(t: number): string {
  const d = new Date(t);
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}

export default function PlacementTest({ levels, links }: Props) {
  const progress = useProgress();
  const top = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'intro' | 'test' | 'result'>('intro');
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);
  const [scores, setScores] = useState<Partial<Record<LevelId, { right: number; total: number }>>>({});
  const [applied, setApplied] = useState(false);

  const level = levels[at];
  const total = levels.reduce((s, l) => s + l.questions.length, 0);
  const passed = (id: LevelId) => (scores[id]?.right ?? 0) >= PASS;
  const firstFail = levels.find((l) => !passed(l.id));
  const passedLevels = levels.filter((l) => passed(l.id));
  const knownIds = passedLevels.flatMap((l) => l.lessons.map((x) => x.id));
  const last = progress.placement;

  const scrollTop = () => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  function start() {
    setPhase('test');
    setAt(0);
    setPicked({});
    setChecked(false);
    setScores({});
    setApplied(false);
    scrollTop();
  }

  function check() {
    const right = level.questions.filter((q) => picked[q.id] === q.answer).length;
    setScores((s) => ({ ...s, [level.id]: { right, total: level.questions.length } }));
    setChecked(true);
  }

  function next() {
    const right = scores[level.id]?.right ?? 0;
    if (right >= PASS && at + 1 < levels.length) {
      setAt(at + 1);
      setChecked(false);
    } else {
      const fail = levels.find((l) => (scores[l.id]?.right ?? 0) < PASS);
      recordPlacement({ at: Date.now(), level: fail?.id ?? null, scores });
      setPhase('result');
    }
    scrollTop();
  }

  function apply() {
    markLessonsKnown(knownIds);
    setApplied(true);
  }

  if (phase === 'intro') {
    return (
      <div className="placement" ref={top}>
        {last && (
          <p className="notice">
            上次測驗是 {dateText(last.at)}，結果是{last.level ? `從${levels.find((l) => l.id === last.level)?.booklet}開始` : '四級都通過'}。可以再測一次，看看有沒有進步。
          </p>
        )}
        <ul className="plan-checklist">
          <li>
            最多 {total} 題選擇題，分成四級，每級 {levels[0].questions.length} 題，從初級開始。
          </li>
          <li>一級答對 {PASS} 題以上才會進到下一級；沒通過就停在那一級，那裡就是建議的起點。</li>
          <li>不計時。中高級和高級的題目要追程式，旁邊放一張紙比較好算。</li>
          <li>這裡答錯的題目不會放進每日複習。</li>
        </ul>
        <div className="exam-start">
          <button type="button" className="btn btn-primary" onClick={start}>
            開始測驗
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'test') {
    const all = level.questions.every((q) => picked[q.id] !== undefined);
    const right = scores[level.id]?.right ?? 0;
    return (
      <div className="placement" ref={top}>
        <ol className="placement-steps" aria-label="測驗進度">
          {levels.map((l, i) => (
            <li key={l.id} className={i < at ? 'is-done' : i === at ? 'is-now' : ''} aria-current={i === at ? 'step' : undefined}>
              {l.booklet}
            </li>
          ))}
        </ol>
        <h2>
          <span className="tab">{level.booklet}</span>
          {level.focus}
        </h2>
        <div className="quiz">
          {level.questions.map((q, i) => (
            <div key={q.id} className="quiz-item">
              <ReadingCard q={q} label={`第 ${i + 1} 題`} typeName={level.booklet} selected={picked[q.id] ?? null} onSelect={(c) => setPicked((p) => ({ ...p, [q.id]: c }))} reveal={checked} />
            </div>
          ))}
        </div>
        {!checked ? (
          <div className="exam-start">
            <button type="button" className="btn btn-primary" onClick={check} disabled={!all}>
              確認這一級的答案
            </button>
            {!all && <span className="report-note">四題都選了才能確認。</span>}
          </div>
        ) : (
          <div className="exam-start">
            <p className={right >= PASS ? 'notice is-ok' : 'notice'} role="status">
              {level.booklet}答對 {right} / {level.questions.length} 題，
              {right >= PASS ? (at + 1 < levels.length ? `通過了。` : '通過了，四級全部通過。') : `沒有通過（要 ${PASS} 題）。`}
            </p>
            <button type="button" className="btn btn-primary" onClick={next}>
              {right >= PASS && at + 1 < levels.length ? `下一級：${levels[at + 1].booklet}` : '看結果'}
            </button>
          </div>
        )}
      </div>
    );
  }

  // result
  return (
    <div className="placement" ref={top}>
      <h2>測驗結果</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">題本</th>
              <th scope="col">答對</th>
              <th scope="col">結果</th>
            </tr>
          </thead>
          <tbody>
            {levels.map((l) => {
              const s = scores[l.id];
              return (
                <tr key={l.id}>
                  <th scope="row">{l.booklet}</th>
                  <td>{s ? `${s.right} / ${s.total}` : '—'}</td>
                  <td>{s ? (s.right >= PASS ? '通過' : '沒通過') : '沒有測'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {firstFail ? (
        <p className="placement-verdict">
          建議從<b>{firstFail.booklet}</b>開始：
          <a href={firstFail.lessons[0]?.href}>{firstFail.lessons[0]?.title}</a>
        </p>
      ) : (
        <p className="placement-verdict">
          四級都<b>通過</b>了。
        </p>
      )}

      {passedLevels.length > 0 && (
        <div className="placement-apply">
          <p>
            {passedLevels.map((l) => l.booklet).join('、')}的 {knownIds.length} 課可以標成「已會」。學習路線會跳過這些課，從
            {firstFail ? firstFail.booklet : '模擬考'}接著排。課還是可以隨時打開來讀，題目也還是會留在路線上。
          </p>
          {applied ? (
            <p className="notice is-ok" role="status">
              已標成已會。<a href={links.home}>回到學習路線</a>看下一步。
            </p>
          ) : (
            <button type="button" className="btn btn-primary" onClick={apply}>
              把這 {knownIds.length} 課標成已會
            </button>
          )}
        </div>
      )}

      <p className="report-note">
        選擇題看得出你讀不讀得懂程式，看不出你寫不寫得出來。
        {firstFail ? '通過的那幾級，建議挑一兩題歷屆題實際寫寫看。' : <>接下來考一次<a href={links.exam}>程式實作模擬考</a>，看看實際寫程式的表現。</>}
      </p>
      <div className="exam-start">
        <button type="button" className="btn" onClick={start}>
          重新測驗
        </button>
      </div>
    </div>
  );
}
