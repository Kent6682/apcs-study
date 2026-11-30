// 圖解 for 拆解流程模擬題 (b/06-simulation).
import { grid, range, row } from '../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../lib/figures.ts';

// The cleaning robot of the lesson, replayed command by command.
export const robot = (() => {
  const room = ['.....', '..#..', '.....', '.....'];
  const R = room.length;
  const C = room[0].length;
  const dr = [-1, 0, 1, 0];
  const dc = [0, 1, 0, -1];
  const arrow = ['↑', '→', '↓', '←'];
  const dirName = ['北', '東', '南', '西'];
  let r = 3;
  let c = 0;
  let d = 0;
  const seen = room.map((line) => [...line].map(() => false));
  seen[r][c] = true;
  let cleaned = 1;
  const at = (rr: number, cc: number) => `(${rr + 1}, ${cc + 1})`;
  const picture = (blocked?: [number, number]): GridFrame => {
    const g: Cell[][] = room.map((line, rr) => [...line].map((ch, cc) => (rr === r && cc === c ? arrow[d] : ch === '#' ? '#' : null)));
    const mark: Record<string, Mark> = {};
    seen.forEach((line, rr) =>
      line.forEach((s, cc) => {
        if (s) mark[`${rr},${cc}`] = 'done';
      }),
    );
    mark[`${r},${c}`] = 'cur';
    if (blocked) mark[`${blocked[0]},${blocked[1]}`] = 'bad';
    return { g, mark, note: '' };
  };
  const frames: GridFrame[] = [{ ...picture(), note: `從 ${at(r, c)} 出發，面向北。起點也算掃過：掃過 1 格。` }];
  const cmd = 'FFFRFFRFFLFRRFF';
  [...cmd].forEach((x, k) => {
    let note = `第 ${k + 1} 個指令 ${x}：`;
    let blocked: [number, number] | undefined;
    if (x === 'R') {
      d = (d + 1) % 4;
      note += `右轉，d = (d + 1) % 4，現在面向${dirName[d]}。`;
    } else if (x === 'L') {
      d = (d + 3) % 4;
      note += `左轉，d = (d + 3) % 4，現在面向${dirName[d]}。`;
    } else {
      const nr = r + dr[d];
      const nc = c + dc[d];
      if (nr < 0 || nr >= R || nc < 0 || nc >= C) note += '前面是牆，留在原地。';
      else if (room[nr][nc] === '#') {
        note += `前面 ${at(nr, nc)} 是家具，留在原地。`;
        blocked = [nr, nc];
      } else {
        r = nr;
        c = nc;
        if (!seen[r][c]) {
          seen[r][c] = true;
          cleaned++;
          note += `往前走到 ${at(r, c)}，是新的格子，掃過 ${cleaned} 格。`;
        } else note += `往前走到 ${at(r, c)}，這格掃過了，還是 ${cleaned} 格。`;
      }
    }
    frames.push({ ...picture(blocked), note });
  });
  frames[frames.length - 1].note += `指令做完：停在 ${at(r, c)}，面向${dirName[d]}（W），一共掃過 ${cleaned} 格。`;
  return grid('掃地機器人一個指令一個指令地走', frames, { rowNames: range(1, R).map(String), colNames: range(1, C).map(String) });
})();

export const turns = row('方向照順時針編號', [
  { a: ['北 N', '東 E', '南 S', '西 W'], mark: { 0: 'cur', 1: 'done' }, note: '面向北（d = 0）時右轉：往右邊一格，d = (0 + 1) % 4 = 1，面向東。' },
  { a: ['北 N', '東 E', '南 S', '西 W'], mark: { 3: 'cur', 0: 'done' }, note: '面向西（d = 3）時右轉：(3 + 1) % 4 = 0，繞回北。' },
  { a: ['北 N', '東 E', '南 S', '西 W'], mark: { 0: 'cur', 3: 'done' }, note: '面向北時左轉：往左邊一格要繞到最後面。寫成 (0 + 3) % 4 = 3，也就是西；寫成 (0 − 1) % 4 會得到 −1。' },
]);
turns.width = 3.6;
