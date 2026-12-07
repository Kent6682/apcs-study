// The site search index, built once: lessons, problems, 程式識讀 questions and the
// reference pages, each with a plain-text excerpt to match against.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CURRICULUM } from '../lib/curriculum.ts';
import { levelById } from '../lib/levels.ts';
import { sortedProblems, sourceLabel } from '../lib/content.ts';
import { lessonUrl, problemUrl, url } from '../lib/url.ts';
import { READING, READING_TYPES } from '../data/reading.ts';
import cheatsheet from './cheatsheet.mdx?raw';
import examInfo from './exam-info.mdx?raw';
import cSyntax from './reading/c.mdx?raw';
import strategy from './strategy.mdx?raw';
import glossary from './glossary.mdx?raw';
import cppTour from '../partials/cpp-tour.mdx?raw';

export interface SearchItem {
  kind: 'lesson' | 'problem' | 'reading' | 'page';
  title: string;
  href: string;
  meta: string;
  text: string;
}

/** Markdown or MDX source as plain words. */
function plain(src: string, max: number): string {
  return src
    .replace(/^---[\s\S]*?\n---/, ' ')
    .replace(/^import .*$/gm, ' ')
    .replace(/<[^>\n]+>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*>|`]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

export const GET: APIRoute = async () => {
  const items: SearchItem[] = [];
  const lessons = new Map((await getCollection('lessons')).map((l) => [l.id, l]));
  for (const c of CURRICULUM) {
    const l = lessons.get(c.id);
    if (!l) continue;
    items.push({
      kind: 'lesson',
      title: l.data.title,
      href: lessonUrl(l.id),
      meta: `${levelById(l.data.level).booklet}第 ${l.data.order} 課`,
      text: `${l.data.summary} ${plain(l.body ?? '', 4000)}`,
    });
  }
  for (const p of await sortedProblems()) {
    items.push({
      kind: 'problem',
      title: p.data.title,
      href: problemUrl(p.id),
      meta: `${levelById(p.data.level).booklet} · ${sourceLabel(p.data)} · ${p.data.topics.join('、')}`,
      text: plain(p.body ?? '', 800),
    });
  }
  READING.forEach((q, i) => {
    items.push({
      kind: 'reading',
      title: `程式識讀第 ${i + 1} 題`,
      href: `${url('reading/')}?type=${q.type}`,
      meta: `${READING_TYPES[q.type]} · ${q.topic}`,
      text: `${q.prompt} ${q.options.join(' ')} ${q.explain}`.slice(0, 600),
    });
  });
  const pages: [string, string, string][] = [
    ['C++ 速查表', url('cheatsheet/'), cheatsheet],
    ['考試資訊', url('exam-info/'), examInfo],
    ['讀懂 C 語法', url('reading/c/'), cSyntax],
    ['考場策略', url('strategy/'), strategy],
    ['名詞對照表', url('glossary/'), glossary],
    ['C++ 語法速覽', url('cpp-tour/'), cppTour],
  ];
  for (const [title, href, src] of pages) items.push({ kind: 'page', title, href, meta: '參考資料', text: plain(src, 6000) });
  items.push({ kind: 'page', title: '程式實作模擬考', href: url('exam/'), meta: '模擬考', text: '選一個題本 3 題 120 分鐘 換算級分 初級 中級 中高級 高級 隨機組卷 歷屆考卷' });
  items.push({ kind: 'page', title: '程式識讀模擬考', href: url('reading/exam/'), meta: '模擬考', text: '30 題單選 90 分鐘 換算級分 C 題本' });
  items.push({ kind: 'page', title: '每日複習', href: url('review/'), meta: '複習', text: '答錯的程式識讀題 課後小測驗 隔 1 3 7 14 天再考 間隔複習 錯題本 重做' });
  items.push({ kind: 'page', title: '分級測驗', href: url('placement/'), meta: '學習路線', text: '從哪一級開始 初級 中級 中高級 高級 跳過已會的課 起點' });
  items.push({ kind: 'page', title: '對拍練習', href: url('stress/'), meta: '工具', text: '對拍 暴力解 隨機測資 產生器 比對答案 找反例 自己測試 stress test' });
  items.push({ kind: 'page', title: '我的進度', href: url('progress/'), meta: '進度', text: '讀過的課 解出的題目 弱點分析 錯題本 模擬考紀錄 每天的練習 進度檔 匯出 匯入 列印' });
  items.push({ kind: 'page', title: '學習路線與讀書計畫', href: url(''), meta: '學習路線', text: '起點 目標級分 讀書計畫 考試倒數 考試日期 每週 這一週' });
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
