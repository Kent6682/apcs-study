// 讀書計畫: pick an exam day, and the lessons and problems left on the route are
// spread over the weeks before it. The last two weeks are kept for mock exams
// and review. A week's list is fixed from its Monday, so finishing an item ticks
// it off instead of pulling the next one in.
import { EXAM_DATES, examDateText, examDay } from '../data/examDates.ts';
import type { LevelId } from '../lib/levels.ts';
import { setExamDate, useProgress } from '../lib/progress.ts';
import type { PlanLesson, PlanProblem } from './PathPlanner.tsx';

interface Props {
  lessons: PlanLesson[];
  problems: PlanProblem[];
  path: LevelId[];
  links: { review: string; exam: string; readingExam: string; strategy: string; notebook: string };
}

const DAY = 24 * 60 * 60 * 1000;
/** Days before the exam kept for mock exams and review. */
const REVIEW_DAYS = 14;
/** A rough time for one problem: reading, writing, fixing. */
const PROBLEM_MINUTES = 45;

const startOfDay = (t: number) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

const mondayOf = (t: number) => {
  const d = new Date(startOfDay(t));
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
};

export default function StudyPlan({ lessons, problems, path, links }: Props) {
  const progress = useProgress();
  const now = Date.now();
  const today = startOfDay(now);
  const upcoming = EXAM_DATES.filter((d) => examDay(d) >= today);
  const stored = progress.examDate;
  const exam = stored && examDay(stored) >= today ? stored : undefined;
  const passed = stored && !exam ? stored : undefined;

  const picker = (
    <label className="plan-pick">
      <span>考試日期</span>
      <select value={exam ?? ''} onChange={(e) => setExamDate(e.target.value || null)}>
        <option value="">還沒決定</option>
        {upcoming.map((d) => (
          <option key={d} value={d}>
            {examDateText(d)}
          </option>
        ))}
      </select>
    </label>
  );

  if (!exam) {
    return (
      <section className="plan" aria-labelledby="plan-h">
        <div className="plan-head">
          <h2 id="plan-h">讀書計畫</h2>
          {picker}
        </div>
        <p className="plan-note">
          {passed ? `上次選的 ${examDateText(passed)} 已經過了。` : ''}
          {upcoming.length > 0 ? '選一個考試日期，這裡會把路線上還沒完成的課和題目平均分到考前的每一週，排出這一週要做的事。' : '目前沒有已公布的考試日期，請看考試資訊頁的官方連結。'}
        </p>
      </section>
    );
  }

  const examAt = examDay(exam);
  const days = Math.round((examAt - today) / DAY);
  const inPath = (l: { level: LevelId }) => path.includes(l.level);
  const weekStart = mondayOf(now);

  const pathLessons = lessons.filter((l) => inPath(l) && l.href);
  const pathProblems = problems.filter(inPath);
  const lessonRec = (id: string) => progress.lessons[id];
  const solvedAt = (id: string) => ((progress.problems[id]?.best ?? 0) >= 100 ? (progress.problems[id]?.solvedAt ?? progress.problems[id]?.lastAt ?? 0) : undefined);

  const leftL = pathLessons.filter((l) => !lessonRec(l.id));
  const leftP = pathProblems.filter((p) => solvedAt(p.id) === undefined);
  // Done since Monday (lessons marked known by a test do not count as work this week).
  const weekDoneL = pathLessons.filter((l) => {
    const r = lessonRec(l.id);
    return r && !r.known && r.doneAt >= weekStart;
  });
  const weekDoneP = pathProblems.filter((p) => (solvedAt(p.id) ?? 0) >= weekStart);

  const review = days <= REVIEW_DAYS;
  const weeks = Math.max(1, Math.ceil((examAt - REVIEW_DAYS * DAY - weekStart) / (7 * DAY)));
  const quotaL = Math.ceil((leftL.length + weekDoneL.length) / weeks);
  const quotaP = Math.ceil((leftP.length + weekDoneP.length) / weeks);
  const minutes = [...leftL, ...weekDoneL].reduce((s, l) => s + (l.minutes ?? 30), 0) + (leftP.length + weekDoneP.length) * PROBLEM_MINUTES;
  const hours = Math.max(1, Math.round(minutes / weeks / 60));

  const weekLessons = [...weekDoneL.map((l) => ({ l, done: true })), ...leftL.slice(0, Math.max(0, quotaL - weekDoneL.length)).map((l) => ({ l, done: false }))];
  const weekProblems = [...weekDoneP.map((p) => ({ p, done: true })), ...leftP.slice(0, Math.max(0, quotaP - weekDoneP.length)).map((p) => ({ p, done: false }))];
  const weekDone = weekLessons.every((x) => x.done) && weekProblems.every((x) => x.done);
  const allDone = leftL.length === 0 && leftP.length === 0;

  return (
    <section className="plan" aria-labelledby="plan-h">
      <div className="plan-head">
        <h2 id="plan-h">讀書計畫</h2>
        {picker}
      </div>

      <p className="plan-count">
        {days === 0 ? (
          <>
            <b>今天</b>考試
          </>
        ) : (
          <>
            還有 <b>{days}</b> 天
          </>
        )}
        <span>{examDateText(exam)}</span>
      </p>

      {review ? (
        <div className="plan-body">
          <p>最後兩週不要再讀新的課。把時間留給下面這幾件事：</p>
          <ul className="plan-checklist">
            <li>
              考一次<a href={links.exam}>程式實作模擬考</a>和一次<a href={links.readingExam}>程式識讀模擬考</a>，照考試的時間做。
            </li>
            <li>
              每天做<a href={links.review}>每日複習</a>，重做<a href={links.notebook}>錯題本</a>裡到期的題目。
            </li>
            <li>
              讀一遍<a href={links.strategy}>考場策略</a>，想好 120 分鐘怎麼分配。
            </li>
          </ul>
          {!allDone && (
            <p className="plan-note">
              路線上還有 {leftL.length} 課、{leftP.length} 題沒完成。不用全部補完，挑我的進度裡弱點分析排在前面的主題做。
            </p>
          )}
        </div>
      ) : allDone ? (
        <p className="plan-note">
          路線上的課和題目都完成了。剩下的時間做<a href={links.exam}>模擬考</a>和<a href={links.review}>每日複習</a>，或把目標往上調一級。
        </p>
      ) : (
        <div className="plan-body">
          <p>
            扣掉最後兩週留給模擬考和複習，還有 {weeks} 週。路線上還有 {leftL.length} 課、{leftP.length} 題，平均每週：
          </p>
          <div className="plan-pace">
            <p>
              <b>{quotaL}</b> 課
            </p>
            <p>
              <b>{quotaP}</b> 題
            </p>
            <p>
              約 <b>{hours}</b> 小時
            </p>
          </div>
          {hours > 14 && <p className="notice">每週要超過 14 小時，時間可能不夠。可以改選晚一點的考試，或先把目標定低一級。</p>}

          <h3>這一週{weekDone ? '：完成了' : ''}</h3>
          <div className="route-cols">
            <div>
            <h4>讀這幾課</h4>
            {weekLessons.length === 0 ? (
              <p className="route-empty">路線上的課都讀完了。</p>
            ) : (
            <ol className="route-list" aria-label="這一週要讀的課">
              {weekLessons.map(({ l, done }) => (
                <li key={l.id} className={done ? 'is-done' : ''}>
                  <a href={l.href!}>{l.title}</a>
                  <small>{done ? '已讀完' : `約 ${l.minutes ?? 30} 分鐘`}</small>
                </li>
              ))}
            </ol>
            )}
            </div>
            <div>
            <h4>做這幾題</h4>
            {weekProblems.length === 0 ? (
              <p className="route-empty">路線上的題目都解出來了。</p>
            ) : (
            <ol className="route-list" aria-label="這一週要做的題目">
              {weekProblems.map(({ p, done }) => (
                <li key={p.id} className={done ? 'is-done' : ''}>
                  <a href={p.href}>{p.title}</a>
                  <small>{done ? '100 分' : p.source}</small>
                </li>
              ))}
            </ol>
            )}
            </div>
          </div>
          {weekDone && <p className="plan-note">這一週的份量做完了。多出來的時間可以往下做，或做每日複習。下週一會排出新的清單。</p>}
        </div>
      )}
    </section>
  );
}
