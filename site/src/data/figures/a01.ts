// 圖解 for 第一支程式與輸出 (a/01-hello).
import { MAIN, c, trace } from '../../lib/figures.ts';

export const order = trace(
  'cout 印的東西一個接一個',
  c`cout << "A";
cout << "B";
cout << "\n";
cout << "C" << "\n" << "D" << "\n";`,
  (t) => {
    t.print('A');
    t.step(1, {}, '印出 A。');
    t.print('B');
    t.step(2, {}, 'B 直接接在 A 的後面，兩個字印在同一行。');
    t.print('\n');
    t.step(3, {}, '"\\n" 是換行。畫面上看不到它，但之後印的東西會從下一行的開頭開始。');
    t.print('C');
    t.step(4, {}, '這一行接了好幾個 <<，由左到右依序印。先印 C……');
    t.print('\n');
    t.step(4, {}, '……接著換行……');
    t.print('D');
    t.step(4, {}, '……再印 D……');
    t.print('\n');
    t.step(4, {}, '……最後換行。總共印出三行：AB、C、D。');
  },
  { verify: { program: MAIN } },
);
