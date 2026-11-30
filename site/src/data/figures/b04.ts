// 圖解 for 字串 string (b/04-strings).
import { grid, row } from '../../lib/figures.ts';
import type { Mark } from '../../lib/figures.ts';

const s = ['b', 'a', 'n', 'a', 'n', 'a'];
const span = (from: number, to: number, m: Mark) => Object.fromEntries(Array.from({ length: to - from + 1 }, (_, k) => [from + k, m]));
export const find = row('substr 和 find（s = "banana"）', [
  { a: s, note: 's.size() 是 6，索引從 0 到 5。' },
  { a: s, mark: span(1, 3, 'cur'), note: 's.substr(1, 3)：從第 1 個開始取 3 個，得到 "ana"。' },
  { a: s, mark: span(3, 5, 'cur'), note: 's.substr(3)：從第 3 個一直取到最後，也是 "ana"。' },
  { a: s, mark: span(1, 2, 'done'), note: 's.find("an")：從頭開始找，第一個 an 在第 1 個位置，回傳 1。' },
  { a: s, mark: { ...span(0, 1, 'dim'), ...span(3, 4, 'done') }, note: 's.find("an", 2)：從第 2 個位置才開始找，下一個 an 在第 3 個位置，回傳 3。' },
  { a: s, mark: span(0, 5, 'dim'), note: 's.find("xyz")：整個字串都找不到，回傳 string::npos。' },
]);

const chars = (w: string) => [...w];
export const compare = grid('字串照字典順序比較', [
  { g: [chars('apple'), chars('apply')], rowNames: ['apple', 'apply'], mark: { '0,0': 'sel', '1,0': 'sel', '0,1': 'sel', '1,1': 'sel', '0,2': 'sel', '1,2': 'sel', '0,3': 'sel', '1,3': 'sel' }, note: '從第一個字元開始一個一個比：前四個 a、p、p、l 都一樣。' },
  { g: [chars('apple'), chars('apply')], rowNames: ['apple', 'apply'], mark: { '0,4': 'done', '1,4': 'cur' }, note: "第一個不一樣的是第 4 個：'e' 的編碼 101 比 'y' 的 121 小，所以 apple < apply。後面的字元都不用再看。" },
  { g: [chars('app'), chars('apple')], rowNames: ['app', 'apple'], mark: { '0,0': 'sel', '1,0': 'sel', '0,1': 'sel', '1,1': 'sel', '0,2': 'sel', '1,2': 'sel', '1,3': 'dim', '1,4': 'dim' }, note: 'app 的三個字元都和 apple 一樣，然後 app 就結束了。一個字串是另一個的開頭時，比較短的比較小：app < apple。' },
  { g: [chars('10'), chars('9')], rowNames: ['"10"', '"9"'], mark: { '0,0': 'done', '1,0': 'cur' }, note: '字串 "10" 和 "9"：第一個字元 \'1\' 比 \'9\' 小，所以 "10" < "9"。數字要先用 stoi 換成整數再比大小。' },
]);

// What is left in the input after cin >> age.
const input = ['1', '7', '↵', 'W', 'a', 'n', 'g', '␣', 'X', 'i', 'a', 'o', '␣', 'M', 'i', 'n', 'g', '↵'];
export const leftover = row(
  'cin >> 之後的換行還留在輸入裡',
  [
    { a: input, ptr: { 讀到這: 0 }, note: '輸入其實是一長串字元：↵ 是換行，␣ 是空格。程式從最左邊開始讀。' },
    { a: input, mark: { 0: 'done', 1: 'done' }, ptr: { 讀到這: 2 }, note: 'cin >> age 讀走 1 和 7，得到 17，然後停在換行前面。換行還留著。' },
    { a: input, mark: { 0: 'done', 1: 'done', 2: 'bad' }, ptr: { 讀到這: 3 }, note: '這時直接 getline：它讀到換行為止，可是下一個字元馬上就是換行，所以讀到的是空字串。名字是空的！' },
    { a: input, mark: { 0: 'done', 1: 'done', 2: 'dim' }, ptr: { 讀到這: 3 }, note: '正確的做法：getline 之前先寫 cin.ignore()，它丟掉一個字元，正好是那個換行。' },
    { a: input, mark: { 0: 'done', 1: 'done', 2: 'dim', ...span(3, 16, 'done'), 17: 'dim' }, note: '這時 getline 從 W 讀到下一個換行，name = "Wang Xiao Ming"。換行本身被讀走，但不會放進 name。' },
  ],
  { width: 1.9 },
);
