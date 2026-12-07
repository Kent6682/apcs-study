// The next exam days the APCS site lists (checked 2026-11-30). Update when the
// official schedule adds more; past dates drop out of the picker on their own.
export const EXAM_DATES = ['2027-01-10', '2027-03-14', '2027-06-13', '2027-07-04'];

const WEEKDAYS = '日一二三四五六';

/** "2027 年 1 月 10 日（星期日）" */
export function examDateText(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const day = new Date(y, m - 1, d).getDay();
  return `${y} 年 ${m} 月 ${d} 日（星期${WEEKDAYS[day]}）`;
}

/** Local midnight of a "YYYY-MM-DD" date. */
export function examDay(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).getTime();
}
