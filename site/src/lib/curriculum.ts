import type { LevelId } from './levels.ts';

// The full lesson plan. A lesson is online once a file with the same id exists
// in src/content/lessons; the rest are listed so the roadmap shows what is
// coming without pretending it is there.
export interface PlannedLesson {
  id: string;
  level: LevelId;
  title: string;
}

export const CURRICULUM: PlannedLesson[] = [
  { id: 'a/01-hello', level: 'A', title: '第一支程式與輸出' },
  { id: 'a/02-variables', level: 'A', title: '變數、輸入與算術' },
  { id: 'a/03-if', level: 'A', title: '條件判斷' },
  { id: 'a/04-loops', level: 'A', title: '迴圈' },
  { id: 'a/05-nested-loops', level: 'A', title: '巢狀迴圈' },
  { id: 'a/06-integer-traps', level: 'A', title: '整數運算的陷阱：除法、餘數、溢位' },
  { id: 'a/07-bitwise', level: 'A', title: '邏輯運算與位元運算' },

  { id: 'b/01-arrays', level: 'B', title: '一維陣列' },
  { id: 'b/02-2d-arrays', level: 'B', title: '二維陣列' },
  { id: 'b/03-chars', level: 'B', title: '字元與 ASCII' },
  { id: 'b/04-strings', level: 'B', title: '字串 string' },
  { id: 'b/05-vector', level: 'B', title: 'vector 與常用函式' },
  { id: 'b/06-simulation', level: 'B', title: '拆解流程模擬題' },
  { id: 'b/07-sort', level: 'B', title: '排序 sort' },

  { id: 'c/01-functions', level: 'C', title: '函式' },
  { id: 'c/02-recursion', level: 'C', title: '遞迴' },
  { id: 'c/03-stack', level: 'C', title: '堆疊 stack' },
  { id: 'c/04-queue-bfs', level: 'C', title: '佇列 queue 與 BFS' },
  { id: 'c/05-grid', level: 'C', title: '網格走訪' },
  { id: 'c/06-dfs', level: 'C', title: 'DFS' },
  { id: 'c/07-enumeration', level: 'C', title: '枚舉' },
  { id: 'c/08-binary-search', level: 'C', title: '二分搜' },
  { id: 'c/09-binary-tree', level: 'C', title: '二元樹' },

  { id: 'd/01-complexity', level: 'D', title: '複雜度分析' },
  { id: 'd/02-greedy', level: 'D', title: '貪心' },
  { id: 'd/03-prefix-sum', level: 'D', title: '前綴和與差分' },
  { id: 'd/04-dp-intro', level: 'D', title: '動態規劃入門' },
  { id: 'd/05-dp-classic', level: 'D', title: '背包與最長遞增子序列' },
  { id: 'd/06-trees', level: 'D', title: '樹的走訪與樹上 DP' },
  { id: 'd/07-graphs', level: 'D', title: '圖與最短路' },
  { id: 'd/08-divide-conquer', level: 'D', title: '分治' },
  { id: 'd/09-dsu-heap', level: 'D', title: '並查集與優先佇列' },
];
