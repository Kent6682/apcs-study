// The last 20 weeks, one square per day, darker for more things done that day
// (a lesson read, a submission, a question answered). Weeks are columns from
// Monday to Sunday, like a wall calendar turned on its side.
import { dayKey } from '../lib/progress.ts';

const WEEKS = 20;
const DAY = 24 * 60 * 60 * 1000;

const level = (n: number) => (n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4);

function streaks(activity: Record<string, number>, today: Date): { current: number; longest: number } {
  const keys = Object.keys(activity)
    .filter((k) => activity[k] > 0)
    .sort();
  let longest = 0;
  let run = 0;
  let prev: number | null = null;
  for (const k of keys) {
    const [y, m, d] = k.split('-').map(Number);
    const t = new Date(y, m - 1, d).getTime();
    run = prev !== null && Math.round((t - prev) / DAY) === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = t;
  }
  // The current run may end today or yesterday (today is not over yet).
  let current = 0;
  const d = new Date(today);
  if (!activity[dayKey(d.getTime())]) d.setDate(d.getDate() - 1);
  while (activity[dayKey(d.getTime())]) {
    current++;
    d.setDate(d.getDate() - 1);
  }
  return { current, longest };
}

export default function ActivityCalendar({ activity }: { activity: Record<string, number> }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - (WEEKS - 1) * 7);

  const days: { key: string; n: number; future: boolean; label: string }[] = [];
  for (let i = 0; i < WEEKS * 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = dayKey(d.getTime());
    const n = activity[key] ?? 0;
    days.push({ key, n, future: d > today, label: `${d.getMonth() + 1}/${d.getDate()}：${n === 0 ? '沒有紀錄' : `${n} 件`}` });
  }
  const active = days.filter((d) => d.n > 0).length;
  const { current, longest } = streaks(activity, today);
  const summary = `過去 ${WEEKS} 週有 ${active} 天有練習。目前連續 ${current} 天，最長連續 ${longest} 天。`;

  return (
    <div className="cal">
      <div className="cal-grid" role="img" aria-label={summary}>
        <span className="cal-wd" style={{ gridRow: 1 }} aria-hidden="true">
          一
        </span>
        <span className="cal-wd" style={{ gridRow: 3 }} aria-hidden="true">
          三
        </span>
        <span className="cal-wd" style={{ gridRow: 5 }} aria-hidden="true">
          五
        </span>
        <span className="cal-wd" style={{ gridRow: 7 }} aria-hidden="true">
          日
        </span>
        {days.map((d, i) => (
          <span
            key={d.key}
            className={`cal-day l${level(d.n)}${d.future ? ' is-future' : ''}${d.key === dayKey(today.getTime()) ? ' is-today' : ''}`}
            style={{ gridColumn: Math.floor(i / 7) + 2, gridRow: (i % 7) + 1 }}
            title={d.future ? undefined : d.label}
          />
        ))}
      </div>
      <div className="cal-foot">
        <p className="report-note">{summary}</p>
        <p className="cal-legend" aria-hidden="true">
          少 <span className="cal-day l0" /> <span className="cal-day l1" /> <span className="cal-day l2" /> <span className="cal-day l3" /> <span className="cal-day l4" /> 多
        </p>
      </div>
    </div>
  );
}
