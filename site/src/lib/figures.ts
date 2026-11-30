// Data for the 圖解 figures in lessons. Each lesson builds its figures in
// src/data/figures/<level><nn>.ts with the helpers below, and the lesson shows
// one with <Figure fig={...} /> (components/figures/Figure.astro).
//
// A figure is a list of frames (steps). One frame is a still picture; more
// frames get 上一步 / 下一步 buttons. Marks colour a cell or node:
//   cur  highlighter: what is being looked at now
//   sel  blue: what the current step reads or compares with
//   done green: finished, or the answer
//   bad  red: wrong, out of bounds, or crossed out
//   dim  faded: no longer in play

export type Mark = 'cur' | 'sel' | 'done' | 'bad' | 'dim';

/** Code as typed: \n stays a backslash and an n. */
export const c = String.raw;
export type Scalar = number | string | boolean;
export type Val = Scalar | Scalar[] | null | undefined;

/* ---------- code tracer ---------- */

export interface TraceStep {
  /** 1-based line of the code that runs in this step. */
  line: number;
  /** Variables after the line ran; undefined means "does not exist here". */
  vars: Record<string, Val>;
  /** Everything printed so far. */
  out: string;
  note: string;
  /** Array cells to point at, per variable. */
  focus?: Record<string, number[]>;
}

export interface TraceFig {
  kind: 'trace';
  caption: string;
  code: string;
  steps: TraceStep[];
  /** Input shown next to the code. */
  stdin?: string;
  /**
   * Checked by .verify/figures-check.mjs: the program ({{code}} stands for the
   * code above) is compiled and run, and its output must equal the last step's.
   */
  verify?: { program: string; stdin?: string };
}

export class Tracer {
  steps: TraceStep[] = [];
  out = '';

  print(...parts: Scalar[]): void {
    this.out += parts.map(String).join('');
  }

  step(line: number, vars: Record<string, Val>, note: string, focus?: Record<string, number[]>): void {
    const copy: Record<string, Val> = {};
    for (const [k, v] of Object.entries(vars)) copy[k] = Array.isArray(v) ? [...v] : v;
    this.steps.push({ line, vars: copy, out: this.out, note, ...(focus ? { focus } : {}) });
  }
}

/** A step-through of `code`: `run` replays it in JavaScript and calls t.step after each line. */
export function trace(caption: string, code: string, run: (t: Tracer) => void, opts: { stdin?: string; verify?: TraceFig['verify'] } = {}): TraceFig {
  const t = new Tracer();
  run(t);
  return { kind: 'trace', caption, code: code.replace(/^\n+/, '').replace(/\s+$/, ''), steps: t.steps, ...opts };
}

/** The usual wrapper for verifying a code fragment: it becomes the body of main. */
export const MAIN = '#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n{{code}}\n    return 0;\n}\n';

/* ---------- cells: arrays, strings, grids, stacks ---------- */

export type Cell = Scalar | null;

/** A cell value that draws nothing at all: leaves room between two grids drawn side by side. */
export const GAP = '⁠';

export interface CellFrame {
  /** Rows of cells (a 1-D array is one row). null draws an empty cell. */
  cells: Cell[][];
  /** Key "r,c". */
  mark?: Record<string, Mark>;
  /** Pointers under a 1-D array (or beside a stack): name -> index. */
  ptr?: Record<string, number>;
  /** Row labels for this frame only. */
  rowNames?: string[];
  note: string;
}

export interface CellFig {
  kind: 'cells';
  caption: string;
  frames: CellFrame[];
  /** Index numbers above the columns (and beside the rows of a grid). Default true. */
  index?: boolean;
  /** Labels instead of numbers. */
  rowNames?: string[];
  colNames?: string[];
  /** A one-row array drawn as a stack: element 0 at the bottom. */
  stack?: boolean;
  /** Cell width in em, for longer values. */
  width?: number;
}

export interface RowFrame {
  a: Cell[];
  mark?: Record<number, Mark>;
  ptr?: Record<string, number>;
  note: string;
}

/** Frames over a 1-D array. */
export function row(caption: string, frames: RowFrame[], opts: Omit<CellFig, 'kind' | 'caption' | 'frames'> = {}): CellFig {
  return {
    kind: 'cells',
    caption,
    frames: frames.map((f) => ({
      cells: [[...f.a]],
      ...(f.mark ? { mark: Object.fromEntries(Object.entries(f.mark).map(([c, m]) => [`0,${c}`, m])) } : {}),
      ...(f.ptr ? { ptr: f.ptr } : {}),
      note: f.note,
    })),
    ...opts,
  };
}

export interface GridFrame {
  g: Cell[][];
  /** Key "r,c". */
  mark?: Record<string, Mark>;
  rowNames?: string[];
  note: string;
}

/** Frames over a 2-D grid. */
export function grid(caption: string, frames: GridFrame[], opts: Omit<CellFig, 'kind' | 'caption' | 'frames' | 'stack'> = {}): CellFig {
  return {
    kind: 'cells',
    caption,
    frames: frames.map((f) => ({ cells: f.g.map((r) => [...r]), ...(f.mark ? { mark: { ...f.mark } } : {}), ...(f.rowNames ? { rowNames: f.rowNames } : {}), note: f.note })),
    ...opts,
  };
}

/** Marks every cell for which `pick` returns a mark. */
export function marks(g: Cell[][], pick: (v: Cell, r: number, c: number) => Mark | undefined): Record<string, Mark> {
  const out: Record<string, Mark> = {};
  g.forEach((row, r) =>
    row.forEach((v, c) => {
      const m = pick(v, r, c);
      if (m) out[`${r},${c}`] = m;
    }),
  );
  return out;
}

/** n consecutive numbers from `from`. */
export const range = (from: number, n: number) => Array.from({ length: n }, (_, i) => from + i);

/** Marks for a list of [r, c] cells. */
export function at(cells: [number, number][], m: Mark): Record<string, Mark> {
  return Object.fromEntries(cells.map(([r, c]) => [`${r},${c}`, m]));
}

/* ---------- trees ---------- */

export interface TreeNode {
  id: string;
  label: string;
  parent?: string;
  /** In a binary tree: which child this is. */
  side?: 'L' | 'R';
}

export interface TreeFrame {
  /** Nodes drawn in this frame; default all. */
  show?: string[];
  mark?: Record<string, Mark>;
  /** A second line under a node's label. */
  sub?: Record<string, string>;
  /** Replaces a node's label in this frame. */
  label?: Record<string, string>;
  /** Replaces parents in this frame (null = root), for structures that change shape. */
  parent?: Record<string, string | null>;
  note: string;
}

export interface TreeFig {
  kind: 'tree';
  caption: string;
  nodes: TreeNode[];
  frames: TreeFrame[];
  /** Lay out as a binary tree (left/right by `side`). */
  binary?: boolean;
  /** Draw nodes as circles (short labels) instead of boxes. */
  round?: boolean;
}

export interface CallTreeOpts<A> {
  root: A;
  label: (a: A) => string;
  /** The calls a call makes, in order. */
  calls: (a: A) => A[];
  /** What a call returns, given what its calls returned. */
  result: (a: A, got: number[]) => number;
  /** Text under a returned call; default "回傳 v". */
  shows?: (a: A, v: number) => string;
  callNote?: (a: A) => string;
  returnNote?: (a: A, v: number, got: number[]) => string;
  /**
   * Asked when a call starts: true means the answer is remembered (memoization).
   * Such a call makes no calls and takes one step; `result(a, [])` must return the
   * remembered value.
   */
  hit?: (a: A) => boolean;
  hitNote?: (a: A, v: number) => string;
  /** Added to the note of the last step. */
  end?: string;
}

/** The call tree of a recursive function, one frame per call and per return. */
export function callTree<A>(caption: string, o: CallTreeOpts<A>): TreeFig {
  const nodes: TreeNode[] = [];
  const events: { id: string; ret?: number; hit?: boolean; note: string }[] = [];
  const argOf = new Map<string, A>();
  const shows = o.shows ?? ((_a: A, v: number) => `回傳 ${v}`);
  let n = 0;
  const go = (a: A, parent?: string): number => {
    const id = `n${n++}`;
    argOf.set(id, a);
    nodes.push({ id, label: o.label(a), ...(parent ? { parent } : {}) });
    if (o.hit?.(a)) {
      const v = o.result(a, []);
      events.push({ id, ret: v, hit: true, note: o.hitNote ? o.hitNote(a, v) : `${o.label(a)} 之前算過了，直接拿出記下來的 ${v}。` });
      return v;
    }
    events.push({ id, note: o.callNote ? o.callNote(a) : `呼叫 ${o.label(a)}。` });
    const got = o.calls(a).map((b) => go(b, id));
    const v = o.result(a, got);
    events.push({ id, ret: v, note: o.returnNote ? o.returnNote(a, v, got) : `${o.label(a)} 回傳 ${v}。` });
    return v;
  };
  go(o.root);
  const frames: TreeFrame[] = [];
  const called: string[] = [];
  const returned = new Map<string, number>();
  const hits = new Set<string>();
  events.forEach((e, i) => {
    if (e.ret === undefined || e.hit) called.push(e.id);
    if (e.hit) hits.add(e.id);
    if (e.ret !== undefined) returned.set(e.id, e.ret);
    const mark: Record<string, Mark> = {};
    const sub: Record<string, string> = {};
    for (const id of called) {
      mark[id] = returned.has(id) ? 'done' : 'cur';
      sub[id] = hits.has(id) ? `查表 ${returned.get(id)}` : returned.has(id) ? shows(argOf.get(id)!, returned.get(id)!) : '計算中…';
    }
    // The node of this event stands out from the others.
    if (e.ret === undefined || e.hit) mark[e.id] = 'sel';
    let note = e.note;
    if (i === events.length - 1 && o.end) note = `${note}${o.end}`;
    frames.push({ show: [...called], mark, sub, note });
  });
  return { kind: 'tree', caption, nodes, frames };
}

/* ---------- graphs ---------- */

export interface GNode {
  id: string;
  x: number;
  y: number;
  label?: string;
}

export interface GEdge {
  a: string;
  b: string;
  w?: number | string;
  /** Draw an arrow from a to b. */
  dir?: boolean;
}

export interface GraphFrame {
  mark?: Record<string, Mark>;
  /** Key "a-b" (either order for undirected edges). */
  edgeMark?: Record<string, Mark>;
  /** A small label next to a node, such as its distance. */
  tag?: Record<string, string>;
  /** Replaces the edge list in this frame. */
  edges?: GEdge[];
  note: string;
}

export interface GraphFig {
  kind: 'graph';
  caption: string;
  /** Coordinate box of the node positions. */
  width: number;
  height: number;
  nodes: GNode[];
  edges: GEdge[];
  frames: GraphFrame[];
}

/* ---------- bars ---------- */

export interface BarsFig {
  kind: 'bars';
  caption: string;
  items: { label: string; value: number; text: string; mark?: Mark }[];
  /** Bar length on a log scale. */
  log?: boolean;
  note?: string;
}

export type Fig = TraceFig | CellFig | TreeFig | GraphFig | BarsFig;
