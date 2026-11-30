// A tree: recursion call trees, binary trees, union-find forests. The layout is
// computed here; a frame can hide nodes, mark them, put a second line under
// them, relabel them, or move them to another parent.
//
// Binary trees are laid out by in-order position, so a left child is always to
// the left. Other trees give each subtree the room its own nodes need: a parent
// sits centred over its children, and a wide label (a merge-sort segment) gets
// a wide box.
import FigFrame, { useStep } from './FigFrame.tsx';
import type { TreeFig as Data, TreeFrame } from '../../lib/figures.ts';

type Props = Omit<Data, 'kind'>;

/** Rough rendered width: mono 14px for code, about one em for CJK. */
const textWidth = (s: string, px: number) => [...s].reduce((w, ch) => w + (ch.codePointAt(0)! > 0x2e80 ? px : px * 0.6), 0);

const GAP = 14;

interface Placed {
  /** Centre of each node, from the left edge of the drawing. */
  x: Map<string, number>;
  depth: Map<string, number>;
  width: number;
  levels: number;
}

function place(ids: string[], parentOf: (id: string) => string | undefined, sideOf: (id: string) => 'L' | 'R' | undefined, binary: boolean, wOf: (id: string) => number, slotW: number): Placed {
  const kids = new Map<string, string[]>();
  const roots: string[] = [];
  for (const id of ids) {
    const p = parentOf(id);
    if (p === undefined) roots.push(id);
    else kids.set(p, [...(kids.get(p) ?? []), id]);
  }
  const x = new Map<string, number>();
  const depth = new Map<string, number>();
  let width = 0;
  if (binary) {
    let slot = 0;
    const visit = (id: string, d: number) => {
      depth.set(id, d);
      const ks = kids.get(id) ?? [];
      const left = ks.find((c) => sideOf(c) === 'L');
      const right = ks.find((c) => sideOf(c) === 'R');
      if (left) visit(left, d + 1);
      x.set(id, slot++ * slotW + slotW / 2);
      if (right) visit(right, d + 1);
    };
    roots.forEach((r, i) => {
      if (i > 0) slot += 0.4;
      visit(r, 0);
    });
    width = slot * slotW;
  } else {
    const span = new Map<string, number>();
    const measure = (id: string): number => {
      const ks = kids.get(id) ?? [];
      const inner = ks.reduce((s, c) => s + measure(c), 0) + GAP * Math.max(0, ks.length - 1);
      const w = Math.max(wOf(id), inner);
      span.set(id, w);
      return w;
    };
    const put = (id: string, left: number, d: number) => {
      depth.set(id, d);
      const w = span.get(id)!;
      x.set(id, left + w / 2);
      const ks = kids.get(id) ?? [];
      const inner = ks.reduce((s, c) => s + span.get(c)!, 0) + GAP * Math.max(0, ks.length - 1);
      let at = left + (w - inner) / 2;
      for (const c of ks) {
        put(c, at, d + 1);
        at += span.get(c)! + GAP;
      }
    };
    roots.forEach((r) => {
      measure(r);
      if (width > 0) width += GAP * 1.5;
      put(r, width, 0);
      width += span.get(r)!;
    });
  }
  return { x, depth, width, levels: Math.max(0, ...depth.values()) + 1 };
}

export default function TreeFig({ caption, nodes, frames, binary, round }: Props) {
  const { k, prev, next, reset } = useStep(frames.length);
  const f = frames[k];
  const ids = nodes.map((n) => n.id);
  const base = new Map(nodes.map((n) => [n.id, n]));
  const parentIn = (fr: TreeFrame) => (id: string) => {
    if (fr.parent && id in fr.parent) return fr.parent[id] ?? undefined;
    return base.get(id)!.parent;
  };
  const sideOf = (id: string) => base.get(id)!.side;

  // Each node keeps one size through every frame, so nothing jumps while stepping.
  const labelsOf = (id: string) => [base.get(id)!.label, ...frames.map((fr) => fr.label?.[id]).filter((s): s is string => !!s)];
  const subsOf = (id: string) => frames.map((fr) => fr.sub?.[id]).filter((s): s is string => !!s);
  const hasSub = frames.some((fr) => Object.keys(fr.sub ?? {}).length > 0);
  const r = Math.max(16, Math.max(...ids.flatMap((id) => labelsOf(id).map((s) => textWidth(s, 14)))) / 2 + 9);
  const subW = Math.max(0, ...ids.flatMap((id) => subsOf(id).map((s) => textWidth(s, 12))));
  const wOf = (id: string) => (round ? Math.max(2 * r, hasSub ? subW : 0) : Math.max(...labelsOf(id).map((s) => textWidth(s, 14)), ...subsOf(id).map((s) => textWidth(s, 12))) + 22);
  const boxW = (id: string) => (round ? 2 * r : wOf(id));
  const nodeH = round ? 2 * r : hasSub ? 44 : 30;
  const slotW = Math.max(...ids.map(wOf)) + 16;
  const gapY = nodeH + (round && hasSub ? 48 : 34);
  const pad = 8;

  const layouts = frames.map((fr) => place(ids, parentIn(fr), sideOf, !!binary, wOf, slotW));
  const width = pad * 2 + Math.max(...layouts.map((l) => l.width));
  const height = pad * 2 + (Math.max(...layouts.map((l) => l.levels)) - 1) * gapY + nodeH + (round && hasSub ? 18 : 0);
  const L = layouts[k];
  const pos = (id: string) => ({ x: pad + L.x.get(id)!, y: pad + L.depth.get(id)! * gapY });
  const shown = (id: string) => !f.show || f.show.includes(id);
  const parentOf = parentIn(f);

  return (
    <FigFrame caption={caption} note={f.note} k={k} n={frames.length} onPrev={prev} onNext={next} onReset={reset}>
      <svg className="tree-svg" viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: width, minWidth: Math.min(width, 520) * 0.62 }} role="img" aria-label={caption}>
        {ids.map((id) => {
          const p = parentOf(id);
          if (p === undefined) return null;
          const a = pos(p);
          const b = pos(id);
          const vis = shown(id) && shown(p);
          if (round) {
            const ay = a.y + r;
            const by = b.y + r;
            const len = Math.hypot(b.x - a.x, by - ay) || 1;
            const ux = (b.x - a.x) / len;
            const uy = (by - ay) / len;
            return <line key={`e${id}`} className={'te' + (vis ? '' : ' is-hidden')} x1={a.x + ux * r} y1={ay + uy * r} x2={b.x - ux * r} y2={by - uy * r} />;
          }
          return <line key={`e${id}`} className={'te' + (vis ? '' : ' is-hidden')} x1={a.x} y1={a.y + nodeH} x2={b.x} y2={b.y} />;
        })}
        {ids.map((id) => {
          const { x, y } = pos(id);
          const mark = f.mark?.[id];
          const label = f.label?.[id] ?? base.get(id)!.label;
          const sub = f.sub?.[id];
          const w = boxW(id);
          return (
            <g key={id} className={'tn' + (mark ? ` ${mark}` : '') + (shown(id) ? '' : ' is-hidden')} transform={`translate(${x} ${y})`}>
              {round ? <circle cx={0} cy={r} r={r} /> : <rect x={-w / 2} y={0} width={w} height={nodeH} rx={6} />}
              <text x={0} y={round ? r : hasSub ? 15 : nodeH / 2} textAnchor="middle" dominantBaseline="central">
                {label}
              </text>
              {sub ? (
                <text className="tn-sub" x={0} y={round ? 2 * r + 13 : 32} textAnchor="middle" dominantBaseline="central">
                  {sub}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </FigFrame>
  );
}
