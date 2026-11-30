// One 程式識讀 question: the prompt, the C code, four options, and (once
// revealed) the answer and the explanation. Used by the practice page and the
// mock exam.

import { useEffect, useState } from 'react';

export interface ClientQuestion {
  id: string;
  type: string;
  topic: string;
  prompt: string;
  /** The code, already highlighted at build time. */
  codeHtml?: string;
  figure?: string;
  options: string[];
  codeOptions?: boolean;
  answer: number;
  explain: string;
}

export const LETTERS = ['A', 'B', 'C', 'D'];

/** The question bank, fetched from the one JSON file both reading pages share. */
export function useQuestions(dataUrl: string): { questions: ClientQuestion[] | null; failed: boolean } {
  const [questions, setQuestions] = useState<ClientQuestion[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch(dataUrl)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setQuestions)
      .catch(() => setFailed(true));
  }, [dataUrl]);
  return { questions, failed };
}

/** Plain text in which `backticks` mark code. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split('`').map((part, i) => (i % 2 === 1 ? <code key={i}>{part}</code> : <span key={i}>{part}</span>))}
    </>
  );
}

interface Props {
  q: ClientQuestion;
  label: string;
  typeName: string;
  selected: number | null;
  onSelect: (i: number) => void;
  /** Show the answer and the explanation; the options can no longer be changed. */
  reveal: boolean;
}

export default function ReadingCard({ q, label, typeName, selected, onSelect, reveal }: Props) {
  const right = selected === q.answer;
  return (
    <article className="rq" id={`q-${q.id}`}>
      <p className="rq-meta">
        <b>{label}</b> <span>{typeName}</span> <span>{q.topic}</span>
      </p>
      <p className="rq-prompt">
        <Inline text={q.prompt} />
      </p>
      {q.figure && <pre className="rq-figure">{q.figure}</pre>}
      {q.codeHtml && <div className="rq-code" dangerouslySetInnerHTML={{ __html: q.codeHtml }} />}
      <div className="rq-options" role="radiogroup" aria-label={`${label}的選項`}>
        {q.options.map((o, i) => {
          const mark = reveal ? (i === q.answer ? ' is-right' : i === selected ? ' is-wrong' : '') : '';
          return (
            <label key={i} className={`rq-option${mark}`}>
              <input type="radio" name={`q-${q.id}`} checked={selected === i} disabled={reveal} onChange={() => onSelect(i)} />
              <span className="rq-letter" aria-hidden="true">
                {LETTERS[i]}
              </span>
              {q.codeOptions ? <code className="rq-text">{o}</code> : <span className="rq-text">{o}</span>}
            </label>
          );
        })}
      </div>
      {reveal && (
        <div className={right ? 'rq-explain is-right' : 'rq-explain is-wrong'} role="status">
          <p>
            <b>{right ? '答對了。' : selected === null ? `沒有作答，答案是 ${LETTERS[q.answer]}。` : `答錯了，答案是 ${LETTERS[q.answer]}。`}</b>
          </p>
          <p>
            <Inline text={q.explain} />
          </p>
        </div>
      )}
    </article>
  );
}
