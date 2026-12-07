import { DEFAULT_PROFILE, GRADES, LEVELS, STARTS, gradeBefore, levelsFor } from '../lib/levels.ts';
import type { Grade, LevelId, Profile, StartId } from '../lib/levels.ts';
import { setProfile, useProgress } from '../lib/progress.ts';
import StudyPlan from './StudyPlan.tsx';

export interface PlanLesson {
  id: string;
  level: LevelId;
  title: string;
  href: string | null; // null: planned, not written yet
  minutes?: number;
}

export interface PlanProblem {
  id: string;
  level: LevelId;
  title: string;
  href: string;
  source: string;
}

interface Props {
  lessons: PlanLesson[];
  problems: PlanProblem[];
  /** Where the mistake notebook is, for the "due for a redo" reminder. */
  notebookHref: string;
  /** 每日複習, the C++ quick tour, the placement test, and what the study plan points to. */
  links: { review: string; tour: string; placement: string; exam: string; readingExam: string; strategy: string };
}

const pct = (grade: number) => `${(grade - 1) * 25}%`;

export default function PathPlanner({ lessons, problems, notebookHref, links }: Props) {
  const progress = useProgress();
  const profile: Profile = progress.profile ?? DEFAULT_PROFILE;
  const chosen = progress.profile !== undefined;
  const path = levelsFor(profile);
  const startGrade = gradeBefore(path[0].id);
  const start = STARTS.find((s) => s.id === profile.start)!;
  const inPath = (id: LevelId) => path.some((l) => l.id === id);

  const pick = (next: Partial<Profile>) => setProfile({ ...profile, ...next });

  const nextLesson = lessons.find((l) => inPath(l.level) && l.href && !progress.lessons[l.id]);
  const nextProblem = problems.find((p) => inPath(p.level) && (progress.problems[p.id]?.best ?? 0) < 100);
  const next = nextLesson ? { href: nextLesson.href!, label: `讀「${nextLesson.title}」` } : nextProblem ? { href: nextProblem.href, label: `做「${nextProblem.title}」` } : null;
  const now = Date.now();
  const due = Object.values(progress.reviews ?? {}).filter((r) => r.due <= now).length;
  const dueCards = Object.values(progress.cards ?? {}).filter((c) => c.due <= now).length;

  return (
    <div className="planner">
      <div className="planner-pick">
        <fieldset>
          <legend>你現在在哪裡？</legend>
          <div className="choices">
            {STARTS.map((s) => (
              <label key={s.id} className="choice">
                <input type="radio" name="start" checked={profile.start === s.id} onChange={() => pick({ start: s.id as StartId })} />
                <span>{s.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>程式實作想考到幾級分？</legend>
          <div className="choices">
            {GRADES.map((g) => (
              <label key={g} className="choice">
                <input type="radio" name="target" checked={profile.target === g} onChange={() => pick({ target: g as Grade })} />
                <span>
                  {g} 級分<small>{LEVELS.find((l) => l.grade === g)!.booklet}題本</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="ruler" role="img" aria-label={`級分尺：從 ${startGrade} 級分出發，目標 ${profile.target} 級分，要讀的題本是${path.map((l) => l.booklet).join('、')}`}>
        <div className="ruler-scale">
          <div className="ruler-path" style={{ left: pct(startGrade), width: `${(profile.target - startGrade) * 25}%` }} />
          {[1, 2, 3, 4, 5].map((g) => (
            <div key={g} className="ruler-tick" style={{ left: pct(g) }}>
              <span>{g}</span>
            </div>
          ))}
          <div className="ruler-mark ruler-start" style={{ left: pct(startGrade) }}>
            起點
          </div>
          <div className="ruler-mark ruler-target" style={{ left: pct(profile.target) }}>
            目標
          </div>
        </div>
        <div className="ruler-booklets">
          {LEVELS.map((l) => (
            <div key={l.id} className={inPath(l.id) ? 'booklet booklet-on' : 'booklet'}>
              <b>{l.booklet}</b>
              <span>{l.focus}</span>
            </div>
          ))}
        </div>
        <p className="ruler-caption">尺上的數字是級分。每通過一個題本（300 分拿到 150 分以上），就往右前進一格。</p>
      </div>

      <StudyPlan lessons={lessons} problems={problems} path={path.map((l) => l.id)} links={{ ...links, notebook: notebookHref }} />

      <section className="route" aria-label="你的學習路線">
        <div className="route-head">
          <h2>{chosen ? '你的路線' : '路線預覽'}</h2>
          <p>
            {start.note}
            {profile.start === 'other' && (
              <>
                {' '}
                先讀<a href={links.tour}>C++ 語法速覽</a>，通過最後的小測驗，初級的課就會標成已會。
              </>
            )}
            {profile.start === 'cpp' && (
              <>
                {' '}
                不確定從哪裡開始，可以先做<a href={links.placement}>分級測驗</a>。
              </>
            )}
            {!chosen && ' 上面兩個選項可以隨時改，選好之後這裡會記住。'}
          </p>
          {next && (
            <a className="btn btn-primary" href={next.href}>
              下一步：{next.label}
            </a>
          )}
          {dueCards > 0 && (
            <p className="notice">
              今天有 {dueCards} 題選擇題要複習，<a href={links.review}>去複習</a>。
            </p>
          )}
          {due > 0 && (
            <p className="notice">
              錯題本有 {due} 題到了該重做的時間，<a href={notebookHref}>去重做</a>。
            </p>
          )}
        </div>

        {path.map((level) => {
          const ls = lessons.filter((l) => l.level === level.id);
          const ps = problems.filter((p) => p.level === level.id);
          const ready = ls.filter((l) => l.href).length;
          return (
            <div key={level.id} className="route-level">
              <header>
                <h3>
                  <span className="tab">{level.booklet}</span>
                  {level.focus}
                </h3>
                <p>
                  通過後是 {level.grade} 級分 · {level.topics.join('、')}
                </p>
              </header>
              <div className="route-cols">
                <div>
                  <h4>
                    教學 <small>已上線 {ready} / {ls.length} 課</small>
                  </h4>
                  <ol className="route-list">
                    {ls.map((l) => {
                      const rec = progress.lessons[l.id];
                      const done = !!rec;
                      return (
                        <li key={l.id} className={done ? 'is-done' : l.href ? '' : 'is-planned'}>
                          {l.href ? <a href={l.href}>{l.title}</a> : <span>{l.title}</span>}
                          <small>{rec?.known ? '已會' : done ? '已讀完' : l.href ? `約 ${l.minutes} 分鐘` : '尚未上線'}</small>
                        </li>
                      );
                    })}
                  </ol>
                </div>
                <div>
                  <h4>
                    題目 <small>{ps.length} 題可在站內作答</small>
                  </h4>
                  {ps.length === 0 ? (
                    <p className="route-empty">這一級的題目還沒收錄。題庫頁的歷屆總表有每一題的 ZeroJudge 連結。</p>
                  ) : (
                    <ul className="route-list">
                      {ps.map((pr) => {
                        const best = progress.problems[pr.id]?.best;
                        return (
                          <li key={pr.id} className={best !== undefined && best >= 100 ? 'is-done' : ''}>
                            <a href={pr.href}>{pr.title}</a>
                            <small>{best !== undefined ? `${best} 分` : pr.source}</small>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
