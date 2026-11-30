// A graph with nodes at given positions: BFS and DFS orders, shortest-path
// distances, union-find links. A frame marks nodes and edges, tags nodes with
// a small label (a distance, a visiting order), or swaps in another edge list.
import { useId } from 'react';
import FigFrame, { useStep } from './FigFrame.tsx';
import type { GEdge, GraphFig as Data } from '../../lib/figures.ts';

type Props = Omit<Data, 'kind'>;

const R = 18;

export default function GraphFig({ caption, width, height, nodes, edges, frames }: Props) {
  const { k, prev, next, reset } = useStep(frames.length);
  const f = frames[k];
  const arrow = `ga${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const at = new Map(nodes.map((n) => [n.id, n]));
  const es = f.edges ?? edges;
  const edgeMark = (e: GEdge) => f.edgeMark?.[`${e.a}-${e.b}`] ?? (e.dir ? undefined : f.edgeMark?.[`${e.b}-${e.a}`]);

  return (
    <FigFrame caption={caption} note={f.note} k={k} n={frames.length} onPrev={prev} onNext={next} onReset={reset}>
      <svg className="graph-svg" viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', maxWidth: width, minWidth: Math.min(width, 520) * 0.62 }} role="img" aria-label={caption}>
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path className="ge-head" d="M1 1L9 5L1 9z" />
          </marker>
        </defs>
        {es.map((e) => {
          const a = at.get(e.a)!;
          const b = at.get(e.b)!;
          const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const ux = (b.x - a.x) / len;
          const uy = (b.y - a.y) / len;
          const mark = edgeMark(e);
          const end = e.dir ? R + 3 : R;
          // The weight sits beside the middle of the edge.
          const mx = (a.x + b.x) / 2 - uy * 11;
          const my = (a.y + b.y) / 2 + ux * 11;
          return (
            <g key={`${e.a}-${e.b}`}>
              <line className={'ge' + (mark ? ` ${mark}` : '')} x1={a.x + ux * R} y1={a.y + uy * R} x2={b.x - ux * end} y2={b.y - uy * end} markerEnd={e.dir ? `url(#${arrow})` : undefined} />
              {e.w !== undefined ? (
                <text className="gw" x={mx} y={my} textAnchor="middle" dominantBaseline="central">
                  {e.w}
                </text>
              ) : null}
            </g>
          );
        })}
        {nodes.map((n) => {
          const mark = f.mark?.[n.id];
          const tag = f.tag?.[n.id];
          return (
            <g key={n.id} className={'gn' + (mark ? ` ${mark}` : '')} transform={`translate(${n.x} ${n.y})`}>
              <circle r={R} />
              <text x={0} y={0} textAnchor="middle" dominantBaseline="central">
                {n.label ?? n.id}
              </text>
              {tag ? (
                <text className="gt" x={0} y={-R - 10} textAnchor="middle" dominantBaseline="central">
                  {tag}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    </FigFrame>
  );
}
