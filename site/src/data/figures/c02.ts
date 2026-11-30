// 圖解 for 遞迴 (c/02-recursion).
import { callTree } from '../../lib/figures.ts';

export const fact = callTree('fact(4)：一層一層呼叫，再一層一層回傳', {
  root: 4,
  label: (n) => `fact(${n})`,
  calls: (n) => (n === 0 ? [] : [n - 1]),
  result: (n, got) => (n === 0 ? 1 : n * got[0]),
  callNote: (n) => (n === 0 ? '呼叫 fact(0)。' : `呼叫 fact(${n})：要先算出 fact(${n - 1})，fact(${n}) 停在這裡等它。`),
  returnNote: (n, v, got) => (n === 0 ? 'n == 0 是終止條件，直接回傳 1，開始一層一層往回算。' : `fact(${n - 1}) 回來了，fact(${n}) = ${n} × ${got[0]} = ${v}，回傳 ${v}。`),
});

export const fib = callTree('f(4) 的遞迴樹', {
  root: 4,
  label: (n) => `f(${n})`,
  calls: (n) => (n <= 1 ? [] : [n - 1, n - 2]),
  result: (n, got) => (n <= 1 ? n : got[0] + got[1]),
  callNote: (n) => (n <= 1 ? `呼叫 f(${n})。` : `呼叫 f(${n})：要先算 f(${n - 1})，再算 f(${n - 2})。`),
  returnNote: (n, v, got) => (n <= 1 ? `f(${n}) 是終止條件，直接回傳 ${v}。` : `f(${n}) = ${got[0]} + ${got[1]} = ${v}，回傳 ${v}。`),
  end: '仔細看，f(2) 被算了兩次，f(1) 被算了三次。',
});

const known = new Set<number>();
const memo = new Map<number, number>();
export const memoFib = callTree('記憶化：算過的直接拿出來（f(5)）', {
  root: 5,
  label: (n) => `f(${n})`,
  hit: (n) => n >= 2 && known.has(n),
  calls: (n) => (n <= 1 ? [] : [n - 1, n - 2]),
  result: (n, got) => {
    if (n <= 1) return n;
    if (known.has(n) && got.length === 0) return memo.get(n)!;
    known.add(n);
    memo.set(n, got[0] + got[1]);
    return memo.get(n)!;
  },
  callNote: (n) => (n <= 1 ? `呼叫 f(${n})。` : `呼叫 f(${n})：還沒算過，要往下算。`),
  returnNote: (n, v, got) => (n <= 1 ? `f(${n}) 直接回傳 ${v}。` : `f(${n}) = ${got[0]} + ${got[1]} = ${v}，記下來，回傳 ${v}。`),
  hitNote: (n, v) => `f(${n}) 之前算過了，直接拿出記下來的 ${v}，不用再往下呼叫。`,
  end: '一共只呼叫了 9 次。不用記憶化的話，f(5) 要呼叫 15 次。',
});

export const perm = callTree('回溯：列出 1 到 3 的所有排列', {
  root: [] as number[],
  label: (p) => (p.length ? p.join(' ') : '開始'),
  calls: (p) => (p.length === 3 ? [] : [1, 2, 3].filter((x) => !p.includes(x)).map((x) => [...p, x])),
  result: (p, got) => (p.length === 3 ? 1 : got.reduce((s, v) => s + v, 0)),
  shows: (p, v) => (p.length === 3 ? '印出' : `${v} 種`),
  callNote: (p) =>
    p.length === 0
      ? 'go(0)：決定第 0 個位置放哪個數。'
      : p.length === 3
        ? `第 2 個位置放 ${p[2]}，三個位置都放好了：${p.join(' ')}。`
        : `第 ${p.length - 1} 個位置放 ${p[p.length - 1]}，把它標記成用過，呼叫 go(${p.length}) 決定下一個位置。`,
  returnNote: (p, v) =>
    p.length === 3
      ? `印出 ${p.join(' ')}，回到上一層。`
      : p.length === 0
        ? `全部試完了，一共 ${v} 種排列。`
        : `第 ${p.length - 1} 個位置放 ${p[p.length - 1]} 的情況都試完了。把 ${p[p.length - 1]} 還原成「沒用過」，回去試下一個數。`,
});
