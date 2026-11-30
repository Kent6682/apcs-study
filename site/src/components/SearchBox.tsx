import { useEffect, useMemo, useRef, useState } from 'react';

interface SearchItem {
  kind: 'lesson' | 'problem' | 'reading' | 'page';
  title: string;
  href: string;
  meta: string;
  text: string;
}

const KIND_NAME: Record<SearchItem['kind'], string> = { lesson: '教學', problem: '題目', reading: '程式識讀', page: '頁面' };
const KIND_ORDER: SearchItem['kind'][] = ['lesson', 'problem', 'reading', 'page'];
const MAX = 60;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** About 90 characters of `text` around the first term, with every term marked. */
function Snippet({ text, terms }: { text: string; terms: string[] }) {
  const at = Math.max(0, text.toLowerCase().indexOf(terms[0]));
  const from = Math.max(0, at - 30);
  const part = (from > 0 ? '…' : '') + text.slice(from, from + 90) + (from + 90 < text.length ? '…' : '');
  const pattern = new RegExp(`(${terms.map(escapeRe).join('|')})`, 'gi');
  return (
    <span className="search-snippet">
      {part.split(pattern).map((s, i) => (i % 2 === 1 ? <mark key={i}>{s}</mark> : <span key={i}>{s}</span>))}
    </span>
  );
}

export default function SearchBox({ indexUrl }: { indexUrl: string }) {
  const [items, setItems] = useState<SearchItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get('q') ?? '');
    input.current?.focus();
    fetch(indexUrl)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setItems)
      .catch(() => setFailed(true));
  }, [indexUrl]);

  // Keep the query in the address bar, so a search can be shared or reopened.
  useEffect(() => {
    const u = new URL(window.location.href);
    if (query) u.searchParams.set('q', query);
    else u.searchParams.delete('q');
    window.history.replaceState(null, '', u);
  }, [query]);

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = useMemo(() => {
    if (!items || terms.length === 0) return [];
    const found: { it: SearchItem; score: number }[] = [];
    for (const it of items) {
      const title = it.title.toLowerCase();
      const meta = it.meta.toLowerCase();
      const text = it.text.toLowerCase();
      let score = 0;
      let all = true;
      for (const t of terms) {
        if (!title.includes(t) && !meta.includes(t) && !text.includes(t)) {
          all = false;
          break;
        }
        if (title.includes(t)) score += 10;
        if (meta.includes(t)) score += 4;
        score += Math.min(5, text.split(t).length - 1);
      }
      if (all) found.push({ it, score });
    }
    return found.sort((a, b) => b.score - a.score || KIND_ORDER.indexOf(a.it.kind) - KIND_ORDER.indexOf(b.it.kind));
  }, [items, query]);

  return (
    <div className="search">
      <label className="search-field">
        <span>要找什麼？</span>
        <input ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="例如：二分搜、字串、遞迴、2025 年 6 月" />
      </label>

      {failed && <p className="notice">讀不到搜尋資料，請檢查網路後重新整理。</p>}
      {!failed && items === null && <p className="ws-busy">載入中…</p>}
      {items !== null && terms.length > 0 && (
        <>
          <p className="report-note" role="status">
            {results.length === 0 ? '沒有找到。換一個關鍵字，或少打幾個字試試看。' : results.length > MAX ? `找到 ${results.length} 筆，先列出最相關的 ${MAX} 筆` : `找到 ${results.length} 筆`}
          </p>
          <ul className="search-results">
            {results.slice(0, MAX).map(({ it }) => (
              <li key={it.href + it.title}>
                <p>
                  <span className="tab">{KIND_NAME[it.kind]}</span> <a href={it.href}>{it.title}</a> <small>{it.meta}</small>
                </p>
                <Snippet text={it.text} terms={terms} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
