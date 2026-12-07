import { useRef, useState } from 'react';
import { GRADE_MEANING, LEVELS, readingGrade } from '../lib/levels.ts';
import type { LevelId } from '../lib/levels.ts';
import { FIRST_REDO_DAYS, SECOND_REDO_DAYS, clearCode, exportAll, importAll, removeReview, useProgress } from '../lib/progress.ts';
import type { ExamRecord, ReviewItem } from '../lib/progress.ts';
import ActivityCalendar from './ActivityCalendar.tsx';

export interface ReportLesson {
  id: string;
  title: string;
  level: LevelId;
  href: string;
}

export interface ReportProblem {
  id: string;
  title: string;
  level: LevelId;
  kind: 'past' | 'exercise';
  topics: string[];
  href: string;
  source: string;
}

export interface ReportQuestion {
  id: string;
  type: string;
}

interface Props {
  lessons: ReportLesson[];
  problems: ReportProblem[];
  questions: ReportQuestion[];
  typeNames: Record<string, string>;
  /** Topic -> the lesson that teaches it. */
  topicLessons: Record<string, { title: string; href: string }>;
  links: { home: string; exam: string; reading: string; readingExam: string; problems: string; review: string };
}

const DAY = 24 * 60 * 60 * 1000;

function dateText(t: number): string {
  const d = new Date(t);
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}

function dueText(due: number, now: number): string {
  const days = Math.ceil((due - now) / DAY);
  if (days <= 0) return '今天該重做了';
  if (days === 1) return '明天';
  return `${days} 天後（${dateText(due)}）`;
}

const pct = (a: number, b: number) => (b === 0 ? 0 : Math.round((a / b) * 100));

function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <span className="bar" role="img" aria-label={`${label}：${value} / ${max}`}>
      <span style={{ width: `${pct(value, max)}%` }} />
    </span>
  );
}

export default function ProgressReport({ lessons, problems, questions, typeNames, topicLessons, links }: Props) {
  const progress = useProgress();
  const [message, setMessage] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const now = Date.now();

  const rec = (id: string) => progress.problems[id];
  const solved = (id: string) => (rec(id)?.best ?? 0) >= 100;
  const exams = [...(progress.exams ?? [])].sort((a, b) => b.at - a.at);
  const implExams = exams.filter((e) => e.kind === 'impl');
  const readingExams = exams.filter((e) => e.kind === 'reading');

  const lessonsDone = lessons.filter((l) => progress.lessons[l.id]).length;
  const tried = problems.filter((p) => rec(p.id));
  const solvedAll = problems.filter((p) => solved(p.id));
  const reading = progress.reading ?? {};
  const answered = questions.filter((q) => reading[q.id]);
  const lastRight = answered.filter((q) => reading[q.id].lastRight).length;
  const nothingYet = lessonsDone === 0 && tried.length === 0 && answered.length === 0 && exams.length === 0;

  // ---- topics: where the misses are ----
  const topicStats = new Map<string, { tried: number; solved: number; open: ReportProblem[] }>();
  for (const p of tried) {
    for (const t of p.topics) {
      const s = topicStats.get(t) ?? { tried: 0, solved: 0, open: [] };
      s.tried++;
      if (solved(p.id)) s.solved++;
      else s.open.push(p);
      topicStats.set(t, s);
    }
  }
  const weak = [...topicStats.entries()]
    .filter(([, s]) => s.solved < s.tried)
    .sort((a, b) => b[1].tried - b[1].solved - (a[1].tried - a[1].solved) || a[1].solved / a[1].tried - b[1].solved / b[1].tried)
    .slice(0, 6);
  const strong = [...topicStats.entries()]
    .filter(([, s]) => s.solved === s.tried && s.tried >= 2)
    .sort((a, b) => b[1].solved - a[1].solved)
    .slice(0, 8);

  const byType = Object.entries(typeNames).map(([type, name]) => {
    const qs = questions.filter((q) => q.type === type);
    const seen = qs.filter((q) => reading[q.id]);
    return { type, name, total: qs.length, seen: seen.length, right: seen.filter((q) => reading[q.id].lastRight).length };
  });
  const weakestType = byType.filter((t) => t.seen >= 3).sort((a, b) => a.right / a.seen - b.right / b.seen)[0];

  // ---- the notebook ----
  const byId = new Map(problems.map((p) => [p.id, p]));
  const notebook = Object.entries(progress.reviews ?? {})
    .map(([id, item]) => ({ p: byId.get(id), item }))
    .filter((x): x is { p: ReportProblem; item: ReviewItem } => x.p !== undefined)
    .sort((a, b) => a.item.due - b.item.due);
  const dueNow = notebook.filter((x) => x.item.due <= now);
  const later = notebook.filter((x) => x.item.due > now);

  function redo(p: ReportProblem) {
    if (!window.confirm(`要清空「${p.title}」之前寫的程式，從頭重寫嗎？`)) return;
    clearCode(p.id);
    window.location.href = p.href;
  }

  function download() {
    const file = exportAll();
    const blob = new Blob([JSON.stringify(file)], { type: 'application/json' });
    const a = document.createElement('a');
    const d = new Date();
    a.href = URL.createObjectURL(blob);
    a.download = `apcs-progress-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMessage('已下載進度檔。到另一台裝置打開這一頁，按「匯入進度檔」選這個檔案就可以接著用。');
  }

  async function upload(file: File) {
    try {
      const text = await file.text();
      if (!window.confirm('匯入會用檔案裡的進度取代這個瀏覽器目前的進度，確定要匯入嗎？')) return;
      const r = importAll(text);
      setMessage(`已匯入：讀完的課 ${r.lessons} 課、作答紀錄 ${r.problems} 題。`);
    } catch (e) {
      setMessage(`沒有匯入：${(e as Error).message}。請選擇從本站下載的進度檔。`);
    } finally {
      if (fileInput.current) fileInput.current.value = '';
    }
  }

  const latestImpl = implExams[0];
  const latestReading = readingExams[0];
  const roughReading = answered.length >= 20 ? readingGrade(pct(lastRight, answered.length)) : undefined;

  return (
    <div className="report">
      {nothingYet && (
        <p className="notice">
          這個瀏覽器還沒有任何紀錄。先到<a href={links.home}>學習路線</a>選好起點，讀一課、做一題，這裡就會開始記錄。換了裝置的話，可以用最下面的「匯入進度檔」把舊的紀錄搬過來。
        </p>
      )}

      <section aria-labelledby="r-overview">
        <h2 id="r-overview">概況</h2>
        <div className="report-cards">
          <div className="report-card">
            <p className="report-label">教學</p>
            <p className="report-num">
              <b>{lessonsDone}</b> / {lessons.length} 課
            </p>
            <Bar value={lessonsDone} max={lessons.length} label="讀完的課" />
          </div>
          <div className="report-card">
            <p className="report-label">解出的題目</p>
            <p className="report-num">
              <b>{solvedAll.length}</b> / {problems.length} 題
            </p>
            <Bar value={solvedAll.length} max={problems.length} label="解出的題目" />
            <p className="report-note">送出過 {tried.length} 題</p>
          </div>
          <div className="report-card">
            <p className="report-label">程式實作模擬考</p>
            {latestImpl ? (
              <>
                <p className="report-num">
                  <b>{latestImpl.grade}</b> 級分
                </p>
                <p className="report-note">
                  最近一次：{latestImpl.title}，{latestImpl.score} / 300 分（{dateText(latestImpl.at)}）
                </p>
              </>
            ) : (
              <p className="report-note">
                還沒考過。<a href={links.exam}>考一次模擬考</a>，就能估計級分。
              </p>
            )}
          </div>
          <div className="report-card">
            <p className="report-label">程式識讀</p>
            {latestReading ? (
              <>
                <p className="report-num">
                  <b>{latestReading.grade}</b> 級分
                </p>
                <p className="report-note">
                  最近一次模擬考 {latestReading.score} / 100 分（{dateText(latestReading.at)}）
                </p>
              </>
            ) : (
              <>
                <p className="report-num">
                  答對 <b>{pct(lastRight, answered.length)}</b>%
                </p>
                <p className="report-note">
                  練習過 {answered.length} / {questions.length} 題
                  {roughReading !== undefined && `，粗估約 ${roughReading} 級分`}。<a href={links.readingExam}>模擬考</a>比較準。
                </p>
              </>
            )}
          </div>
        </div>
        <h3>每天的練習</h3>
        <ActivityCalendar activity={progress.activity ?? {}} />
      </section>

      <section aria-labelledby="r-levels">
        <h2 id="r-levels">各題本的進度</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">題本</th>
                <th scope="col">讀完的課</th>
                <th scope="col">解出的題目</th>
                <th scope="col">模擬考最高</th>
              </tr>
            </thead>
            <tbody>
              {LEVELS.map((l) => {
                const ls = lessons.filter((x) => x.level === l.id);
                const ps = problems.filter((x) => x.level === l.id);
                const done = ls.filter((x) => progress.lessons[x.id]).length;
                const ok = ps.filter((x) => solved(x.id)).length;
                const best = implExams.filter((e) => e.level === l.id).sort((a, b) => b.score - a.score)[0];
                return (
                  <tr key={l.id}>
                    <th scope="row">
                      <span className="tab">{l.booklet}</span>
                    </th>
                    <td>
                      {done} / {ls.length} <Bar value={done} max={ls.length} label={`${l.booklet}讀完的課`} />
                    </td>
                    <td>
                      {ok} / {ps.length} <Bar value={ok} max={ps.length} label={`${l.booklet}解出的題目`} />
                    </td>
                    <td>{best ? `${best.score} 分（${best.grade} 級分）` : '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="r-weak">
        <h2 id="r-weak">弱點分析</h2>
        {tried.length === 0 ? (
          <p className="report-note">送出過題目之後，這裡會整理出你在哪些主題比較容易卡住。</p>
        ) : weak.length === 0 ? (
          <p className="report-note">送出過的題目全部都解出來了，目前沒有明顯的弱點。可以往更難的題本前進，或考一次模擬考。</p>
        ) : (
          <ul className="report-list">
            {weak.map(([topic, s]) => {
              const lesson = topicLessons[topic];
              const retry = s.open[0];
              return (
                <li key={topic}>
                  <p>
                    <b>{topic}</b>：送出過 {s.tried} 題，解出 {s.solved} 題
                  </p>
                  <p className="report-note">
                    {lesson && (
                      <>
                        複習<a href={lesson.href}>「{lesson.title}」</a>，
                      </>
                    )}
                    再試一次<a href={retry.href}>「{retry.title}」</a>。
                  </p>
                </li>
              );
            })}
          </ul>
        )}
        {strong.length > 0 && (
          <p className="report-note">
            比較穩的主題：{strong.map(([t, s]) => `${t}（${s.solved} 題全對）`).join('、')}
          </p>
        )}

        <h3>程式識讀的題型</h3>
        {answered.length === 0 ? (
          <p className="report-note">
            還沒練習過。<a href={links.reading}>程式識讀練習</a>有五種題型，對應官方的命題方式。
          </p>
        ) : (
          <>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">題型</th>
                    <th scope="col">練習過</th>
                    <th scope="col">最近一次答對</th>
                  </tr>
                </thead>
                <tbody>
                  {byType.map((t) => (
                    <tr key={t.type}>
                      <th scope="row">
                        <a href={`${links.reading}?type=${t.type}`}>{t.name}</a>
                      </th>
                      <td>
                        {t.seen} / {t.total}
                      </td>
                      <td>
                        {t.seen === 0 ? '—' : `${t.right} 題（${pct(t.right, t.seen)}%）`} {t.seen > 0 && <Bar value={t.right} max={t.seen} label={`${t.name}答對`} />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {weakestType && pct(weakestType.right, weakestType.seen) < 80 && (
              <p className="report-note">
                答對率最低的是「{weakestType.name}」，可以<a href={`${links.reading}?type=${weakestType.type}`}>專門練這一種</a>。
              </p>
            )}
          </>
        )}
      </section>

      <section aria-labelledby="r-notebook">
        <h2 id="r-notebook">錯題本</h2>
        <p className="report-note">
          送出後沒拿到滿分，或是還沒解出來就打開了題解的題目，會自動放進這裡。{FIRST_REDO_DAYS} 天後提醒你從頭重寫一次；
          {`重寫拿到滿分，${SECOND_REDO_DAYS} 天後再寫最後一次，就會從錯題本移除。`}
          答錯的程式識讀題和課後小測驗，在<a href={links.review}>每日複習</a>。
        </p>
        {notebook.length === 0 ? (
          <p className="report-note">目前是空的。</p>
        ) : (
          <>
            <h3>該重做了（{dueNow.length}）</h3>
            {dueNow.length === 0 ? (
              <p className="report-note">今天沒有要重做的題目。</p>
            ) : (
              <NotebookList items={dueNow} now={now} onRedo={redo} />
            )}
            {later.length > 0 && (
              <>
                <h3>之後要重做（{later.length}）</h3>
                <NotebookList items={later} now={now} onRedo={redo} />
              </>
            )}
          </>
        )}
      </section>

      {exams.length > 0 && (
        <section aria-labelledby="r-exams">
          <h2 id="r-exams">模擬考紀錄</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">日期</th>
                  <th scope="col">考試</th>
                  <th scope="col" className="num">
                    分數
                  </th>
                  <th scope="col">級分</th>
                </tr>
              </thead>
              <tbody>
                {exams.slice(0, 20).map((e: ExamRecord) => (
                  <tr key={`${e.kind}-${e.at}`}>
                    <td>{dateText(e.at)}</td>
                    <td>
                      {e.kind === 'impl' ? '程式實作' : '程式識讀'}・{e.title}
                    </td>
                    <td className="num">
                      {e.score} / {e.max}
                    </td>
                    <td>
                      {e.grade} 級分 <small>{GRADE_MEANING[e.grade]}</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section aria-labelledby="r-file" className="no-print">
        <h2 id="r-file">進度檔</h2>
        <p className="report-note">
          進度只存在這個瀏覽器裡。換裝置或換瀏覽器時，先下載進度檔，再到新的地方匯入；寫到一半的程式也會一起搬過去。要給家長或老師看，直接列印這一頁就好。
        </p>
        <div className="exam-start">
          <button type="button" className="btn btn-primary" onClick={download}>
            下載進度檔
          </button>
          <button type="button" className="btn" onClick={() => fileInput.current?.click()}>
            匯入進度檔
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => window.print()}>
            列印這一頁
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
            }}
          />
        </div>
        {message && (
          <p className="notice" role="status">
            {message}
          </p>
        )}
      </section>
    </div>
  );
}

function NotebookList({ items, now, onRedo }: { items: { p: ReportProblem; item: ReviewItem }[]; now: number; onRedo: (p: ReportProblem) => void }) {
  return (
    <ul className="report-list">
      {items.map(({ p, item }) => (
        <li key={p.id} className="notebook-row">
          <div>
            <p>
              <a href={p.href}>{p.title}</a> <small>{p.source}</small>
            </p>
            <p className="report-note">
              {item.reason === 'peeked' ? '看過題解' : '沒有拿到滿分'} · {item.step === 0 ? '第一次重做' : '最後一次重做'} · {dueText(item.due, now)}
            </p>
          </div>
          <div className="notebook-actions no-print">
            <button type="button" className="btn" onClick={() => onRedo(p)}>
              清空重寫
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => removeReview(p.id)}>
              移出
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
