// 圖解 for the editorial of 人口遷移 (2020-10-2).
import { GAP, grid } from '../../../lib/figures.ts';
import type { Cell, GridFrame, Mark } from '../../../lib/figures.ts';

// Sample 2, two days. Every city only writes into change; people stays as it
// was at the start of the day until all cities are done.
// Left: people (columns 0-1), a gap, right: change (columns 3-4).
export const migrate = (() => {
  const people = [
    [12, 4],
    [-1, 8],
  ];
  const R = 2;
  const C = 2;
  const k = 4;
  const days = 2;
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  const side = ['上面', '下面', '左邊', '右邊'];
  let change = people.map((line) => line.map(() => 0));
  const C0 = C + 1; // first column of change
  const picture = (): Cell[][] => people.map((line, r) => [...line, GAP, ...line.map((v, c) => (v === -1 ? null : change[r][c]))]);
  const empty = (): Record<string, Mark> => {
    const mark: Record<string, Mark> = {};
    people.forEach((line, r) =>
      line.forEach((v, c) => {
        if (v === -1) mark[`${r},${c}`] = mark[`${r},${C0 + c}`] = 'dim';
      }),
    );
    return mark;
  };
  const signed = (x: number, d: number) => (d < 0 ? `${x} − ${-d}` : `${x} + ${d}`);
  const land: string[] = [];
  people.forEach((line, r) => line.forEach((v, c) => v === -1 && land.push(`(${r}, ${c})`)));
  const frames: GridFrame[] = [
    { g: picture(), mark: empty(), note: `k = ${k}，模擬 ${days} 天。${land.join('、')} 是空地（−1），不搬出人也不收人。右邊的 change 記每個城市今天的人數變化，一開始全是 0。` },
  ];
  for (let day = 1; day <= days; day++) {
    change = people.map((line) => line.map(() => 0));
    let skip = '';
    for (let i = 0; i < R; i++)
      for (let j = 0; j < C; j++) {
        if (people[i][j] === -1) {
          skip = `(${i}, ${j}) 是空地，跳過。`;
          continue;
        }
        const moving = Math.floor(people[i][j] / k);
        const mark = empty();
        const to: string[] = [];
        for (let d = 0; d < 4; d++) {
          const r = i + dr[d];
          const c = j + dc[d];
          if (r < 0 || r >= R || c < 0 || c >= C) continue;
          if (people[r][c] === -1) continue;
          change[i][j] -= moving;
          change[r][c] += moving;
          mark[`${r},${c}`] = mark[`${r},${C0 + c}`] = 'sel';
          to.push(`${side[d]}的 (${r}, ${c})`);
        }
        mark[`${i},${j}`] = mark[`${i},${C0 + j}`] = 'cur';
        let note = `${skip}(${i}, ${j}) 有 ${people[i][j]} 人，moving = ${people[i][j]} / ${k} = ${moving}。`;
        const first = i === 0 && j === 0;
        if (first) note = `第 ${day} 天${day > 1 ? '，change 重新歸零' : ''}。${note}`;
        note +=
          to.length === 1
            ? `相鄰的城市只有${to[0]}：自己的 change 減 ${moving}，對方的 change 加 ${moving}。`
            : `相鄰的城市是${to.join('、')}：自己的 change 減 ${moving} × ${to.length} = ${moving * to.length}，每個鄰居的 change 各加 ${moving}。`;
        if (first && day === 1) note += 'people 先不改。';
        skip = '';
        frames.push({ g: picture(), mark, note });
      }
    const sums: string[] = [];
    const mark = empty();
    for (let i = 0; i < R; i++)
      for (let j = 0; j < C; j++) {
        if (people[i][j] === -1) continue;
        sums.push(`${signed(people[i][j], change[i][j])} = ${people[i][j] + change[i][j]}`);
        people[i][j] += change[i][j];
        mark[`${i},${j}`] = 'done';
      }
    let note = `所有城市都算完，才把 change 加回 people：${sums.join('、')}。`;
    if (day === days) {
      const city = people.flat().filter((v) => v !== -1);
      note += `${days} 天結束，最少 ${Math.min(...city)} 人、最多 ${Math.max(...city)} 人，和範例輸出一樣。`;
    }
    frames.push({ g: picture(), mark, note });
  }
  return grid('範例 2：左邊是 people，右邊是 change', frames, { rowNames: ['0', '1'], colNames: ['0', '1', '', '0', '1'] });
})();
