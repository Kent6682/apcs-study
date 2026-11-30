import { useEffect, useRef, useState } from 'react';
import ReadingCard, { LETTERS, useQuestions } from './ReadingCard.tsx';
import type { ClientQuestion } from './ReadingCard.tsx';
import { GRADE_MEANING, readingGrade } from '../lib/levels.ts';
import { recordExam, recordReading } from '../lib/progress.ts';

// A 程式識讀 mock exam: 30 single-choice questions in 90 minutes, as in the
// real test. The answers are kept in localStorage while the exam runs.

interface Props {
  /** The shared question bank (reading-data.json). */
  dataUrl: string;
  typeNames: Record<string, string>;
  progressHref: string;
  practiceHref: string;
}

type ExamProps = Omit<Props, 'dataUrl'> & { questions: ClientQuestion[] };

interface ExamState {
  v: 1;
  ids: string[];
  answers: (number | null)[];
  startedAt: number;
  endsAt: number;
  finishedAt?: number;
}

const KEY = 'apcs:exam:reading';
const COUNT = 30;
const DURATION = 90 * 60 * 1000;

function load(): ExamState | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return s && s.v === 1 && Array.isArray(s.ids) ? (s as ExamState) : null;
  } catch {
    return null;
  }
}

function save(s: ExamState | null): void {
  try {
    if (s) localStorage.setItem(KEY, JSON.stringify(s));
    else localStorage.removeItem(KEY);
  } catch {
    /* kept in this page only */
  }
}

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** 30 questions, as evenly spread over the five types as the bank allows. */
function pickPaper(questions: ClientQuestion[], types: string[]): string[] {
  const pools = types.map((t) => shuffle(questions.filter((q) => q.type === t)));
  const picked: ClientQuestion[] = [];
  for (let round = 0; picked.length < Math.min(COUNT, questions.length); round++) {
    for (const pool of pools) {
      if (round < pool.length && picked.length < COUNT) picked.push(pool[round]);
    }
  }
  return shuffle(picked).map((q) => q.id);
}

const scoreOf = (right: number, total: number) => Math.round((right * 100) / total);

function clock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export default function ReadingExam({ dataUrl, ...rest }: Props) {
  const { questions, failed } = useQuestions(dataUrl);
  if (failed) return <p className="notice">讀不到題目，請檢查網路後重新整理。</p>;
  if (!questions) return <p className="ws-busy">載入中…</p>;
  return <Exam questions={questions} {...rest} />;
}

function Exam({ questions, typeNames, progressHref, practiceHref }: ExamProps) {
  const [exam, setExam] = useState<ExamState | null>(null);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(Date.now());
  const finishing = useRef(false);
  const byId = new Map(questions.map((q) => [q.id, q]));

  useEffect(() => {
    setExam(load());
    setReady(true);
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const running = exam && !exam.finishedAt;
  useEffect(() => {
    if (running && now >= exam!.endsAt) finish();
  }, [now]);

  function update(next: ExamState | null) {
    save(next);
    setExam(next);
  }

  function start() {
    const t = Date.now();
    finishing.current = false;
    update({ v: 1, ids: pickPaper(questions, Object.keys(typeNames)), answers: Array(COUNT).fill(null), startedAt: t, endsAt: t + DURATION });
  }

  function answer(i: number, choice: number) {
    const cur = load();
    if (!cur || cur.finishedAt) return;
    const answers = [...cur.answers];
    answers[i] = choice;
    update({ ...cur, answers });
  }

  function finish() {
    if (finishing.current) return;
    finishing.current = true;
    const cur = load();
    if (!cur || cur.finishedAt) return;
    const at = Math.min(Date.now(), cur.endsAt);
    let right = 0;
    cur.ids.forEach((id, i) => {
      const q = byId.get(id);
      const a = cur.answers[i];
      if (!q) return;
      if (a === q.answer) right++;
      if (a !== null) recordReading(id, a === q.answer);
    });
    const score = scoreOf(right, cur.ids.length);
    recordExam({ kind: 'reading', title: '程式識讀模擬考', at, score, max: 100, grade: readingGrade(score) });
    update({ ...cur, finishedAt: at });
  }

  if (!ready) return <p className="ws-busy">載入中…</p>;

  if (!exam) {
    return (
      <div className="exam-setup">
        <div className="exam-start">
          <p>
            從 {questions.length} 題裡挑出 {COUNT} 題，五種題型各 6 題，限時 90 分鐘。作答時不會顯示對錯，交卷後才一起對答案、看詳解。中途重新整理或關掉分頁，作答紀錄還在，時間也會繼續走。
          </p>
          <button type="button" className="btn btn-primary" onClick={start}>
            開始考試
          </button>
        </div>
      </div>
    );
  }

  const qs = exam.ids.map((id) => byId.get(id)).filter((q): q is ClientQuestion => q !== undefined);
  const done = exam.answers.filter((a) => a !== null).length;

  if (exam.finishedAt) {
    const right = qs.filter((q, i) => exam.answers[i] === q.answer).length;
    const score = scoreOf(right, qs.length);
    const grade = readingGrade(score);
    const types = Object.entries(typeNames).map(([t, name]) => {
      const idx = qs.map((q, i) => (q.type === t ? i : -1)).filter((i) => i >= 0);
      return { name, total: idx.length, right: idx.filter((i) => exam.answers[i] === qs[i].answer).length };
    });
    return (
      <div className="exam-result">
        <div className="exam-score">
          <p className="exam-score-label">
            程式識讀模擬考 · 答對 {right} / {qs.length} 題 · 用了 {Math.round((exam.finishedAt - exam.startedAt) / 60000)} 分鐘
          </p>
          <p className="exam-score-big">
            <b>{score}</b> / 100 分
          </p>
          <p className="exam-grade">
            換算 <span className="stamp">{grade} 級分</span> {GRADE_MEANING[grade]}
          </p>
          <p className="exam-bands">90 分以上 5 級分，70 到 89 分 4 級分，50 到 69 分 3 級分，30 到 49 分 2 級分，29 分以下 1 級分。本站以答對題數換算成 100 分制，正式考試的配分可能不同。</p>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">題型</th>
                <th scope="col" className="num">
                  答對
                </th>
              </tr>
            </thead>
            <tbody>
              {types.map((t) => (
                <tr key={t.name}>
                  <th scope="row">{t.name}</th>
                  <td className="num">
                    {t.right} / {t.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="exam-start">
          <button type="button" className="btn btn-primary" onClick={() => update(null)}>
            再考一次
          </button>
          <a className="btn" href={practiceHref}>
            回到練習
          </a>
          <a className="btn btn-quiet" href={progressHref}>
            看我的進度
          </a>
        </div>
        <h2>對答案</h2>
        <div className="rq-list">
          {qs.map((q, i) => (
            <ReadingCard key={q.id} q={q} label={`第 ${i + 1} 題`} typeName={typeNames[q.type]} selected={exam.answers[i]} onSelect={() => {}} reveal />
          ))}
        </div>
      </div>
    );
  }

  const left = exam.endsAt - now;
  return (
    <div className="exam-run">
      <div className="exam-bar" role="status">
        <div>
          <p className="exam-bar-title">程式識讀模擬考</p>
          <p className={left < 10 * 60 * 1000 ? 'exam-clock is-low' : 'exam-clock'}>剩下 {clock(left)}</p>
        </div>
        <p className="exam-total">
          已作答 <b>{done}</b> / {qs.length}
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => {
            const msg = done < qs.length ? `還有 ${qs.length - done} 題沒有作答，確定要交卷嗎？` : '確定要交卷嗎？';
            if (window.confirm(msg)) finish();
          }}
        >
          交卷
        </button>
      </div>
      <nav className="rq-nav" aria-label="題號">
        {qs.map((q, i) => (
          <a key={q.id} href={`#q-${q.id}`} className={`rq-dot${exam.answers[i] !== null ? ' is-done' : ''}`} aria-label={`第 ${i + 1} 題${exam.answers[i] !== null ? `，已選 ${LETTERS[exam.answers[i]!]}` : '，還沒作答'}`}>
            {i + 1}
          </a>
        ))}
      </nav>
      <div className="rq-list">
        {qs.map((q, i) => (
          <ReadingCard key={q.id} q={q} label={`第 ${i + 1} 題`} typeName={typeNames[q.type]} selected={exam.answers[i]} onSelect={(c) => answer(i, c)} reveal={false} />
        ))}
      </div>
    </div>
  );
}
