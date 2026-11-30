import { useEffect, useRef, useState } from 'react';
import Workspace from './Workspace.tsx';
import { GRADE_MEANING, LEVELS, implGrade, levelById } from '../lib/levels.ts';
import type { LevelId } from '../lib/levels.ts';
import { clearCode, recordExam, useProgress } from '../lib/progress.ts';

// A 程式實作 mock exam: one booklet, three problems, 120 minutes. The exam in
// progress is kept in localStorage, so a reload (or closing the tab) does not
// lose it; the clock keeps running from the start time.

export interface ExamSet {
  key: string;
  label: string;
  level: LevelId;
  problems: string[];
  titles: string[];
}

export interface PoolProblem {
  id: string;
  title: string;
  level: LevelId;
}

interface Props {
  sets: ExamSet[];
  pool: PoolProblem[];
  /** Base URL of the per-problem JSON files (statement, samples, subtasks). */
  dataBase: string;
  problemBase: string;
  progressHref: string;
}

interface ExamState {
  v: 1;
  level: LevelId;
  title: string;
  problems: string[];
  titles: string[];
  startedAt: number;
  endsAt: number;
  best: Record<string, number>;
  finishedAt?: number;
}

interface ProblemData {
  id: string;
  title: string;
  timeLimit: number;
  html: string;
  samples: { input: string; output: string }[];
  subtasks: { points: number; desc: string }[];
  starter?: string;
  testsUrl: string;
}

const KEY = 'apcs:exam:impl';
const DURATION = 120 * 60 * 1000;
const examCodeKey = (id: string) => `exam-${id}`;

function loadExam(): ExamState | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return s && s.v === 1 && Array.isArray(s.problems) ? (s as ExamState) : null;
  } catch {
    return null;
  }
}

function saveExam(s: ExamState | null): void {
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
  } catch {
    /* the exam then lives only in this page */
  }
}

const total = (e: ExamState) => e.problems.reduce((n, id) => n + (e.best[id] ?? 0), 0);

function clock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/** The grade bands of one booklet, as a sentence. */
function bands(level: LevelId): string {
  const top = levelById(level).grade;
  if (level === 'A') return `150 分以上是 ${top} 級分，149 分以下是 1 級分。`;
  return `150 分以上是 ${top} 級分，100 到 149 分是 ${top - 1} 級分，99 分以下是 1 級分。`;
}

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export default function ExamRoom(props: Props) {
  const [exam, setExam] = useState<ExamState | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setExam(loadExam());
    setReady(true);
  }, []);

  /** Changes always start from the stored exam, so two quick updates cannot undo each other. */
  const patch = (f: (s: ExamState) => ExamState) => {
    const cur = loadExam();
    if (!cur) return;
    const next = f(cur);
    saveExam(next);
    setExam(next);
  };

  if (!ready) return <p className="ws-busy">載入中…</p>;
  if (!exam)
    return (
      <ExamSetup
        {...props}
        onStart={(s) => {
          saveExam(s);
          setExam(s);
        }}
      />
    );
  if (exam.finishedAt)
    return (
      <ExamResult
        exam={exam}
        problemBase={props.problemBase}
        progressHref={props.progressHref}
        onReset={() => {
          saveExam(null);
          setExam(null);
        }}
      />
    );
  return <ExamRunning exam={exam} dataBase={props.dataBase} patch={patch} />;
}

function ExamSetup({ sets, pool, onStart }: Props & { onStart: (s: ExamState) => void }) {
  const progress = useProgress();
  const target = progress.profile?.target;
  const [level, setLevel] = useState<LevelId>(LEVELS.find((l) => l.grade === target)?.id ?? 'B');
  const [paper, setPaper] = useState<string>('random');
  const papers = sets.filter((s) => s.level === level);
  const inLevel = pool.filter((p) => p.level === level);
  const chosen = papers.find((s) => s.key === paper);

  function start() {
    let problems: string[];
    let titles: string[];
    let title: string;
    if (chosen) {
      problems = chosen.problems;
      titles = chosen.titles;
      title = chosen.label;
    } else {
      // Unsolved problems first, so a random paper is mostly new to the learner.
      const solved = (id: string) => (progress.problems[id]?.best ?? 0) >= 100;
      const pick = [...shuffle(inLevel.filter((p) => !solved(p.id))), ...shuffle(inLevel.filter((p) => solved(p.id)))].slice(0, 3);
      problems = pick.map((p) => p.id);
      titles = pick.map((p) => p.title);
      title = `隨機組卷・${levelById(level).booklet}`;
    }
    problems.forEach((id) => clearCode(examCodeKey(id)));
    const now = Date.now();
    onStart({ v: 1, level, title, problems, titles, startedAt: now, endsAt: now + DURATION, best: {} });
  }

  return (
    <div className="exam-setup">
      <fieldset className="exam-field">
        <legend>選一個題本</legend>
        <div className="choices">
          {LEVELS.map((l) => (
            <label key={l.id} className="choice">
              <input
                type="radio"
                name="booklet"
                checked={level === l.id}
                onChange={() => {
                  setLevel(l.id);
                  setPaper('random');
                }}
              />
              <span>
                {l.booklet}
                <small>通過是 {l.grade} 級分</small>
              </span>
            </label>
          ))}
        </div>
        <p className="exam-bands">{bands(level)}</p>
      </fieldset>

      <fieldset className="exam-field">
        <legend>選一份考卷</legend>
        <div className="exam-papers">
          <label className="exam-paper">
            <input type="radio" name="paper" checked={paper === 'random'} onChange={() => setPaper('random')} />
            <span>
              <b>隨機組卷</b>
              <small>從 {inLevel.length} 題{levelById(level).booklet}程度的歷屆試題挑 3 題，優先挑你還沒解出來的。</small>
            </span>
          </label>
          {papers.map((s) => (
            <label key={s.key} className="exam-paper">
              <input type="radio" name="paper" checked={paper === s.key} onChange={() => setPaper(s.key)} />
              <span>
                <b>{s.label}的考卷</b>
                <small>{s.titles.join('、')}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="exam-start">
        <p>
          按下開始後就開始計時 120 分鐘。中途重新整理或關掉分頁，考試還會在，時間也會繼續走。每題可以送出很多次，以最高分計算。
        </p>
        <button type="button" className="btn btn-primary" onClick={start} disabled={!chosen && inLevel.length < 3}>
          開始考試
        </button>
      </div>
    </div>
  );
}

function ExamRunning({ exam, dataBase, patch }: { exam: ExamState; dataBase: string; patch: (f: (s: ExamState) => ExamState) => void }) {
  const [now, setNow] = useState(Date.now());
  const [tab, setTab] = useState(0);
  const [data, setData] = useState<Record<string, ProblemData | 'error'>>({});
  const finishing = useRef(false);

  function finish() {
    if (finishing.current) return;
    finishing.current = true;
    patch((s) => {
      if (s.finishedAt) return s;
      const at = Math.min(Date.now(), s.endsAt);
      const score = total(s);
      recordExam({ kind: 'impl', level: s.level, title: s.title, at, score, max: 300, grade: implGrade(s.level, score) });
      return { ...s, finishedAt: at };
    });
  }

  useEffect(() => {
    let alive = true;
    exam.problems.forEach((id) => {
      fetch(`${dataBase}${id}.json`)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((d: ProblemData) => alive && setData((m) => ({ ...m, [id]: d })))
        .catch(() => alive && setData((m) => ({ ...m, [id]: 'error' })));
    });
    return () => {
      alive = false;
    };
  }, [exam.problems.join('|')]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (now >= exam.endsAt) finish();
  }, [now]);

  const left = exam.endsAt - now;
  const score = total(exam);

  return (
    <div className="exam-run">
      <div className="exam-bar" role="status">
        <div>
          <p className="exam-bar-title">{exam.title}</p>
          <p className={left < 10 * 60 * 1000 ? 'exam-clock is-low' : 'exam-clock'}>剩下 {clock(left)}</p>
        </div>
        <p className="exam-total">
          目前 <b>{score}</b> / 300 分
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            if (window.confirm('確定要交卷嗎？交卷之後就不能再送出了。')) finish();
          }}
        >
          交卷
        </button>
      </div>

      <div className="filter exam-tabs" role="tablist" aria-label="三道題目">
        {exam.problems.map((id, i) => (
          <button key={id} type="button" role="tab" aria-selected={tab === i} className={tab === i ? 'is-on' : ''} onClick={() => setTab(i)}>
            第 {i + 1} 題 {exam.titles[i]}
            <small>{exam.best[id] !== undefined ? `${exam.best[id]} 分` : '未送出'}</small>
          </button>
        ))}
      </div>

      {exam.problems.map((id, i) => {
        const d = data[id];
        return (
          <section key={id} className="exam-panel" hidden={tab !== i} aria-label={`第 ${i + 1} 題`}>
            {d === undefined && <p className="ws-busy">正在載入題目…</p>}
            {d === 'error' && <p className="notice">讀不到這一題，請檢查網路後重新整理頁面。考試時間不會因此停止。</p>}
            {d && d !== 'error' && (
              <div className="problem">
                <div>
                  <h2 className="exam-q-title">
                    第 {i + 1} 題：{d.title}
                  </h2>
                  <article className="prose">
                    <div dangerouslySetInnerHTML={{ __html: d.html }} />
                    <h2>範例</h2>
                    <div className="samples">
                      {d.samples.map((s, k) => (
                        <div className="sample" key={k}>
                          <div>
                            <small>範例輸入 {k + 1}</small>
                            <pre>{s.input === '' ? '（沒有輸入）' : s.input}</pre>
                          </div>
                          <div>
                            <small>範例輸出 {k + 1}</small>
                            <pre>{s.output}</pre>
                          </div>
                        </div>
                      ))}
                    </div>
                    <h2>配分</h2>
                    <div className="table-scroll">
                      <table>
                        <thead>
                          <tr>
                            <th scope="col">子題</th>
                            <th scope="col">條件</th>
                            <th scope="col" className="num">
                              分數
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {d.subtasks.map((s, k) => (
                            <tr key={k}>
                              <td>{k + 1}</td>
                              <td>{s.desc}</td>
                              <td className="num">{s.points}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </article>
                </div>
                <Workspace
                  id={id}
                  codeKey={examCodeKey(id)}
                  samples={d.samples}
                  subtasks={d.subtasks}
                  timeLimit={d.timeLimit}
                  starter={d.starter}
                  testsUrl={d.testsUrl}
                  hideRecord
                  onJudged={(sc) => patch((s) => (s.finishedAt ? s : { ...s, best: { ...s.best, [id]: Math.max(s.best[id] ?? 0, sc) } }))}
                />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

function ExamResult({ exam, problemBase, progressHref, onReset }: { exam: ExamState; problemBase: string; progressHref: string; onReset: () => void }) {
  const score = total(exam);
  const grade = implGrade(exam.level, score);
  const used = Math.min(exam.finishedAt ?? exam.endsAt, exam.endsAt) - exam.startedAt;
  const booklet = levelById(exam.level).booklet;
  return (
    <div className="exam-result">
      <div className="exam-score">
        <p className="exam-score-label">
          {exam.title} · 用了 {Math.round(used / 60000)} 分鐘
        </p>
        <p className="exam-score-big">
          <b>{score}</b> / 300 分
        </p>
        <p className="exam-grade">
          換算 <span className="stamp">{grade} 級分</span> {GRADE_MEANING[grade]}
        </p>
        <p className="exam-bands">{booklet}題本：{bands(exam.level)}</p>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">題目</th>
              <th scope="col" className="num">
                分數
              </th>
            </tr>
          </thead>
          <tbody>
            {exam.problems.map((id, i) => (
              <tr key={id}>
                <th scope="row">
                  <a href={`${problemBase}${id}/`}>
                    第 {i + 1} 題 {exam.titles[i]}
                  </a>
                </th>
                <td className="num">{exam.best[id] ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        點題目可以回到題目頁看提示和題解。送出過、但沒拿到滿分的題目已經放進<a href={progressHref}>錯題本</a>，過幾天會提醒你重做一次。
      </p>
      <div className="exam-start">
        <button type="button" className="btn btn-primary" onClick={onReset}>
          再考一次
        </button>
        <a className="btn" href={progressHref}>
          看我的進度
        </a>
      </div>
    </div>
  );
}
