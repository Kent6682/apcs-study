// The site's four levels are the four official 程式實作 booklets. Passing a
// booklet (150+ of 300) earns the grade listed here.

export type LevelId = 'A' | 'B' | 'C' | 'D';
export type StartId = 'zero' | 'other' | 'cpp' | 'kid';
export type Grade = 2 | 3 | 4 | 5;

export interface Level {
  id: LevelId;
  booklet: string;
  grade: Grade;
  focus: string;
  topics: string[];
}

export const LEVELS: Level[] = [
  { id: 'A', booklet: '初級', grade: 2, focus: '基礎程式設計', topics: ['輸入與輸出', '算術、邏輯、位元運算', '條件判斷', '迴圈'] },
  { id: 'B', booklet: '中級', grade: 3, focus: '陣列與字串', topics: ['陣列', '字元', '字串', '流程模擬'] },
  { id: 'C', booklet: '中高級', grade: 4, focus: '基礎資料結構', topics: ['函式與遞迴', '堆疊與佇列', '二元樹與網格', '枚舉', '二分搜', 'DFS'] },
  { id: 'D', booklet: '高級', grade: 5, focus: '基礎演算法', topics: ['樹與圖', '動態規劃', '分治', '貪心', '複雜度分析'] },
];

export const levelById = (id: LevelId): Level => LEVELS.find((l) => l.id === id)!;

export interface Start {
  id: StartId;
  label: string;
  from: LevelId;
  note: string;
}

export const STARTS: Start[] = [
  { id: 'zero', label: '沒寫過程式', from: 'A', note: '從 A 級第一課開始，一課一課往下讀。' },
  { id: 'other', label: '會其他語言', from: 'A', note: 'A 級的觀念你已經會了。快速看過 C++ 的寫法、做完課後練習，就可以往下。' },
  { id: 'cpp', label: '會 C++ 基礎', from: 'B', note: '從 B 級開始。A 級的題目可以拿來暖身。' },
  { id: 'kid', label: '孩子或學生要用', from: 'A', note: '從 A 級第一課開始。每一課都有可以直接執行的範例，適合一起動手試。' },
];

export const GRADES: Grade[] = [2, 3, 4, 5];

export interface Profile {
  start: StartId;
  target: Grade;
}

export const DEFAULT_PROFILE: Profile = { start: 'zero', target: 3 };

/** Levels to study, in order, for a starting point and a target grade. */
export function levelsFor(profile: Profile): Level[] {
  const last = LEVELS.findIndex((l) => l.grade === profile.target);
  const startLevel = STARTS.find((s) => s.id === profile.start)!.from;
  const first = Math.min(LEVELS.findIndex((l) => l.id === startLevel), last);
  return LEVELS.slice(first, last + 1);
}

/** Grade a learner is assumed to hold before starting a level (A starts from 1). */
export const gradeBefore = (id: LevelId): number => levelById(id).grade - 1;

// Official grade tables (apcs.csie.ntnu.edu.tw, 成績說明, checked 2026-11-30).

/** 程式實作: 300 points on the chosen booklet. */
export function implGrade(level: LevelId, score: number): Grade | 1 {
  const top = levelById(level).grade;
  if (score >= 150) return top;
  if (score >= 100 && level !== 'A') return (top - 1) as Grade;
  return 1;
}

/** 程式識讀: 100 points. */
export function readingGrade(score: number): Grade | 1 {
  if (score >= 90) return 5;
  if (score >= 70) return 4;
  if (score >= 50) return 3;
  if (score >= 30) return 2;
  return 1;
}

/** What each grade says about the test taker, in the official words. */
export const GRADE_MEANING: Record<number, string> = {
  5: '具備基礎演算法程序運用能力',
  4: '具備基礎資料結構運用能力',
  3: '具備序列型資料結構運用能力',
  2: '具備基礎程式設計能力',
  1: '尚未具備基礎程式設計能力',
};
