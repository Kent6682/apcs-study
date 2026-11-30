// The 程式識讀 question bank. Types, labels and the program helpers are in reading-base.ts.
import { COUNT, MAIN, c } from './reading-base.ts';
import type { ReadingQuestion } from './reading-base.ts';

export { READING_TOPICS, READING_TYPES } from './reading-base.ts';
export type { ReadingQuestion, ReadingTopic, ReadingType } from './reading-base.ts';

export const READING: ReadingQuestion[] = [
  // ---------- 程式運行追蹤 ----------
  {
    id: 'r01',
    type: 'trace',
    topic: '資料型態與運算',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int a = 7, b = 2;
printf("%d %d %d\n", a / b, a % b, a * b - a / b);`,
    options: ['3 1 11', '3.5 1 10.5', '3 1 13', '4 1 10'],
    answer: 0,
    explain: '整數相除只留整數部分：7 / 2 是 3，7 % 2 是 1。最後一項先算乘法和除法：7 * 2 = 14，再減掉 3，得到 11。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r02',
    type: 'trace',
    topic: '資料型態與運算',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int x = 5, y;
y = x++;
y = y + ++x;
printf("%d %d\n", x, y);`,
    options: ['6 11', '6 12', '7 12', '7 11'],
    answer: 2,
    explain: 'x++ 先把 x 原本的值 5 給 y，之後 x 才變成 6。++x 先把 x 加成 7，再拿 7 來算，所以 y = 5 + 7 = 12，最後 x 是 7。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r03',
    type: 'trace',
    topic: '選擇與重複',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int s = 0;
for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;
    if (i > 8) break;
    s += i;
}
printf("%d\n", s);`,
    options: ['37', '27', '18', '19'],
    answer: 1,
    explain: '3、6、9 是 3 的倍數，被 continue 直接跳到下一輪，連後面的 break 判斷都沒有做。i 是 10 時才因為大於 8 而 break。加起來的是 1 + 2 + 4 + 5 + 7 + 8 = 27。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r04',
    type: 'trace',
    topic: '選擇與重複',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int n = 2026, c = 0;
while (n > 0) {
    if (n % 10 % 2 == 0) c++;
    n /= 10;
}
printf("%d\n", c);`,
    options: ['1', '2', '3', '4'],
    answer: 3,
    explain: '迴圈從個位數開始，一位一位檢查是不是偶數。2026 的每一位是 6、2、0、2，全部都是偶數（0 也是偶數），所以 c 是 4。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r05',
    type: 'trace',
    topic: '函式',
    prompt: '下面的程式會印出什麼？',
    code: c`#include <stdio.h>

void f(int a, int *b) {
    a = a + 1;
    *b = *b + a;
}

int main(void) {
    int x = 3, y = 4;
    f(x, &y);
    printf("%d %d\n", x, y);
    return 0;
}`,
    options: ['4 8', '3 8', '3 7', '4 7'],
    answer: 1,
    explain: 'a 是 x 的複製品，函式裡把 a 改成 4，x 還是 3。b 存的是 y 的位址，*b 就是 y 本人，所以 y 變成 4 + 4 = 8。',
    verify: { mode: 'output', program: '{{code}}' },
  },
  {
    id: 'r06',
    type: 'trace',
    topic: '遞迴',
    prompt: '呼叫 f(5) 的回傳值是多少？',
    code: c`int f(int n) {
    if (n <= 1) return 1;
    return f(n - 1) + 2 * f(n - 2);
}`,
    options: ['21', '11', '43', '15'],
    answer: 0,
    explain: '由小算到大最不容易錯：f(0) = f(1) = 1，f(2) = 1 + 2 × 1 = 3，f(3) = 3 + 2 × 1 = 5，f(4) = 5 + 2 × 3 = 11，f(5) = 11 + 2 × 5 = 21。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { printf("%d\n", f(5)); return 0; }
`,
    },
  },
  {
    id: 'r07',
    type: 'trace',
    topic: '陣列與字串',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int a[6] = {3, 1, 4, 1, 5, 9};
for (int i = 1; i < 6; i++)
    a[i] = a[i] + a[i - 1];
printf("%d %d\n", a[3], a[5]);`,
    options: ['1 9', '8 23', '9 14', '9 23'],
    answer: 3,
    explain: '每一格都加上前一格，而前一格已經是加過的值，所以 a 變成前綴和：3、4、8、9、14、23。a[3] 是 9，a[5] 是 23。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r08',
    type: 'trace',
    topic: '陣列與字串',
    prompt: '下面的程式片段會印出什麼？',
    code: c`char s[] = "APCS2026";
int c = 0;
for (int i = 0; s[i] != '\0'; i++)
    if (s[i] >= 'A' && s[i] <= 'Z') c += s[i] - 'A';
printf("%d\n", c);`,
    options: ['4', '39', '35', '31'],
    answer: 2,
    explain: "只有大寫字母會加上它在字母表裡的位置（從 0 開始）：A 是 0、P 是 15、C 是 2、S 是 18，加起來 35。數字字元不在 'A' 到 'Z' 之間，不會加。",
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r09',
    type: 'trace',
    topic: '堆疊與佇列',
    prompt: 'st 是用陣列做的堆疊，top 是目前有幾個數。ops 裡的 0 代表拿出最上面的數並印出，其他的數代表放進堆疊。程式會印出什麼？',
    code: c`int st[10], top = 0;
int ops[8] = {1, 2, 0, 3, 0, 4, 5, 0};
for (int i = 0; i < 8; i++) {
    if (ops[i] == 0) printf("%d ", st[--top]);
    else st[top++] = ops[i];
}
printf("| %d\n", top);`,
    options: ['1 2 4 | 2', '2 3 5 | 2', '2 3 5 | 3', '1 3 5 | 2'],
    answer: 1,
    explain: '放 1、2，拿出 2；放 3，拿出 3；放 4、5，拿出 5。堆疊是後進先出，每次拿的都是最後放進去的。最後堆疊裡還剩 1 和 4，top 是 2。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r10',
    type: 'trace',
    topic: '結構',
    prompt: '下面的程式片段會印出什麼？',
    code: c`struct P { int x, y; };
struct P a = {1, 2}, b;
b = a;
b.x = 10;
a.y = a.x + b.x;
printf("%d %d %d %d\n", a.x, a.y, b.x, b.y);`,
    options: ['10 20 10 2', '1 11 10 11', '10 11 10 2', '1 11 10 2'],
    answer: 3,
    explain: 'b = a 把 a 的內容整份複製給 b，之後兩個是各自獨立的變數。b.x 改成 10 不會影響 a.x；a.y = 1 + 10 = 11；b.y 還是當初複製過來的 2。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r11',
    type: 'trace',
    topic: '排序與搜尋',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int a[5] = {5, 4, 3, 2, 1};
for (int pass = 0; pass < 2; pass++)
    for (int j = 0; j < 4 - pass; j++)
        if (a[j] > a[j + 1]) {
            int t = a[j];
            a[j] = a[j + 1];
            a[j + 1] = t;
        }
for (int i = 0; i < 5; i++) printf("%d ", a[i]);`,
    options: ['3 2 1 4 5', '1 2 3 4 5', '4 3 2 1 5', '3 2 4 1 5'],
    answer: 0,
    explain: '這是只做兩輪的泡沫排序。每一輪會把還沒排好的數裡最大的，一路換到後面：第一輪把 5 換到最後，變成 4 3 2 1 5；第二輪把 4 換到倒數第二格，變成 3 2 1 4 5。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r12',
    type: 'trace',
    topic: '遞迴',
    prompt: '呼叫 p(3) 會印出什麼？',
    code: c`void p(int n) {
    if (n == 0) return;
    printf("%d", n);
    p(n - 1);
    printf("%d", n);
}`,
    options: ['123321', '321321', '321123', '333'],
    answer: 2,
    explain: '每一層先印自己，再呼叫下一層，等下一層全部做完之後再印一次自己。所以先一路往下印出 3、2、1，最底層結束後再倒著回來印 1、2、3。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { p(3); printf("\n"); return 0; }
`,
    },
  },

  // ---------- 程式填空 ----------
  {
    id: 'r13',
    type: 'fill',
    topic: '選擇與重複',
    prompt: '西元年 y 是閏年的規則是：能被 4 整除但不能被 100 整除，或是能被 400 整除。空格應該填什麼？',
    code: c`int leap(int y) {
    return ____;
}`,
    options: ['y % 4 == 0 || y % 100 != 0 && y % 400 == 0', 'y % 4 == 0 && y % 100 == 0 || y % 400 != 0', 'y % 4 == 0 && y % 100 != 0 || y % 400 == 0', 'y % 400 == 0 && y % 4 == 0'],
    codeOptions: true,
    answer: 2,
    explain: '&& 的優先順序比 || 高，所以正確的寫法是「(能被 4 整除而且不能被 100 整除) 或 (能被 400 整除)」。第一個選項會把 1900 當成閏年，最後一個選項會漏掉 2024。不確定優先順序時，自己加上括號最安全。',
    verify: {
      mode: 'fill',
      expect: '0 1 1 0 0',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    int ys[5] = {1900, 2000, 2024, 2023, 2100};
    for (int i = 0; i < 5; i++) printf("%d ", leap(ys[i]));
    return 0;
}
`,
    },
  },
  {
    id: 'r14',
    type: 'fill',
    topic: '陣列與字串',
    prompt: '陣列 a 有 n 個整數。迴圈結束後，best 要是最大值「第一次」出現的位置。空格應該填什麼？',
    code: c`int best = 0;
for (int i = 1; i < n; i++)
    if (____) best = i;`,
    options: ['a[i] >= a[best]', 'a[i] > a[best]', 'a[i] > best', 'a[best] > a[i]'],
    codeOptions: true,
    answer: 1,
    explain: '要比的是數值 a[i] 和目前最大的 a[best]。用 > 時，遇到一樣大的不會換，留下的是第一次出現的位置；用 >= 會一直換到最後一次出現的位置。a[i] > best 拿數值和位置比，沒有意義。',
    verify: {
      mode: 'fill',
      expect: '1',
      program: c`#include <stdio.h>
int main(void) {
    int a[5] = {3, 7, 2, 7, 5};
    int n = 5;
{{code}}
    printf("%d\n", best);
    return 0;
}
`,
    },
  },
  {
    id: 'r15',
    type: 'fill',
    topic: '函式',
    prompt: '用輾轉相除法求正整數 a 和 b 的最大公因數，空格應該填什麼？',
    code: c`int gcd(int a, int b) {
    while (b != 0) {
        int t = ____;
        a = b;
        b = t;
    }
    return a;
}`,
    options: ['b % a', 'a / b', 'b / a', 'a % b'],
    codeOptions: true,
    answer: 3,
    explain: '輾轉相除法：a 和 b 的最大公因數，等於 b 和 a % b 的最大公因數。一直換下去，直到 b 變成 0，那時的 a 就是答案。所以新的 b 是 a % b。',
    verify: {
      mode: 'fill',
      expect: '12 1',
      program: c`#include <stdio.h>
{{code}}
int main(void) { printf("%d %d\n", gcd(84, 36), gcd(17, 5)); return 0; }
`,
    },
  },
  {
    id: 'r16',
    type: 'fill',
    topic: '遞迴',
    prompt: 'fact(n) 要回傳 n!（n ≥ 0，而且 0! = 1）。空格應該填什麼？',
    code: c`long long fact(int n) {
    if (____) return 1;
    return n * fact(n - 1);
}`,
    options: ['n > 0', 'n == 1', 'n == 0', 'n < 0'],
    codeOptions: true,
    answer: 2,
    explain: '終止條件要涵蓋最小的情況 0! = 1。寫成 n == 1 時 fact(5) 算得對，但 fact(0) 會一直往負數遞迴下去；n < 0 會多乘到 0；n > 0 一開始就回傳 1。',
    verify: {
      mode: 'fill',
      expect: '120 1',
      program: c`#include <stdio.h>
{{code}}
int main(void) { printf("%lld %lld\n", fact(5), fact(0)); return 0; }
`,
    },
  },
  {
    id: 'r17',
    type: 'fill',
    topic: '陣列與字串',
    prompt: '要把陣列 a 的 n 個數前後順序倒過來。空格應該填什麼？',
    code: c`for (int i = 0; i < ____; i++) {
    int t = a[i];
    a[i] = a[n - 1 - i];
    a[n - 1 - i] = t;
}`,
    options: ['n', 'n / 2', 'n - 1', 'n / 2 + 1'],
    codeOptions: true,
    answer: 1,
    explain: '每一輪交換頭尾對稱的一對，只要做到一半就全部換好了。跑到 n 會把每一對換兩次，又換回原樣；n / 2 + 1 在 n 是偶數時，會把正中間的那一對多換一次。',
    verify: {
      mode: 'fill',
      expect: '6 5 4 3 2 1\n5 4 3 2 1',
      program: c`#include <stdio.h>
void rev(int a[], int n) {
{{code}}
}
int main(void) {
    int a[6] = {1, 2, 3, 4, 5, 6}, b[5] = {1, 2, 3, 4, 5};
    rev(a, 6);
    rev(b, 5);
    for (int i = 0; i < 6; i++) printf("%d ", a[i]);
    printf("\n");
    for (int i = 0; i < 5; i++) printf("%d ", b[i]);
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r18',
    type: 'fill',
    topic: '堆疊與佇列',
    prompt: 'q 是長度 N 的環狀佇列：head 是最前面那個數的位置，size 是目前有幾個數，用到陣列尾端之後會從開頭繼續用。push 要把 x 放到最後面，空格應該填什麼？',
    code: c`#define N 4
int q[N], head = 0, size = 0;

void push(int x) {
    q[____] = x;
    size++;
}

int pop(void) {
    int x = q[head];
    head = (head + 1) % N;
    size--;
    return x;
}`,
    options: ['(head + size + 1) % N', 'size % N', '(head + 1) % N', '(head + size) % N'],
    codeOptions: true,
    answer: 3,
    explain: '最前面的數在 head，往後數 size 格就是第一個空位；超過陣列尾端要繞回開頭，所以取除以 N 的餘數：(head + size) % N。',
    verify: {
      mode: 'fill',
      expect: '1 2 3 4 5 6',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    push(1); push(2); push(3);
    printf("%d ", pop());
    printf("%d ", pop());
    push(4); push(5); push(6);
    while (size > 0) printf("%d ", pop());
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r19',
    type: 'fill',
    topic: '排序與搜尋',
    prompt: '陣列 a 已經由小到大排好。search 要回傳 x 在 a 裡的位置，找不到時回傳 −1。空格應該填什麼？',
    code: c`int search(int a[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == x) return mid;
        if (____) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    options: ['a[mid] > x', 'a[mid] < x', 'mid < x', 'a[mid] != x'],
    codeOptions: true,
    answer: 1,
    explain: 'a[mid] 比 x 小，代表 x 只可能在 mid 的右邊，所以 lo = mid + 1；否則 x 在左邊，hi = mid − 1。每次都能丟掉一半，這就是二分搜。',
    verify: {
      mode: 'fill',
      expect: '5 0 -1',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    int a[7] = {2, 5, 8, 12, 16, 23, 38};
    printf("%d %d %d\n", search(a, 7, 23), search(a, 7, 2), search(a, 7, 7));
    return 0;
}
`,
    },
  },
  {
    id: 'r20',
    type: 'fill',
    topic: '函式',
    prompt: '呼叫 swap(&x, &y) 要交換 x 和 y 的值。空格應該填什麼？',
    code: c`void swap(int *a, int *b) {
    int t = *a;
    ____;
    *b = t;
}`,
    options: ['a = b', '*b = *a', '*a = *b', 't = *b'],
    codeOptions: true,
    answer: 2,
    explain: 't 先記住 x 的值，接著把 y 的值放進 x（*a = *b），最後把 t 放進 y。a = b 只是讓函式裡的指標 a 改指到 y，x 本身完全沒有變。',
    verify: {
      mode: 'fill',
      expect: '7 3',
      program: c`#include <stdio.h>
{{code}}
int main(void) { int x = 3, y = 7; swap(&x, &y); printf("%d %d\n", x, y); return 0; }
`,
    },
  },
  {
    id: 'r21',
    type: 'fill',
    topic: '陣列與字串',
    prompt: '字串 s 由小寫字母和空白組成，單字之間可能有好幾個空白，開頭和結尾也可能有空白。要算出有幾個單字，空格應該填什麼？',
    code: c`int count = 0;
for (int i = 0; s[i] != '\0'; i++)
    if (s[i] != ' ' && (____)) count++;`,
    options: ["s[i + 1] == ' '", "i > 0 && s[i - 1] == ' '", 'i == 0', "i == 0 || s[i - 1] == ' '"],
    codeOptions: true,
    answer: 3,
    explain: '只在每個單字的第一個字母數一次。第一個字母的前面不是空白，就是字串的開頭。i == 0 要寫在 || 的左邊：左邊成立時右邊不會再算，所以不會去讀 s[-1]。',
    verify: {
      mode: 'fill',
      expect: '3 1',
      program: c`#include <stdio.h>
int words(const char *s) {
{{code}}
    return count;
}
int main(void) {
    printf("%d %d\n", words("  hello world  apcs "), words("one"));
    return 0;
}
`,
    },
  },
  {
    id: 'r22',
    type: 'fill',
    topic: '選擇與重複',
    prompt: '要印出下面的圖形，空格應該填什麼？',
    figure: '*\n***\n*****\n*******',
    code: c`for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= ____; j++) printf("*");
    printf("\n");
}`,
    options: ['i * i', '2 * i - 1', 'i + 2', '2 * i'],
    codeOptions: true,
    answer: 1,
    explain: '四行的星號數是 1、3、5、7，每一行比上一行多 2 個，第 i 行是 2i − 1 個。',
    verify: { mode: 'fill', expect: '*\n***\n*****\n*******', program: MAIN },
  },
  {
    id: 'r23',
    type: 'fill',
    topic: '結構',
    prompt: 'sum 要回傳陣列 s 裡 n 位學生的分數總和。空格應該填什麼？',
    code: c`struct Student {
    int id;
    int score;
};

int sum(struct Student s[], int n) {
    int total = 0;
    for (int i = 0; i < n; i++) total += ____;
    return total;
}`,
    options: ['s[i].id', 's[i].score / n', 's[n - 1].score', 's[i].score'],
    codeOptions: true,
    answer: 3,
    explain: 's[i] 是第 i 位學生，整個是一個 struct，再用 .score 取出他的分數。',
    verify: {
      mode: 'fill',
      expect: '245',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    struct Student s[3] = {{1, 70}, {2, 85}, {3, 90}};
    printf("%d\n", sum(s, 3));
    return 0;
}
`,
    },
  },
  {
    id: 'r24',
    type: 'fill',
    topic: '遞迴',
    prompt: 'bin(n) 要印出正整數 n 的二進位，例如 bin(13) 印出 1101。空格應該填什麼？',
    code: c`void bin(int n) {
    if (n > 1) bin(____);
    printf("%d", n % 2);
}`,
    options: ['n / 2', 'n % 2', 'n - 2', 'n / 4'],
    codeOptions: true,
    answer: 0,
    explain: 'n 的二進位，就是 n / 2 的二進位後面再接上 n % 2。所以先遞迴印出 n / 2 的部分，最後才印出最右邊的一位。',
    verify: {
      mode: 'fill',
      expect: '1101 110',
      program: c`#include <stdio.h>
{{code}}
int main(void) { bin(13); printf(" "); bin(6); printf("\n"); return 0; }
`,
    },
  },

  // ---------- 程式測試與除錯 ----------
  {
    id: 'r25',
    type: 'debug',
    topic: '選擇與重複',
    prompt: 'max3 想回傳三個數裡最大的，但有錯誤。用下列哪一組 a b c 測試，可以發現錯誤？',
    code: c`int max3(int a, int b, int c) {
    if (a > b && a > c) return a;
    if (b > a && b > c) return b;
    return c;
}`,
    options: ['1 2 3', '3 2 1', '2 3 3', '3 3 1'],
    answer: 3,
    explain: 'a 和 b 一樣大、又比 c 大的時候，前兩個條件都因為用了 > 而不成立，最後回傳了 c。把 > 改成 >= 就對了。其他三組都會得到正確的最大值。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int good(int a, int b, int c) { int m = a; if (b > m) m = b; if (c > m) m = c; return m; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int a, b, c;
        sscanf(opt[i], "%d %d %d", &a, &b, &c);
        if (max3(a, b, c) != good(a, b, c)) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r26',
    type: 'debug',
    topic: '資料型態與運算',
    prompt: '這段程式想印出平均 2.33，原本空格的地方寫的是 `double avg = sum / n;`，結果卻印出 2.00。要改成哪一行才會印出 2.33？',
    code: c`int a[3] = {1, 2, 4}, sum = 0, n = 3;
for (int i = 0; i < n; i++) sum += a[i];
____
printf("%.2f\n", avg);`,
    options: ['double avg = (double)(sum / n);', 'double avg = (double)sum / n;', 'double avg = sum / n * 1.0;', 'float avg = sum / n;'],
    codeOptions: true,
    answer: 1,
    explain: 'sum / n 兩邊都是 int，會先做整數除法得到 2，之後再轉成小數也救不回來。要在相除「之前」先把其中一個轉成 double：(double)sum / n。',
    verify: { mode: 'fill', expect: '2.33', program: MAIN },
  },
  {
    id: 'r27',
    type: 'debug',
    topic: '選擇與重複',
    prompt: '這段程式想印出 1 + 2 + … + n，但迴圈的條件寫錯了。用下列哪一個 n 測試，「無法」發現這個錯誤？',
    code: c`int s = 0;
for (int i = 1; i < n; i++) s += i;
printf("%d\n", s);`,
    options: ['1', '5', '0', '10'],
    answer: 2,
    explain: '條件應該是 i <= n，現在少加了 n 本身。n 是 0 時，正確答案是 0，這段程式也印出 0，看不出錯；其他的 n 都會少加一個 n。測試時邊界情況和一般情況都要測。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int buggy(int n) {
    int s = 0;
    for (int i = 1; i < n; i++) s += i;
    return s;
}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int n;
        sscanf(opt[i], "%d", &n);
        if (buggy(n) == n * (n + 1) / 2) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r28',
    type: 'debug',
    topic: '陣列與字串',
    prompt: '這段程式想判斷字串 s 是不是回文（ok 是 1 代表是），但有錯誤。用下列哪一個字串測試，可以發現錯誤？',
    code: c`int len = strlen(s), ok = 1;
for (int i = 0; i < len / 2; i++)
    if (s[i] != s[len - i]) ok = 0;`,
    options: ['ab', 'aba', 'x', 'abc'],
    answer: 1,
    explain: "s[len - i] 少減了 1：i 是 0 時比到的是字串結尾的 '\\0'。不是回文的字串本來就該得到 0，看不出錯；只有一個字母時迴圈根本不會執行。只有像 aba 這種真正的回文，會被誤判成不是。",
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <string.h>
int buggy(const char *s) {
{{code}}
    return ok;
}
int good(const char *s) {
    int len = strlen(s), ok = 1;
    for (int i = 0; i < len / 2; i++)
        if (s[i] != s[len - 1 - i]) ok = 0;
    return ok;
}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++)
        if (buggy(opt[i]) != good(opt[i])) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r29',
    type: 'debug',
    topic: '遞迴',
    prompt: 'sum(n) 想算 1 + 2 + … + n（n ≥ 1）。空格要放哪一個終止條件，才會算對？',
    code: c`int sum(int n) {
    ____
    return n + sum(n - 1);
}`,
    options: ['if (n == 1) return 0;', 'if (n == 0) return 1;', 'if (n > 0) return 0;', 'if (n == 0) return 0;'],
    codeOptions: true,
    answer: 3,
    explain: '遞迴一路減到 0，「0 個數的和」是 0。n == 1 時回傳 0 會少加 1；n == 0 時回傳 1 會多加 1；n > 0 就回傳 0，根本不會往下算。',
    verify: {
      mode: 'fill',
      expect: '15 1',
      program: c`#include <stdio.h>
{{code}}
int main(void) { printf("%d %d\n", sum(5), sum(1)); return 0; }
`,
    },
  },
  {
    id: 'r30',
    type: 'debug',
    topic: '排序與搜尋',
    prompt: 'find 想回傳 x 在陣列 a（n 個數）中第一次出現的位置，找不到時回傳 −1。a 是 {4, 8, 15, 16, 23}。用下列哪一個 x 測試，可以發現錯誤？',
    code: c`int find(int a[], int n, int x) {
    for (int i = 0; i < n - 1; i++)
        if (a[i] == x) return i;
    return -1;
}`,
    options: ['4', '42', '23', '15'],
    answer: 2,
    explain: '迴圈條件 i < n - 1 少檢查了最後一格。x 在最後一格（23）時，會回傳 −1。42 本來就不在陣列裡，回傳 −1 是對的。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int good(int a[], int n, int x) { for (int i = 0; i < n; i++) if (a[i] == x) return i; return -1; }
int main(void) {
    int a[5] = {4, 8, 15, 16, 23};
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int x;
        sscanf(opt[i], "%d", &x);
        if (find(a, 5, x) != good(a, 5, x)) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r31',
    type: 'debug',
    topic: '選擇與重複',
    prompt: '希望 90 分以上印「優秀」，60 到 89 分印「及格」，60 分以下印「不及格」。用下列哪一個分數測試，可以發現這段程式的錯誤？',
    code: c`if (s >= 60) printf("及格\n");
else if (s >= 90) printf("優秀\n");
else printf("不及格\n");`,
    options: ['75', '95', '59', '60'],
    answer: 1,
    explain: '條件由上往下檢查，95 先符合 s >= 60，就印出「及格」，永遠走不到「優秀」那一行。範圍比較小的條件（s >= 90）要放在前面。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int buggy(int s) { if (s >= 60) return 1; else if (s >= 90) return 2; else return 0; }
int good(int s) { if (s >= 90) return 2; else if (s >= 60) return 1; else return 0; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int s;
        sscanf(opt[i], "%d", &s);
        if (buggy(s) != good(s)) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r32',
    type: 'debug',
    topic: '資料型態與運算',
    prompt: '這段程式想印出 a × b。用下列哪一組輸入測試，會印出錯誤的結果？（int 最大是 2147483647）',
    code: c`int a, b;
scanf("%d %d", &a, &b);
long long c = a * b;
printf("%lld\n", c);`,
    options: ['40000 40000', '-46340 46340', '50000 50000', '1000000 2'],
    answer: 2,
    explain: 'a * b 兩邊都是 int，會先用 int 算，結果超過 int 的範圍就溢位了，之後才放進 long long 也來不及。50000 × 50000 = 2500000000 超過 int 的上限；40000 × 40000 = 1600000000 還在範圍內。要寫成 (long long)a * b。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int a, b;
        sscanf(opt[i], "%d %d", &a, &b);
        long long wrapped = (long long)(int)((unsigned)a * (unsigned)b);
        long long exact = (long long)a * b;
        if (wrapped != exact) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r33',
    type: 'debug',
    topic: '堆疊與佇列',
    prompt: 's 只由左右小括號組成。這段程式想判斷括號是否正確配對（ok 是 1 代表正確），但有錯誤。用下列哪一個字串測試，可以發現錯誤？',
    code: c`int depth = 0, ok = 1;
for (int i = 0; s[i] != '\0'; i++) {
    if (s[i] == '(') depth++;
    else depth--;
}
if (depth != 0) ok = 0;`,
    options: ['(()', ')(', '()()', '(())'],
    answer: 1,
    explain: '右括號比左括號先出現時，depth 會暫時變成負的，代表這個右括號找不到配對，但程式只檢查最後是不是 0。「)(」最後 depth 是 0，被誤判成正確。要在迴圈裡加上「depth 小於 0 就判錯」。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int buggy(const char *s) {
{{code}}
    return ok;
}
int good(const char *s) {
    int depth = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == '(') depth++;
        else if (--depth < 0) return 0;
    }
    return depth == 0;
}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++)
        if (buggy(opt[i]) != good(opt[i])) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r34',
    type: 'debug',
    topic: '排序與搜尋',
    prompt: 'a 是由小到大排好的 n 個數。迴圈結束時，lo 要是第一個大於等於 x 的位置（全部都比 x 小時是 n）。空格應該填什麼？',
    code: c`int lo = 0, hi = n;
while (lo < hi) {
    int mid = (lo + hi) / 2;
    if (a[mid] >= x) hi = mid;
    else ____;
}`,
    options: ['lo = mid', 'hi = mid - 1', 'lo = mid + 1', 'lo = hi'],
    codeOptions: true,
    answer: 2,
    explain: 'a[mid] 比 x 小，mid 一定不是答案，答案在 mid 的右邊，所以 lo = mid + 1。寫成 lo = mid 時，lo 和 hi 只差 1 就會停在原地，迴圈永遠結束不了。',
    verify: {
      mode: 'fill',
      expect: '2 5 0 3',
      program: c`#include <stdio.h>
int lb(int a[], int n, int x) {
{{code}}
    return lo;
}
int main(void) {
    int a[5] = {1, 3, 5, 7, 9};
    printf("%d %d %d %d\n", lb(a, 5, 4), lb(a, 5, 10), lb(a, 5, 0), lb(a, 5, 6));
    return 0;
}
`,
    },
  },
  {
    id: 'r35',
    type: 'debug',
    topic: '函式',
    prompt: '這支程式想印出 7，卻印出 0。原因是什麼？',
    code: c`#include <stdio.h>

int total = 0;

void add(int x) {
    int total = 0;
    total += x;
}

int main(void) {
    add(3);
    add(4);
    printf("%d\n", total);
    return 0;
}`,
    options: ['全域變數不能在函式裡修改', 'add 沒有回傳值，所以加法沒有發生', 'add 裡面又宣告了一個同名的區域變數 total，加到的是它', 'printf 印的是 add 最後一次收到的參數'],
    answer: 2,
    explain: 'add 裡的 int total = 0; 宣告了一個新的區域變數，把全域的 total 遮住了。加法加在區域變數上，函式結束它就消失了。把那一行刪掉，加到的就是全域的 total。',
  },
  {
    id: 'r36',
    type: 'debug',
    topic: '陣列與字串',
    prompt: '兩個字串的內容一樣，這段程式卻印出 different。原因是什麼？',
    code: c`char a[10] = "apcs", b[10] = "apcs";
if (a == b) printf("same\n");
else printf("different\n");`,
    options: ["字串最後的 '\\0' 不一樣", 'a == b 比的是兩個陣列的位址，不是內容；比內容要用 strcmp(a, b) == 0', '陣列大小開成 10，比 4 個字母大', 'printf 不能直接印出中文以外的字'],
    answer: 1,
    explain: '陣列的名字在運算式裡代表它的位址。a 和 b 是兩塊不同的記憶體，位址一定不一樣。比較內容要用 <string.h> 的 strcmp，內容相同時回傳 0。',
  },

  // ---------- 程式效能分析 ----------
  {
    id: 'r37',
    type: 'perf',
    topic: '選擇與重複',
    prompt: 'n = 10 時，迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
for (int i = 0; i < n; i++)
    for (int j = i; j < n; j++)
        cnt++;`,
    options: ['100', '45', '55', '50'],
    answer: 2,
    explain: 'i 是 0 時內層跑 10 次，i 是 1 時跑 9 次……i 是 9 時跑 1 次，總共 10 + 9 + … + 1 = 55。大約是 n² / 2，所以還是 O(n²)。',
    verify: { mode: 'output', program: COUNT(10) },
  },
  {
    id: 'r38',
    type: 'perf',
    topic: '選擇與重複',
    prompt: 'n = 1000 時，迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
for (int i = n; i > 0; i /= 2)
    cnt++;`,
    options: ['9', '10', '500', '1000'],
    answer: 1,
    explain: 'i 依序是 1000、500、250、125、62、31、15、7、3、1，再除以 2 變成 0 就停止，一共 10 次。每次減半的迴圈大約跑 log₂n 次。',
    verify: { mode: 'output', program: COUNT(1000) },
  },
  {
    id: 'r39',
    type: 'perf',
    topic: '選擇與重複',
    prompt: '這段程式的時間複雜度是多少？',
    code: c`int cnt = 0;
for (int i = 0; i < n; i++)
    for (int j = 1; j < n; j *= 2)
        cnt++;`,
    options: ['O(n)', 'O(log n)', 'O(n²)', 'O(n log n)'],
    answer: 3,
    explain: '外層跑 n 次；內層的 j 每次乘以 2，大約跑 log₂n 次。總共大約 n × log₂n 次，是 O(n log n)。',
  },
  {
    id: 'r40',
    type: 'perf',
    topic: '遞迴',
    prompt: '呼叫 f(6) 之後，cnt 是多少？（呼叫之前 cnt 是 0）',
    code: c`int cnt = 0;

int f(int n) {
    cnt++;
    if (n <= 1) return n;
    return f(n - 1) + f(n - 2);
}`,
    options: ['15', '13', '7', '25'],
    answer: 3,
    explain: '設 c(n) 是呼叫一次 f(n) 總共會呼叫幾次：c(0) = c(1) = 1，c(n) = 1 + c(n − 1) + c(n − 2)。依序是 3、5、9、15、25。同樣的參數被重複計算很多次，這就是直接遞迴很慢的原因。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { f(6); printf("%d\n", cnt); return 0; }
`,
    },
  },
  {
    id: 'r41',
    type: 'perf',
    topic: '排序與搜尋',
    prompt: 'a 是 0、1、2、…、999 共 1000 個數（a[i] = i），x = 1000。迴圈結束後 steps 是多少？',
    code: c`int lo = 0, hi = n - 1, steps = 0;
while (lo <= hi) {
    int mid = (lo + hi) / 2;
    steps++;
    if (a[mid] == x) break;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}`,
    options: ['11', '9', '500', '10'],
    answer: 3,
    explain: 'x 比每個數都大，每次 lo 都移到 mid 的右邊，範圍大約減半：1000、500、250……，大約 log₂1000 ≈ 10 次之後範圍就空了。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    int n = 1000, x = 1000, a[1000];
    for (int i = 0; i < n; i++) a[i] = i;
{{code}}
    printf("%d\n", steps);
    return 0;
}
`,
    },
  },
  {
    id: 'r42',
    type: 'perf',
    topic: '陣列與字串',
    prompt: '字串 s 的長度是 n。照程式的寫法，每次檢查迴圈條件都會呼叫一次 strlen。這段程式的時間複雜度是多少？',
    code: c`int cnt = 0;
for (int i = 0; i < strlen(s); i++)
    if (s[i] == 'a') cnt++;`,
    options: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'],
    answer: 0,
    explain: "strlen 要從頭數到 '\\0' 才知道長度，每次是 O(n)。它在每一輪的條件裡都被呼叫，一共 n 輪，所以是 O(n²)。先用一個變數存好長度再跑迴圈，就是 O(n)。",
  },
  {
    id: 'r43',
    type: 'perf',
    topic: '選擇與重複',
    prompt: 'n = 4 時，迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= i; j++)
        for (int k = 1; k <= j; k++)
            cnt++;`,
    options: ['64', '20', '10', '24'],
    answer: 1,
    explain: '固定 i 時，內層兩圈一共跑 1 + 2 + … + i 次。i 從 1 到 4 分別是 1、3、6、10，加起來 20。',
    verify: { mode: 'output', program: COUNT(4) },
  },
  {
    id: 'r44',
    type: 'perf',
    topic: '函式',
    prompt: '這支程式會印出什麼？',
    code: c`#include <stdio.h>

int cnt = 0;

int g(int x) {
    int s = 0;
    for (int i = 0; i < x; i++) {
        s++;
        cnt++;
    }
    return s;
}

int main(void) {
    int total = 0;
    for (int i = 1; i <= 5; i++) total += g(i);
    printf("%d %d\n", total, cnt);
    return 0;
}`,
    options: ['5 5', '15 15', '15 5', '25 15'],
    answer: 1,
    explain: 'g(i) 裡的迴圈跑 i 次，回傳 i。i 從 1 到 5，所以 total 和 cnt 都是 1 + 2 + 3 + 4 + 5 = 15。在迴圈裡呼叫函式時，要把函式本身的成本也算進去。',
    verify: { mode: 'output', program: '{{code}}' },
  },
  {
    id: 'r45',
    type: 'perf',
    topic: '排序與搜尋',
    prompt: '這段程式會印出什麼？',
    code: c`int a[5] = {5, 4, 3, 2, 1}, swaps = 0;
for (int i = 0; i < 4; i++)
    for (int j = 0; j < 4 - i; j++)
        if (a[j] > a[j + 1]) {
            int t = a[j];
            a[j] = a[j + 1];
            a[j + 1] = t;
            swaps++;
        }
printf("%d\n", swaps);`,
    options: ['5', '20', '10', '25'],
    answer: 2,
    explain: '泡沫排序每交換一次，剛好消掉一對「前面比後面大」的數。5 4 3 2 1 任兩個都是前大後小，一共 5 × 4 ÷ 2 = 10 對，所以交換 10 次。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r46',
    type: 'perf',
    topic: '遞迴',
    prompt: '呼叫 f(8) 之後，cnt 是多少？（呼叫之前 cnt 是 0）',
    code: c`int cnt = 0;

void f(int n) {
    cnt++;
    if (n <= 1) return;
    f(n / 2);
    f(n / 2);
}`,
    options: ['8', '15', '16', '7'],
    answer: 1,
    explain: 'f(8) 呼叫兩次 f(4)，每個 f(4) 呼叫兩次 f(2)，每個 f(2) 呼叫兩次 f(1)。一共 1 + 2 + 4 + 8 = 15 次。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { f(8); printf("%d\n", cnt); return 0; }
`,
    },
  },
  {
    id: 'r47',
    type: 'perf',
    topic: '資料型態與運算',
    prompt: 'n 是 1000000（一百萬）。電腦一秒大約能做 10⁸ 次簡單運算，下列哪一種複雜度的程式最有可能在 1 秒內執行完？',
    options: ['O(n²)', 'O(n log n)', 'O(n³)', 'O(2ⁿ)'],
    answer: 1,
    explain: 'n log n 大約是 10⁶ × 20 = 2 × 10⁷，在一秒以內；n² 是 10¹²，要好幾個小時；n³ 和 2ⁿ 更不用說。',
  },
  {
    id: 'r48',
    type: 'perf',
    topic: '選擇與重複',
    prompt: 'n = 50 時，迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
for (int i = 1; i * i <= n; i++)
    cnt++;`,
    options: ['8', '25', '7', '50'],
    answer: 2,
    explain: 'i 從 1 開始，只要 i × i 不超過 50 就繼續。7 × 7 = 49 還可以，8 × 8 = 64 超過了，所以跑了 7 次。這種迴圈大約跑 √n 次。',
    verify: { mode: 'output', program: COUNT(50) },
  },

  // ---------- 解析計算邏輯 ----------
  {
    id: 'r49',
    type: 'logic',
    topic: '函式',
    prompt: 'n 是正整數，f(n) 的功能是什麼？',
    code: c`int f(int n) {
    int r = 0;
    while (n > 0) {
        r = r * 10 + n % 10;
        n /= 10;
    }
    return r;
}`,
    options: ['n 的各位數字和', '把 n 的數字順序倒過來', 'n 有幾位數', 'n 除以 10 的餘數'],
    answer: 1,
    explain: '每一輪取出 n 的個位數（n % 10），接在 r 的後面（r × 10 再加上它），再把 n 的個位數去掉。例如 f(123)：r 依序是 3、32、321。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int digitSum(int n) { int s = 0; while (n > 0) { s += n % 10; n /= 10; } return s; }
int digitCount(int n) { int k = 0; while (n > 0) { k++; n /= 10; } return k; }
int reversed(int n) { char b[16]; int k = sprintf(b, "%d", n), r = 0; for (int i = k - 1; i >= 0; i--) r = r * 10 + (b[i] - '0'); return r; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int n = 1; n <= 5000; n++) {
        if (f(n) != digitSum(n)) ok[0] = 0;
        if (f(n) != reversed(n)) ok[1] = 0;
        if (f(n) != digitCount(n)) ok[2] = 0;
        if (f(n) != n % 10) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r50',
    type: 'logic',
    topic: '選擇與重複',
    prompt: 'n 是正整數，什麼情況下會印出 YES？',
    code: c`int ok = 1;
for (int i = 2; i * i <= n; i++)
    if (n % i == 0) ok = 0;
if (ok && n > 1) printf("YES\n");`,
    options: ['n 是偶數', 'n 是完全平方數', 'n 是奇數', 'n 是質數'],
    answer: 3,
    explain: '迴圈檢查 2 到 √n 之間有沒有 n 的因數，有的話 ok 變成 0。大於 1、又沒有這種因數的數就是質數。只檢查到 √n 就夠了：如果 n = p × q 而且 p ≤ q，p 一定不超過 √n。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int test(int n) {
    int ok = 1;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) ok = 0;
    return ok && n > 1;
}
int isPrime(int n) { if (n < 2) return 0; for (int d = 2; d < n; d++) if (n % d == 0) return 0; return 1; }
int isSquare(int n) { for (int r = 0; r * r <= n; r++) if (r * r == n) return 1; return 0; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int n = 1; n <= 3000; n++) {
        int t = test(n);
        if (t != (n % 2 == 0)) ok[0] = 0;
        if (t != isSquare(n)) ok[1] = 0;
        if (t != (n % 2 == 1)) ok[2] = 0;
        if (t != isPrime(n)) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r51',
    type: 'logic',
    topic: '遞迴',
    prompt: 'a、b 都是正整數，f(a, b) 的功能是什麼？',
    code: c`int f(int a, int b) {
    if (b == 0) return a;
    return f(b, a % b);
}`,
    options: ['a 和 b 的最大公因數', 'a 和 b 的最小公倍數', 'a 除以 b 的商', 'a 和 b 之中比較小的數'],
    answer: 0,
    explain: '這是用遞迴寫的輾轉相除法：a 和 b 的最大公因數，等於 b 和 a % b 的最大公因數，直到第二個數是 0。例如 f(12, 18) → f(18, 12) → f(12, 6) → f(6, 0) = 6。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int gcdSlow(int a, int b) { for (int d = a < b ? a : b; d >= 1; d--) if (a % d == 0 && b % d == 0) return d; return 1; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int a = 1; a <= 60; a++)
        for (int b = 1; b <= 60; b++) {
            int g = gcdSlow(a, b);
            if (f(a, b) != g) ok[0] = 0;
            if (f(a, b) != a / g * b) ok[1] = 0;
            if (f(a, b) != a / b) ok[2] = 0;
            if (f(a, b) != (a < b ? a : b)) ok[3] = 0;
        }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r52',
    type: 'logic',
    topic: '陣列與字串',
    prompt: '陣列 a 有 n 個（n ≥ 2）互不相同的正整數。迴圈結束後，y 是什麼？',
    code: c`int x = a[0], y = 0;
for (int i = 1; i < n; i++) {
    if (a[i] > x) {
        y = x;
        x = a[i];
    } else if (a[i] > y) {
        y = a[i];
    }
}`,
    options: ['最大的數', '最小的數', '第二大的數', '第二小的數'],
    answer: 2,
    explain: 'x 一直記著目前最大的數。遇到更大的數時，原本最大的就變成第二大，存進 y；遇到比 x 小但比 y 大的數，就更新 y。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 12345;
    for (int t = 0; t < 2000; t++) {
        int n = 2 + t % 7, a[10];
        for (int i = 0; i < n; i++) {
            int v, dup;
            do {
                seed = seed * 1103515245u + 12345u;
                v = 1 + (int)((seed >> 16) % 50);
                dup = 0;
                for (int j = 0; j < i; j++) if (a[j] == v) dup = 1;
            } while (dup);
            a[i] = v;
        }
{{code}}
        int b[10];
        for (int i = 0; i < n; i++) b[i] = a[i];
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                if (b[j] < b[i]) { int tmp = b[i]; b[i] = b[j]; b[j] = tmp; }
        if (y != b[n - 1]) ok[0] = 0;
        if (y != b[0]) ok[1] = 0;
        if (y != b[n - 2]) ok[2] = 0;
        if (y != b[1]) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r53',
    type: 'logic',
    topic: '資料型態與運算',
    prompt: 'n 是整數，什麼情況下會印出 Y？',
    code: c`if (n > 0 && (n & (n - 1)) == 0) printf("Y\n");`,
    options: ['n 是偶數', 'n 是 4 的倍數', 'n 是奇數', 'n 是 2 的次方（1、2、4、8……）'],
    answer: 3,
    explain: 'n − 1 會把 n 最右邊的那個 1 變成 0，它右邊的 0 都變成 1。所以 n & (n − 1) 是把 n 最右邊的 1 拿掉。結果是 0，代表 n 的二進位只有一個 1，也就是 2 的次方。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int test(int n) { return n > 0 && (n & (n - 1)) == 0; }
int isPow2(int n) { for (int p = 1; p > 0 && p <= n; p *= 2) if (p == n) return 1; return 0; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int n = -50; n <= 5000; n++) {
        int t = test(n);
        if (t != (n % 2 == 0)) ok[0] = 0;
        if (t != (n % 4 == 0)) ok[1] = 0;
        if (t != (n % 2 != 0)) ok[2] = 0;
        if (t != isPow2(n)) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r54',
    type: 'logic',
    topic: '遞迴',
    prompt: 'f(3, 3) 的回傳值是多少？',
    code: c`int f(int r, int c) {
    if (r == 0 || c == 0) return 1;
    return f(r - 1, c) + f(r, c - 1);
}`,
    options: ['9', '6', '20', '15'],
    answer: 2,
    explain: 'f(r, c) 是在方格上從 (0, 0) 只往右或往下走到 (r, c) 的走法數：最後一步不是從上面來就是從左邊來。由小算到大：f(1, 1) = 2、f(2, 2) = 6、f(3, 3) = 20。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { printf("%d\n", f(3, 3)); return 0; }
`,
    },
  },
  {
    id: 'r55',
    type: 'logic',
    topic: '堆疊與佇列',
    prompt: '依序把 1、2、3、4 放進一個堆疊，放的過程中可以隨時把最上面的數拿出來。下列哪一個「不可能」是拿出來的順序？',
    options: ['1 2 3 4', '3 1 2 4', '2 1 4 3', '4 3 2 1'],
    answer: 1,
    explain: '要第一個拿出 3，必須先放進 1、2、3。拿出 3 之後，堆疊裡由下到上是 1、2，下一個能拿出來的只有 2（或是先放 4 再拿 4），不可能是 1。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int possible(const char *s) {
    int st[10], top = 0, next = 1, x, used;
    while (sscanf(s, "%d%n", &x, &used) == 1) {
        s += used;
        while (next <= x) st[top++] = next++;
        if (top == 0 || st[top - 1] != x) return 0;
        top--;
    }
    return 1;
}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) if (!possible(opt[i])) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r56',
    type: 'logic',
    topic: '堆疊與佇列',
    prompt: '佇列一開始從前到後是 1、2、3、4、5。重複 6 次下面的動作：拿出最前面的數，如果是奇數就放回最後面，偶數就丟掉。最後佇列從前到後是什麼？',
    options: ['1 3 5', '3 5 1', '5 1 3', '3 5'],
    answer: 1,
    explain: '1 放回後面，2 丟掉，3 放回，4 丟掉，5 放回，1 再放回一次。佇列依序是 23451、3451、4513、513、135、351。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    int q[100], head = 0, tail = 0;
    for (int v = 1; v <= 5; v++) q[tail++] = v;
    for (int k = 0; k < 6; k++) {
        int x = q[head++];
        if (x % 2 == 1) q[tail++] = x;
    }
    for (int i = head; i < tail; i++) printf("%d%s", q[i], i + 1 < tail ? " " : "\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r57',
    type: 'logic',
    topic: '資料型態與運算',
    prompt: 'x 是非負整數。下列哪一個運算式的值，一定等於 x 除以 4 的餘數？',
    options: ['x >> 2', 'x & 3', 'x & 4', 'x | 3'],
    codeOptions: true,
    answer: 1,
    explain: '除以 4 的餘數只由二進位最右邊兩位決定（4 = 2²）。3 的二進位是 11，x & 3 正好只留下最右邊兩位。x >> 2 是 x 除以 4 的商。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int x = 0; x <= 10000; x++) {
        if ((x >> 2) != x % 4) ok[0] = 0;
        if ((x & 3) != x % 4) ok[1] = 0;
        if ((x & 4) != x % 4) ok[2] = 0;
        if ((x | 3) != x % 4) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r58',
    type: 'logic',
    topic: '排序與搜尋',
    prompt: '陣列 a 有 n 個整數（n ≥ 2）。這段程式執行完之後，下列哪一個敘述一定成立？',
    code: c`for (int i = 0; i < n - 1; i++)
    if (a[i] > a[i + 1]) {
        int t = a[i];
        a[i] = a[i + 1];
        a[i + 1] = t;
    }`,
    options: ['陣列已經由小到大排好', '最大的數在最後一格', '最小的數在第一格', '最大的數在第一格'],
    answer: 1,
    explain: '由左往右，每次把相鄰兩個裡比較大的往右換。最大的數一旦被碰到，就會一路被換到最後一格。其他的數最多只往左移一格，不一定排好，例如 3 2 1 會變成 2 1 3。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 777;
    for (int t = 0; t < 3000; t++) {
        int n = 2 + t % 8, a[10], mx = -1, mn = 1000;
        for (int i = 0; i < n; i++) {
            seed = seed * 1103515245u + 12345u;
            a[i] = (int)((seed >> 16) % 20);
            if (a[i] > mx) mx = a[i];
            if (a[i] < mn) mn = a[i];
        }
{{code}}
        int sorted = 1;
        for (int i = 0; i + 1 < n; i++) if (a[i] > a[i + 1]) sorted = 0;
        if (!sorted) ok[0] = 0;
        if (a[n - 1] != mx) ok[1] = 0;
        if (a[0] != mn) ok[2] = 0;
        if (a[0] != mx) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r59',
    type: 'logic',
    topic: '函式',
    prompt: 'a、b 是不大的非負整數，f(a, b) 的功能是什麼？',
    code: c`int f(int a, int b) {
    int r = 1;
    while (b > 0) {
        if (b % 2 == 1) r = r * a;
        a = a * a;
        b /= 2;
    }
    return r;
}`,
    options: ['a 乘以 b', 'b 的 a 次方', 'a 的 b 次方', 'a 的平方再乘以 b'],
    answer: 2,
    explain: '這是快速冪：把 b 看成二進位，每一輪 a 自己平方一次（a¹、a²、a⁴……），b 的那一位是 1 就把它乘進 r。例如 b = 5 是二進位 101，r = a¹ × a⁴ = a⁵。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int power(int x, int k) { int r = 1; for (int i = 0; i < k; i++) r *= x; return r; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int a = 0; a <= 3; a++)
        for (int b = 0; b <= 10; b++) {
            int v = f(a, b);
            if (v != a * b) ok[0] = 0;
            if (v != power(b, a)) ok[1] = 0;
            if (v != power(a, b)) ok[2] = 0;
            if (v != a * a * b) ok[3] = 0;
        }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r60',
    type: 'logic',
    topic: '陣列與字串',
    prompt: '字串 s 只由小寫英文字母組成。什麼情況下會印出 YES？',
    code: c`int c[26] = {0}, k = 0;
for (int i = 0; s[i] != '\0'; i++) c[s[i] - 'a']++;
for (int i = 0; i < 26; i++)
    if (c[i] % 2 == 1) k++;
if (k <= 1) printf("YES\n");`,
    options: ['s 本身是回文', 's 的每個字母都出現偶數次', 's 的字母重新排列之後，可以排成回文', 's 只有一種字母'],
    answer: 2,
    explain: 'k 是「出現奇數次的字母」有幾種。回文左右對稱，每種字母都要能左右成對，最多只有一種字母可以多出一個，放在正中間。所以 k ≤ 1 時，可以排成回文。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <string.h>
int test(const char *s) {
    int c[26] = {0}, k = 0;
    for (int i = 0; s[i] != '\0'; i++) c[s[i] - 'a']++;
    for (int i = 0; i < 26; i++)
        if (c[i] % 2 == 1) k++;
    return k <= 1;
}
int isPal(const char *s) { int n = strlen(s); for (int i = 0; i < n / 2; i++) if (s[i] != s[n - 1 - i]) return 0; return 1; }
int anyPal(char *s, int k, int n) {
    if (k == n) return isPal(s);
    for (int i = k; i < n; i++) {
        char t = s[k]; s[k] = s[i]; s[i] = t;
        int r = anyPal(s, k + 1, n);
        t = s[k]; s[k] = s[i]; s[i] = t;
        if (r) return 1;
    }
    return 0;
}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    char s[8];
    for (int len = 1; len <= 5; len++) {
        int total = 1;
        for (int i = 0; i < len; i++) total *= 3;
        for (int code = 0; code < total; code++) {
            int x = code, kinds[3] = {0, 0, 0}, even = 1;
            for (int i = 0; i < len; i++) { s[i] = 'a' + x % 3; kinds[x % 3]++; x /= 3; }
            s[len] = '\0';
            for (int j = 0; j < 3; j++) if (kinds[j] % 2 == 1) even = 0;
            int one = (kinds[0] > 0) + (kinds[1] > 0) + (kinds[2] > 0) == 1;
            int t = test(s);
            char tmp[8];
            strcpy(tmp, s);
            if (t != isPal(s)) ok[0] = 0;
            if (t != even) ok[1] = 0;
            if (t != anyPal(tmp, 0, len)) ok[2] = 0;
            if (t != one) ok[3] = 0;
        }
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
];
