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

  // ===================== 第二批 =====================
  // ---------- 程式運行追蹤 ----------
  {
    id: 'r61',
    type: 'trace',
    topic: '選擇與重複',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int x = 2, s = 0;
switch (x) {
    case 1: s += 1;
    case 2: s += 2;
    case 3: s += 3;
        break;
    case 4: s += 4;
}
printf("%d\n", s);`,
    options: ['2', '5', '9', '6'],
    answer: 1,
    explain: 'switch 從符合的 case 開始執行，沒有遇到 break 就會一路往下執行下一個 case。從 case 2 開始加了 2，接著執行 case 3 加了 3，遇到 break 才離開，所以 s 是 5。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r62',
    type: 'trace',
    topic: '資料型態與運算',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int a = 0, b = 0;
if (a++ > 0 && b++ > 0) printf("X");
if (a++ > 0 || b++ > 0) printf("Y");
printf(" %d %d\n", a, b);`,
    options: ['Y 2 0', 'XY 2 2', 'Y 2 1', ' 2 0'],
    answer: 0,
    explain: '第一個 if：a++ > 0 用的是 a 原本的 0，不成立，&& 左邊不成立時右邊不會再算，所以 b++ 沒有執行。第二個 if：這次 a 是 1，1 > 0 成立，|| 左邊成立時右邊也不會算。最後 a 加了兩次是 2，b 還是 0。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r63',
    type: 'trace',
    topic: '陣列與字串',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int g[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 10}};
int s = 0;
for (int i = 0; i < 3; i++)
    s += g[i][2 - i];
printf("%d\n", s);`,
    options: ['16', '15', '12', '45'],
    answer: 1,
    explain: 'i 是 0、1、2 時，取的是 g[0][2]、g[1][1]、g[2][0]，也就是從右上到左下的斜線：3 + 5 + 7 = 15。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r64',
    type: 'trace',
    topic: '函式',
    prompt: '主程式執行 `int s = 0; for (int i = 0; i < 3; i++) s += counter();` 之後，s 是多少？',
    code: c`int counter(void) {
    static int c = 0;
    c++;
    return c;
}`,
    options: ['3', '6', '1', '0'],
    answer: 1,
    explain: 'static 區域變數只在第一次執行時設定為 0，之後每次呼叫都保留上一次的值。三次呼叫分別回傳 1、2、3，加起來是 6。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { int s = 0; for (int i = 0; i < 3; i++) s += counter(); printf("%d\n", s); return 0; }
`,
    },
  },
  {
    id: 'r65',
    type: 'trace',
    topic: '遞迴',
    prompt: '陣列 a 是 {1, 2, 3}。呼叫 f(a, 3) 的回傳值是多少？',
    code: c`int f(int a[], int n) {
    if (n == 0) return 0;
    return a[n - 1] + f(a, n - 1) * 2;
}`,
    options: ['6', '11', '17', '14'],
    answer: 1,
    explain: '由小算到大：f(a, 0) = 0，f(a, 1) = 1 + 0 × 2 = 1，f(a, 2) = 2 + 1 × 2 = 4，f(a, 3) = 3 + 4 × 2 = 11。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { int a[3] = {1, 2, 3}; printf("%d\n", f(a, 3)); return 0; }
`,
    },
  },
  {
    id: 'r66',
    type: 'trace',
    topic: '堆疊與佇列',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int q[4], head = 0, tail = 0;
for (int i = 1; i <= 6; i++) {
    q[tail] = i;
    tail = (tail + 1) % 4;
    if (i % 2 == 0) head = (head + 1) % 4;
}
printf("%d %d %d\n", head, tail, q[head]);`,
    options: ['3 2 4', '3 6 4', '2 2 3', '3 2 6'],
    answer: 0,
    explain: 'tail 每輪加 1，走到 4 就繞回 0：依序把 1 到 6 放在 q[0]、q[1]、q[2]、q[3]、q[0]、q[1]，最後 tail 是 2。head 只在 i 是偶數時前進，一共 3 次，是 3。q[3] 放的是 4，後來沒有被蓋掉。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- 程式填空 ----------
  {
    id: 'r67',
    type: 'fill',
    topic: '陣列與字串',
    prompt: '要數出小寫字串 s 裡母音（a、e、i、o、u）的個數。空格應該填什麼？',
    code: c`int count = 0;
for (int i = 0; s[i] != '\0'; i++)
    if (____) count++;`,
    options: [
      "s[i] == 'a' || 'e' || 'i' || 'o' || 'u'",
      "s[i] >= 'a' && s[i] <= 'u'",
      "s[i] == 'a' || s[i] == 'e' || s[i] == 'i' || s[i] == 'o' || s[i] == 'u'",
      "s[i] == 'a' && s[i] == 'e' && s[i] == 'i' && s[i] == 'o' && s[i] == 'u'",
    ],
    codeOptions: true,
    answer: 2,
    explain: "每一個比較都要寫完整。第一個選項的 'e' 本身不是 0，會被當成「成立」，所以每個字母都被算進去；用 && 串起來則永遠不可能同時成立。",
    verify: {
      mode: 'fill',
      expect: '3 4',
      program: c`#include <stdio.h>
int vowels(const char *s) {
{{code}}
    return count;
}
int main(void) { printf("%d %d\n", vowels("programming"), vowels("queue")); return 0; }
`,
    },
  },
  {
    id: 'r68',
    type: 'fill',
    topic: '排序與搜尋',
    prompt: '選擇排序：每一輪從剩下的數裡找出最小的，換到第 i 格。要由小到大排好，空格應該填什麼？',
    code: c`for (int i = 0; i < n - 1; i++) {
    int m = i;
    for (int j = i + 1; j < n; j++)
        if (____) m = j;
    int t = a[i];
    a[i] = a[m];
    a[m] = t;
}`,
    options: ['a[j] > a[m]', 'a[j] < a[i]', 'j < m', 'a[j] < a[m]'],
    codeOptions: true,
    answer: 3,
    explain: 'm 記著目前找到最小的數在哪裡，所以要拿 a[j] 和 a[m] 比，比較小就換成 j。a[j] < a[i] 比的對象一直是第 i 格，找到的不一定是最小的；a[j] > a[m] 會排成由大到小。',
    verify: {
      mode: 'fill',
      expect: '1 2 3 5 7 9',
      program: c`#include <stdio.h>
int main(void) {
    int a[6] = {5, 2, 9, 1, 7, 3}, n = 6;
{{code}}
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r69',
    type: 'fill',
    topic: '函式',
    prompt: 'isPal(s) 在字串 s 是回文時回傳 1，否則回傳 0。空格應該填什麼？',
    code: c`int isPal(const char *s) {
    int n = strlen(s);
    for (int i = 0; i < n / 2; i++)
        if (s[i] != s[n - 1 - i]) return 0;
    return ____;
}`,
    options: ['0', '1', 'n % 2', 'n / 2'],
    codeOptions: true,
    answer: 1,
    explain: '只要有一對不一樣，迴圈裡就已經回傳 0。能走到最後一行，代表每一對都一樣，所以回傳 1。',
    verify: {
      mode: 'fill',
      expect: '1 0 1 1',
      program: c`#include <stdio.h>
#include <string.h>
{{code}}
int main(void) { printf("%d %d %d %d\n", isPal("racecar"), isPal("abca"), isPal("abba"), isPal("x")); return 0; }
`,
    },
  },
  {
    id: 'r70',
    type: 'fill',
    topic: '遞迴',
    prompt: 'power(a, b) 用「先算一半」的方法計算 a 的 b 次方（b ≥ 0）。空格應該填什麼？',
    code: c`long long power(long long a, int b) {
    if (b == 0) return 1;
    long long h = power(a, b / 2);
    if (b % 2 == 0) return h * h;
    return ____;
}`,
    options: ['h * a', 'h * h + a', 'h * h * a', 'h * h * b'],
    codeOptions: true,
    answer: 2,
    explain: 'h 是 a 的 b / 2 次方。b 是奇數時，b = 2 × (b / 2) + 1，所以 a 的 b 次方 = h × h × a。',
    verify: {
      mode: 'fill',
      expect: '1024 243 5',
      program: c`#include <stdio.h>
{{code}}
int main(void) { printf("%lld %lld %lld\n", power(2, 10), power(3, 5), power(5, 1)); return 0; }
`,
    },
  },
  {
    id: 'r71',
    type: 'fill',
    topic: '結構',
    prompt: 'deposit 要把 x 元存進 p 指到的帳戶。空格應該填什麼？',
    code: c`struct Account {
    int id;
    int money;
};

void deposit(struct Account *p, int x) {
    ____ += x;
}`,
    options: ['p.money', 'p->money', '*p.money', 'p->id'],
    codeOptions: true,
    answer: 1,
    explain: 'p 是指標，要先找到它指的 struct 再取欄位：(*p).money，簡寫成 p->money。*p.money 的 . 比 * 先算，變成 *(p.money)，無法編譯。',
    verify: {
      mode: 'fill',
      expect: '7 175',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    struct Account a = {7, 100};
    deposit(&a, 50);
    deposit(&a, 25);
    printf("%d %d\n", a.id, a.money);
    return 0;
}
`,
    },
  },
  {
    id: 'r72',
    type: 'fill',
    topic: '堆疊與佇列',
    prompt: 's 是只有一位數和 + - * 的後序運算式，例如 "34+2*" 代表 (3 + 4) × 2。程式用堆疊計算它的值，空格應該填什麼？',
    code: c`int st[50], top = 0;
for (int i = 0; s[i] != '\0'; i++) {
    char ch = s[i];
    if (ch >= '0' && ch <= '9') {
        st[top++] = ch - '0';
    } else {
        int b = st[--top], a = st[--top];
        if (ch == '+') st[top++] = a + b;
        else if (ch == '-') st[top++] = ____;
        else st[top++] = a * b;
    }
}`,
    options: ['b - a', 'a - b', 'a + b', '-a - b'],
    codeOptions: true,
    answer: 1,
    explain: '先拿出來的 b 是後放進去的，也就是運算符號右邊的數；再拿出來的 a 是左邊的數。所以 "93-" 是 9 − 3，要寫 a - b。',
    verify: {
      mode: 'fill',
      expect: '6 18 -5',
      program: c`#include <stdio.h>
int eval(const char *s) {
{{code}}
    return st[0];
}
int main(void) { printf("%d %d %d\n", eval("93-"), eval("82-3*"), eval("123*-")); return 0; }
`,
    },
  },

  // ---------- 程式測試與除錯 ----------
  {
    id: 'r73',
    type: 'debug',
    topic: '選擇與重複',
    prompt: '這段程式想印出非負整數 n 有幾位數。用下列哪一個 n 測試，可以發現錯誤？',
    code: c`int digits = 0;
while (n > 0) {
    digits++;
    n /= 10;
}
printf("%d\n", digits);`,
    options: ['7', '10', '0', '999'],
    answer: 2,
    explain: 'n 是 0 時迴圈一次都不會執行，印出 0，但 0 是一位數。其他的 n 都算得對。可以改用 do-while，或先特別處理 n 是 0 的情況。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int buggy(int n) { int digits = 0; while (n > 0) { digits++; n /= 10; } return digits; }
int good(int n) { int d = 1; while (n > 9) { d++; n /= 10; } return d; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int n;
        sscanf(opt[i], "%d", &n);
        if (buggy(n) != good(n)) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r74',
    type: 'debug',
    topic: '陣列與字串',
    prompt: '陣列 int cnt[10] 要記錄 a 裡 1 到 10 各出現幾次：cnt[0] 記 1、cnt[1] 記 2……cnt[9] 記 10。原本空格寫的是 `cnt[a[i]]++;`，遇到 10 就超出陣列範圍了。要改成哪一行？',
    code: c`for (int i = 0; i < n; i++)
    ____`,
    options: ['cnt[a[i]]++;', 'cnt[a[i] - 1]++;', 'cnt[a[i] + 1]++;', 'cnt[i]++;'],
    codeOptions: true,
    answer: 1,
    explain: '數值 v 要記在 cnt[v − 1]，1 對到 cnt[0]，10 對到 cnt[9]，剛好用完 10 格。值的範圍不是從 0 開始時，索引要記得減掉起點。',
    verify: {
      mode: 'fill',
      expect: '1 0 2 0 0 0 1 0 0 3',
      program: c`#include <stdio.h>
int main(void) {
    int a[7] = {3, 10, 1, 3, 10, 10, 7}, n = 7;
    int cnt[12] = {0};
{{code}}
    for (int k = 0; k < 10; k++) printf("%d ", cnt[k]);
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r75',
    type: 'debug',
    topic: '函式',
    prompt: 'sumArray 第一次呼叫的結果正確，第二次之後就錯了。在空格加上哪一行，才能每次都算對？',
    code: c`int total = 0;

int sumArray(int a[], int n) {
    ____
    for (int i = 0; i < n; i++) total += a[i];
    return total;
}`,
    options: ['static int total = 0;', 'int t = 0;', 'int total = 0;', 'total += 0;'],
    codeOptions: true,
    answer: 2,
    explain: '全域變數 total 在呼叫之間會一直保留，第二次呼叫會接著上一次的總和繼續加。在函式裡宣告一個區域變數 total，每次呼叫都從 0 開始。static 區域變數只在第一次呼叫時設定為 0，問題一樣存在。',
    verify: {
      mode: 'fill',
      expect: '6 30',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    int a[3] = {1, 2, 3}, b[2] = {10, 20};
    int x = sumArray(a, 3);
    int y = sumArray(b, 2);
    printf("%d %d\n", x, y);
    return 0;
}
`,
    },
  },
  {
    id: 'r76',
    type: 'debug',
    topic: '遞迴',
    prompt: 'f(n) 想算 n + (n − 2) + (n − 4) + …，一直加到 1 或 2 為止（n ≥ 1）。用下列哪一個 n 測試，會發現程式停不下來？',
    code: c`int f(int n) {
    if (n == 0) return 0;
    return n + f(n - 2);
}`,
    options: ['4', '10', '7', '2'],
    answer: 2,
    explain: '每次減 2，偶數會剛好減到 0 停下來；奇數會跳過 0，變成 −1、−3……一直遞迴下去，直到程式當掉。終止條件要寫成 n <= 0。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int n;
        sscanf(opt[i], "%d", &n);
        while (n > 0) n -= 2;
        if (n != 0) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r77',
    type: 'debug',
    topic: '陣列與字串',
    prompt: '這段程式想在字串 a 和 b 內容相同時印出 same，結果剛好相反。原因是什麼？',
    code: c`if (strcmp(a, b)) printf("same\n");
else printf("different\n");`,
    options: ['strcmp 在兩個字串相同時回傳 0，0 被當成條件不成立', 'strcmp 只能比較長度一樣的字串', '要先用 strlen 算出長度才能比較', 'a 和 b 要用 == 比較才對'],
    answer: 0,
    explain: 'strcmp 依字典順序比較：a 比較小回傳負數，相同回傳 0，比較大回傳正數。相同時是 0，在 if 裡被當成不成立。要寫成 strcmp(a, b) == 0。',
  },
  {
    id: 'r78',
    type: 'debug',
    topic: '排序與搜尋',
    prompt: '下面的插入排序想把陣列由小到大排好，但有錯誤。用下列哪一組資料測試，可以發現錯誤？',
    code: c`for (int i = 1; i < n; i++) {
    int x = a[i], j = i - 1;
    while (j > 0 && a[j] > x) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = x;
}`,
    options: ['1 2 3 4', '1 3 2 4', '2 1 3 4', '1 4 3 2'],
    answer: 2,
    explain: '條件 j > 0 讓 j 最小只到 1，第 0 格永遠不會被往後移，所以比第 0 格小的數放不到最前面。只有最小的數一開始不在第 0 格時才看得出錯。要寫成 j >= 0。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
void sortBuggy(int a[], int n) {
{{code}}
}
void sortGood(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int x = a[i], j = i - 1;
        while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }
        a[j + 1] = x;
    }
}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int a[4], b[4], diff = 0;
        sscanf(opt[i], "%d %d %d %d", &a[0], &a[1], &a[2], &a[3]);
        for (int k = 0; k < 4; k++) b[k] = a[k];
        sortBuggy(a, 4);
        sortGood(b, 4);
        for (int k = 0; k < 4; k++) if (a[k] != b[k]) diff = 1;
        if (diff) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },

  // ---------- 程式效能分析 ----------
  {
    id: 'r79',
    type: 'perf',
    topic: '選擇與重複',
    prompt: 'n = 12 時，迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
for (int i = 1; i <= n; i++)
    for (int j = 0; j < n; j += i)
        cnt++;`,
    options: ['144', '41', '35', '78'],
    answer: 1,
    explain: '內層每次跳 i 格，跑的次數是 12 ÷ i 無條件進位：12、6、4、3、3、2、2、2、2、2、2、1，加起來 41。一般來說總共大約 n × (1 + 1/2 + 1/3 + … + 1/n)，是 O(n log n)，比 O(n²) 少很多。',
    verify: { mode: 'output', program: COUNT(12) },
  },
  {
    id: 'r80',
    type: 'perf',
    topic: '遞迴',
    prompt: '呼叫 f(5) 之後，cnt 是多少？（呼叫之前 cnt 是 0）',
    code: c`int cnt = 0;

void f(int n) {
    cnt++;
    if (n == 0) return;
    f(n - 1);
    f(n - 1);
}`,
    options: ['31', '63', '32', '10'],
    answer: 1,
    explain: '每一層的呼叫次數都是上一層的兩倍：f(5) 1 次、f(4) 2 次、f(3) 4 次……f(0) 32 次，一共 1 + 2 + 4 + 8 + 16 + 32 = 63 次。這種遞迴是 O(2ⁿ)，n 稍微大一點就跑不完。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { f(5); printf("%d\n", cnt); return 0; }
`,
    },
  },
  {
    id: 'r81',
    type: 'perf',
    topic: '排序與搜尋',
    prompt: '這段插入排序執行完後，會印出什麼？',
    code: c`int a[6] = {6, 5, 4, 3, 2, 1}, cnt = 0;
for (int i = 1; i < 6; i++) {
    int x = a[i], j = i - 1;
    while (j >= 0 && a[j] > x) {
        a[j + 1] = a[j];
        j--;
        cnt++;
    }
    a[j + 1] = x;
}
printf("%d\n", cnt);`,
    options: ['6', '21', '15', '36'],
    answer: 2,
    explain: '每搬一次，就消掉一對「前面比後面大」的數。完全倒過來的 6 個數，任兩個都是這種關係，一共 6 × 5 ÷ 2 = 15 對。所以插入排序最壞的情況是 O(n²)。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r82',
    type: 'perf',
    topic: '陣列與字串',
    prompt: '陣列 a 有 n = 50 個數。不管 a 裡面是什麼數，迴圈結束後 cnt 都是多少？',
    code: c`int i = 0, j = n - 1, cnt = 0;
while (i < j) {
    if (a[i] + a[j] > 10) j--;
    else i++;
    cnt++;
}`,
    options: ['50', '1225', '25', '49'],
    answer: 3,
    explain: '每一輪不是 i 加 1 就是 j 減 1，兩個位置的距離每次少 1。一開始距離是 49，所以剛好跑 49 輪。這種兩個指標從兩端往中間走的寫法是 O(n)。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    int n = 50, a[50];
    unsigned seed = 99;
    for (int k = 0; k < n; k++) { seed = seed * 1103515245u + 12345u; a[k] = (int)((seed >> 16) % 10); }
{{code}}
    printf("%d\n", cnt);
    return 0;
}
`,
    },
  },
  {
    id: 'r83',
    type: 'perf',
    topic: '遞迴',
    prompt: '呼叫 f(30) 之後，cnt 是多少？（memo 一開始全部是 0，cnt 是 0）',
    code: c`long long memo[50];
int cnt = 0;

long long f(int n) {
    cnt++;
    if (n <= 1) return n;
    if (memo[n] != 0) return memo[n];
    memo[n] = f(n - 1) + f(n - 2);
    return memo[n];
}`,
    options: ['30', '60', '59', '2692537'],
    answer: 2,
    explain: 'f(2) 到 f(30) 這 29 個數，每個只有第一次會真的計算，各呼叫兩次自己；之後再遇到就直接回傳記下來的答案。總共 1 + 2 × 29 = 59 次。沒有記憶化的話要呼叫兩百多萬次。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { f(30); printf("%d\n", cnt); return 0; }
`,
    },
  },
  {
    id: 'r84',
    type: 'perf',
    topic: '選擇與重複',
    prompt: 'n = 8 時，迴圈結束後 checks 和 cnt 分別是多少？',
    code: c`int cnt = 0, checks = 0;
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) {
        checks++;
        if (i < j) cnt++;
    }`,
    options: ['28 28', '64 64', '64 28', '36 28'],
    answer: 2,
    explain: 'if 只決定 cnt 要不要加，內層迴圈每一輪都還是會跑、都要判斷一次，所以 checks 是 8 × 8 = 64；i < j 的組合有 8 × 7 ÷ 2 = 28 個。想省時間要改的是迴圈的範圍（例如 j 從 i + 1 開始），而不是在裡面加 if。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    int n = 8;
{{code}}
    printf("%d %d\n", checks, cnt);
    return 0;
}
`,
    },
  },

  // ---------- 解析計算邏輯 ----------
  {
    id: 'r85',
    type: 'logic',
    topic: '函式',
    prompt: 'n 是正整數，什麼情況下 f(n) 會回傳 1？',
    code: c`int f(int n) {
    int s = 0;
    for (int i = 1; i < n; i++)
        if (n % i == 0) s += i;
    return s == n;
}`,
    options: ['n 是質數', 'n 是完全數（比自己小的因數加起來剛好等於自己，例如 6、28）', 'n 是偶數', 'n 是 2 的次方'],
    answer: 1,
    explain: 's 是 n 所有比自己小的因數的和。和剛好等於 n 的數叫做完全數，例如 6 = 1 + 2 + 3，28 = 1 + 2 + 4 + 7 + 14。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int isPrime(int n) { if (n < 2) return 0; for (int d = 2; d * d <= n; d++) if (n % d == 0) return 0; return 1; }
int isPerfect(int n) { if (n < 2) return 0; long long s = 1; for (int d = 2; d * d <= n; d++) if (n % d == 0) { s += d; if (d != n / d) s += n / d; } return s == n; }
int isPow2(int n) { return n > 0 && (n & (n - 1)) == 0; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int n = 1; n <= 10000; n++) {
        int t = f(n);
        if (t != isPrime(n)) ok[0] = 0;
        if (t != isPerfect(n)) ok[1] = 0;
        if (t != (n % 2 == 0)) ok[2] = 0;
        if (t != isPow2(n)) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r86',
    type: 'logic',
    topic: '陣列與字串',
    prompt: '陣列 a 有 n 個數（n ≥ 2）。這段程式做了什麼事？',
    code: c`int t = a[0];
for (int i = 0; i < n - 1; i++) a[i] = a[i + 1];
a[n - 1] = t;`,
    options: ['把陣列往左旋轉一格，第一個數移到最後', '把陣列倒過來', '把陣列往右旋轉一格，最後一個數移到最前面', '把最大的數移到最後'],
    answer: 0,
    explain: '先把 a[0] 存在 t，每一格改成右邊那一格的值（整排往左移一格），最後把 t 放到最後一格。例如 1 2 3 4 變成 2 3 4 1。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 5;
    for (int t0 = 0; t0 < 500; t0++) {
        int n = 2 + t0 % 7, a[10], o[10];
        for (int i = 0; i < n; i++) { seed = seed * 1103515245u + 12345u; a[i] = o[i] = (int)((seed >> 16) % 9); }
        {
{{code}}
        }
        int mi = 0;
        for (int i = 1; i < n; i++) if (o[i] > o[mi]) mi = i;
        for (int i = 0; i < n; i++) {
            if (a[i] != o[(i + 1) % n]) ok[0] = 0;
            if (a[i] != o[n - 1 - i]) ok[1] = 0;
            if (a[i] != o[(i + n - 1) % n]) ok[2] = 0;
        }
        int b[10], k = 0;
        for (int i = 0; i < n; i++) if (i != mi) b[k++] = o[i];
        b[k] = o[mi];
        for (int i = 0; i < n; i++) if (a[i] != b[i]) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r87',
    type: 'logic',
    topic: '遞迴',
    prompt: 'n 是非負整數，f(n) 代表什麼？',
    code: c`int f(int n) {
    if (n < 0) return 0;
    if (n == 0) return 1;
    return f(n - 1) + f(n - 2) + f(n - 3);
}`,
    options: ['用 1、2、3 相加湊出 n 的方法數，順序不同算不同的方法', 'n 的因數個數', '1 到 n 的總和', '費氏數列的第 n 項'],
    answer: 0,
    explain: '想像要湊出 n，最後加上的數是 1、2 或 3，前面就要湊出 n − 1、n − 2 或 n − 3。湊出 0 只有一種方法（什麼都不加），湊出負數是 0 種。這和爬樓梯一次走 1、2 或 3 階的走法數是同一件事。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int ways(int n) {
    if (n == 0) return 1;
    int cnt = 0;
    for (int mask = 0; mask < (1 << (n - 1)); mask++) {
        int len = 1, good = 1;
        for (int b = 0; b < n - 1; b++) {
            if (mask & (1 << b)) { if (len > 3) good = 0; len = 1; }
            else len++;
        }
        if (len > 3) good = 0;
        cnt += good;
    }
    return cnt;
}
int divisors(int n) { int c = 0; for (int d = 1; d <= n; d++) if (n % d == 0) c++; return c; }
int fib(int n) { int a = 0, b = 1; for (int i = 0; i < n; i++) { int t = a + b; a = b; b = t; } return a; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int n = 0; n <= 15; n++) {
        int t = f(n);
        if (t != ways(n)) ok[0] = 0;
        if (t != divisors(n)) ok[1] = 0;
        if (t != n * (n + 1) / 2) ok[2] = 0;
        if (t != fib(n)) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r88',
    type: 'logic',
    topic: '堆疊與佇列',
    prompt: '字串 s 長度小於 100。這段程式會印出什麼？',
    code: c`char st[100];
int top = 0;
for (int i = 0; s[i] != '\0'; i++) st[top++] = s[i];
while (top > 0) putchar(st[--top]);`,
    options: ['把 s 倒過來印出', '把 s 原樣印出', '只印出 s 的第一個字元', '把 s 的字元由小到大排序後印出'],
    answer: 0,
    explain: '每個字元依序放進堆疊，再一個一個從最上面拿出來。堆疊後進先出，最後放進去的最先出來，所以印出來的順序剛好倒過來。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <string.h>
#undef putchar
static char out[200];
static int len = 0;
#define putchar(ch) (out[len++] = (char)(ch))
void run(const char *s) {
{{code}}
}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    const char *tests[4] = {"apcs2026", "a", "level", "zyxw"};
    for (int t = 0; t < 4; t++) {
        const char *s = tests[t];
        int n = strlen(s);
        len = 0;
        run(s);
        out[len] = '\0';
        char rev[200], srt[200];
        for (int i = 0; i < n; i++) rev[i] = s[n - 1 - i];
        rev[n] = '\0';
        strcpy(srt, s);
        for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (srt[j] < srt[i]) { char x = srt[i]; srt[i] = srt[j]; srt[j] = x; }
        if (strcmp(out, rev) != 0) ok[0] = 0;
        if (strcmp(out, s) != 0) ok[1] = 0;
        if (!(len == 1 && out[0] == s[0])) ok[2] = 0;
        if (strcmp(out, srt) != 0) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r89',
    type: 'logic',
    topic: '資料型態與運算',
    prompt: 'a 和 b 是 int 變數。執行完下面三行之後，a 和 b 會怎麼樣？',
    code: c`a = a ^ b;
b = a ^ b;
a = a ^ b;`,
    options: ['a 和 b 的值互相交換', 'a 和 b 都變成 0', 'a 和 b 都變成原本 a 的值', 'a 變成 a ^ b，b 不變'],
    answer: 0,
    explain: '記住 x ^ x = 0、x ^ 0 = x。第二行 b = (a ^ b) ^ b = a，第三行 a = (a ^ b) ^ a = b，兩個值就交換了，而且不用額外的變數。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int x = -20; x <= 20; x++)
        for (int y = -20; y <= 20; y++) {
            int a = x, b = y;
{{code}}
            if (!(a == y && b == x)) ok[0] = 0;
            if (!(a == 0 && b == 0)) ok[1] = 0;
            if (!(a == x && b == x)) ok[2] = 0;
            if (!(a == (x ^ y) && b == y)) ok[3] = 0;
        }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r90',
    type: 'logic',
    topic: '排序與搜尋',
    prompt: '陣列 a 有 n 個數，已經由小到大排好。f(a, n, x) 回傳的是什麼？',
    code: c`int f(int a[], int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
    options: ['a 裡比 x 小的數有幾個', 'x 在 a 裡出現幾次', 'a 裡比 x 大的數有幾個', 'x 最後一次出現的位置'],
    answer: 0,
    explain: '這是二分搜，回傳第一個大於等於 x 的位置。排好序的陣列裡，這個位置前面的數都比 x 小，所以它剛好等於「比 x 小的數有幾個」。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 17;
    for (int t = 0; t < 2000; t++) {
        int n = 1 + t % 9, a[10];
        for (int i = 0; i < n; i++) { seed = seed * 1103515245u + 12345u; a[i] = (int)((seed >> 16) % 6); }
        for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (a[j] < a[i]) { int x = a[i]; a[i] = a[j]; a[j] = x; }
        for (int x = -1; x <= 6; x++) {
            int r = f(a, n, x), less = 0, eq = 0, more = 0, last = -1;
            for (int i = 0; i < n; i++) { if (a[i] < x) less++; if (a[i] == x) { eq++; last = i; } if (a[i] > x) more++; }
            if (r != less) ok[0] = 0;
            if (r != eq) ok[1] = 0;
            if (r != more) ok[2] = 0;
            if (r != last) ok[3] = 0;
        }
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },

  // ===================== 第三批 =====================
  // ---------- 程式運行追蹤 ----------
  {
    id: 'r91',
    type: 'trace',
    topic: '結構',
    prompt: '下面的程式片段會印出什麼？',
    code: c`struct S { char name[8]; int score; };
struct S c[4] = {{"Ann", 72}, {"Ben", 95}, {"Cat", 88}, {"Dan", 95}};
int k = 0;
for (int i = 1; i < 4; i++)
    if (c[i].score >= c[k].score) k = i;
printf("%s %d\n", c[k].name, c[k].score);`,
    options: ['Ben 95', 'Dan 95', 'Cat 88', 'Ann 72'],
    answer: 1,
    explain: 'k 記著目前分數最高的人。條件用 >=，遇到一樣高的分數也會換，所以兩個 95 分裡留下的是後面的 Dan。用 > 才會留下 Ben。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r92',
    type: 'trace',
    topic: '資料型態與運算',
    prompt: '下面的程式片段會印出什麼？',
    code: c`char c = 'A' + 2;
int x = c + 1;
char d = x + 32;
printf("%c %d %c\n", c, x, d);`,
    options: ['C 68 d', 'C 68 D', 'B 67 c', '67 68 100'],
    answer: 0,
    explain: "'A' 的編碼是 65，c 是 67，也就是 'C'。x 是 68。小寫字母的編碼比對應的大寫多 32，100 是 'd'。%c 印字元，%d 印數字。",
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r93',
    type: 'trace',
    topic: '堆疊與佇列',
    prompt: '三個工作輪流執行，t 是每個工作還需要的時間。每次從佇列拿出一個工作執行 1 單位時間，還沒做完就排回佇列最後面。程式會印出什麼？',
    code: c`int q[20], head = 0, tail = 0;
int t[3] = {3, 1, 2};
for (int i = 0; i < 3; i++) q[tail++] = i;
while (head < tail) {
    int k = q[head++];
    t[k]--;
    printf("%d", k);
    if (t[k] > 0) q[tail++] = k;
}
printf("\n");`,
    options: ['000122', '012012', '012020', '0120'],
    answer: 2,
    explain: '佇列依序是 0 1 2。0 做完一次還剩 2，排回去；1 做完了；2 還剩 1，排回去；接著輪到 0（剩 1）、2（做完）、0（做完）。印出 012020。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r94',
    type: 'trace',
    topic: '函式',
    prompt: '下面的程式會印出什麼？',
    code: c`#include <stdio.h>

int g(int x) { return x * 2; }
int h(int x) { return g(x) + g(x + 1); }

int main(void) {
    printf("%d\n", h(g(3)));
    return 0;
}`,
    options: ['14', '26', '13', '28'],
    answer: 1,
    explain: '先算最裡面的 g(3) = 6，再算 h(6) = g(6) + g(7) = 12 + 14 = 26。',
    verify: { mode: 'output', program: '{{code}}' },
  },
  {
    id: 'r95',
    type: 'trace',
    topic: '陣列與字串',
    prompt: '下面的程式片段會印出什麼？',
    code: c`char s[] = "a b  c d";
int k = 0;
for (int i = 0; s[i] != '\0'; i++)
    if (s[i] != ' ') s[k++] = s[i];
s[k] = '\0';
printf("%s %d\n", s, k);`,
    options: ['a b c d 7', 'abcd 8', 'a b  c d 8', 'abcd 4'],
    answer: 3,
    explain: "k 是寫入的位置，只有不是空白的字元會被寫回去，所以字母一個一個往前擠，k 最後是 4。最後在 s[4] 放 '\\0'，字串就到這裡結束。",
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r96',
    type: 'trace',
    topic: '排序與搜尋',
    prompt: '下面的二分搜會依序印出哪些數？',
    code: c`int a[9] = {1, 3, 5, 7, 9, 11, 13, 15, 17};
int lo = 0, hi = 8, x = 13;
while (lo <= hi) {
    int mid = (lo + hi) / 2;
    printf("%d ", a[mid]);
    if (a[mid] == x) break;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}`,
    options: ['9 11 13', '9 13', '9 15 13', '1 13'],
    answer: 1,
    explain: '第一次 mid = 4，a[4] = 9 比 13 小，lo 變成 5。第二次 mid = (5 + 8) / 2 = 6，a[6] 剛好是 13，找到了。',
    verify: { mode: 'output', program: MAIN },
  },

  // ---------- 程式填空 ----------
  {
    id: 'r97',
    type: 'fill',
    topic: '結構',
    prompt: 'before(a, b) 回傳 1 代表 a 應該排在 b 前面：分數高的在前，分數一樣時編號小的在前。空格應該填什麼？',
    code: c`struct P { int id, score; };

int before(struct P a, struct P b) {
    if (a.score != b.score) return a.score > b.score;
    return ____;
}`,
    options: ['a.id < b.id', 'a.id > b.id', 'a.score < b.score', '1'],
    codeOptions: true,
    answer: 0,
    explain: '分數一樣時才會走到最後一行，這時要比編號：a 的編號比較小，a 就排在前面。',
    verify: {
      mode: 'fill',
      expect: '1 4 2 3',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    struct P v[4] = {{3, 80}, {1, 90}, {2, 80}, {4, 90}};
    for (int i = 1; i < 4; i++) {
        struct P x = v[i];
        int j = i - 1;
        while (j >= 0 && before(x, v[j])) { v[j + 1] = v[j]; j--; }
        v[j + 1] = x;
    }
    for (int i = 0; i < 4; i++) printf("%d ", v[i].id);
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r98',
    type: 'fill',
    topic: '堆疊與佇列',
    prompt: '堆疊用陣列 st 存，最多放 MAX 個，top 是目前放了幾個。push 放入成功時回傳 1；已經滿了就不放，回傳 0。空格應該填什麼？',
    code: c`int push(int x) {
    if (____) return 0;
    st[top++] = x;
    return 1;
}`,
    options: ['top > MAX', 'top == MAX - 1', 'top == MAX', 'top == 0'],
    codeOptions: true,
    answer: 2,
    explain: 'top 是目前的個數，下一個要放在 st[top]。top 等於 MAX 時，st[0] 到 st[MAX − 1] 都用完了，不能再放。寫成 top > MAX 會多放一個，超出陣列。',
    verify: {
      mode: 'fill',
      expect: '1 1 1 0 0',
      program: c`#include <stdio.h>
#define MAX 3
int st[MAX + 5], top = 0;
{{code}}
int main(void) {
    for (int i = 1; i <= 5; i++) printf("%d ", push(i));
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r99',
    type: 'fill',
    topic: '資料型態與運算',
    prompt: 'a、b 是正整數。要算出 a ÷ b 四捨五入到整數的結果（例如 7 ÷ 2 = 3.5 得到 4，7 ÷ 3 ≈ 2.33 得到 2），而且不能用小數。空格應該填什麼？',
    code: c`int r = ____;`,
    options: ['(a + b - 1) / b', '(a + b / 2) / b', 'a / b + 1', 'a / b'],
    codeOptions: true,
    answer: 1,
    explain: '先加上 b 的一半再做整數除法：小數部分不到 0.5 的不會進位，0.5 以上的會進位。(a + b − 1) / b 是無條件進位，7 ÷ 3 會得到 3。',
    verify: {
      mode: 'fill',
      expect: '4 2 2 1 3 0',
      program: c`#include <stdio.h>
int rnd(int a, int b) {
{{code}}
    return r;
}
int main(void) {
    printf("%d %d %d %d %d %d\n", rnd(7, 2), rnd(7, 3), rnd(6, 4), rnd(5, 4), rnd(9, 3), rnd(1, 3));
    return 0;
}
`,
    },
  },
  {
    id: 'r100',
    type: 'fill',
    topic: '函式',
    prompt: 'digits(n) 要回傳非負整數 n 有幾位數，0 也算一位數。空格應該填什麼？',
    code: c`int digits(int n) {
    int d = 0;
    do {
        d++;
        n /= 10;
    } while (____);
    return d;
}`,
    options: ['n > 9', 'd < n', 'n > 0', 'n % 10 != 0'],
    codeOptions: true,
    answer: 2,
    explain: 'do-while 會先執行一次再檢查條件，所以 n 是 0 時也會算到 1 位。之後只要 n 還沒除到 0，就還有位數要數。',
    verify: {
      mode: 'fill',
      expect: '1 1 2 4 3',
      program: c`#include <stdio.h>
{{code}}
int main(void) { printf("%d %d %d %d %d\n", digits(0), digits(7), digits(10), digits(9999), digits(100)); return 0; }
`,
    },
  },
  {
    id: 'r101',
    type: 'fill',
    topic: '陣列與字串',
    prompt: '要把 n × n 的方陣 g 原地轉置，也就是 g[i][j] 和 g[j][i] 互換。空格應該填什麼？',
    code: c`for (int i = 0; i < n; i++)
    for (int j = ____; j < n; j++) {
        int t = g[i][j];
        g[i][j] = g[j][i];
        g[j][i] = t;
    }`,
    options: ['0', 'i + 1', 'n / 2', '1'],
    codeOptions: true,
    answer: 1,
    explain: '每一對 (i, j) 和 (j, i) 只能交換一次。j 從 i + 1 開始，只處理對角線右上方的格子。從 0 開始會把每一對換兩次，又換回原樣。',
    verify: {
      mode: 'fill',
      expect: '1 4 7\n2 5 8\n3 6 9',
      program: c`#include <stdio.h>
int main(void) {
    int g[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}, n = 3;
{{code}}
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) printf("%d ", g[i][j]);
        printf("\n");
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r102',
    type: 'fill',
    topic: '遞迴',
    prompt: 'mx(a, n) 要用遞迴回傳 a[0] 到 a[n − 1] 裡最大的數（n ≥ 1）。空格應該填什麼？',
    code: c`int mx(int a[], int n) {
    if (n == 1) return a[0];
    int m = mx(a, n - 1);
    return ____;
}`,
    options: ['a[n - 1]', 'm < a[n - 1] ? m : a[n - 1]', 'm > a[n] ? m : a[n]', 'm > a[n - 1] ? m : a[n - 1]'],
    codeOptions: true,
    answer: 3,
    explain: 'm 是前 n − 1 個數的最大值，再和最後一個數 a[n − 1] 比較，取大的。條件 ? A : B 在條件成立時是 A，否則是 B。a[n] 已經超出這 n 個數的範圍。',
    verify: {
      mode: 'fill',
      expect: '9 -2',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    int a[10] = {3, 9, 2, 7}, b[10] = {-5, -2, -8};
    printf("%d %d\n", mx(a, 4), mx(b, 3));
    return 0;
}
`,
    },
  },

  // ---------- 程式測試與除錯 ----------
  {
    id: 'r103',
    type: 'debug',
    topic: '資料型態與運算',
    prompt: '`if (0.1 + 0.2 == 0.3) printf("yes\\n"); else printf("no\\n");` 印出 no。原因是什麼？',
    options: ['小數在電腦裡存不剛好，0.1 + 0.2 算出來的值和 0.3 有一點點差距', 'double 完全不能用 == 比較，一定會編譯失敗', 'printf 印小數時會四捨五入，所以印錯了', '0.1 和 0.2 要先轉成 int 才能相加'],
    answer: 0,
    explain: '0.1、0.2、0.3 在二進位都是無限小數，存起來都有一點誤差，0.1 + 0.2 的結果和 0.3 剛好不相等。比較小數時要看兩者的差距是不是夠小，例如 fabs(x − y) < 1e-9；能用整數算的題目就用整數。',
  },
  {
    id: 'r104',
    type: 'debug',
    topic: '選擇與重複',
    prompt: '這段程式想印出 1 到 n 之間所有 3 的倍數。用下列哪一個 n 測試，可以發現錯誤？',
    code: c`for (int i = 3; i < n; i += 3)
    printf("%d ", i);`,
    options: ['10', '8', '9', '2'],
    answer: 2,
    explain: '條件 i < n 少了等於：n 本身是 3 的倍數時（例如 9），最後一個 9 不會印出來。n 不是 3 的倍數時看不出錯。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int k = 0; k < {{count}}; k++) {
        int n, bad = 0, good = 0;
        sscanf(opt[k], "%d", &n);
        for (int i = 3; i < n; i += 3) bad++;
        for (int i = 3; i <= n; i += 3) good++;
        if (bad != good) printf("%s\n", opt[k]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r105',
    type: 'debug',
    topic: '結構',
    prompt: 'items 是商品的陣列。這段程式想讓每個商品都打九折，執行之後價格卻完全沒有變。原因是什麼？',
    code: c`for (int i = 0; i < n; i++) {
    struct Item it = items[i];
    it.price = it.price * 9 / 10;
}`,
    options: ['it 是 items[i] 的複製品，改的是複製品，陣列裡的商品沒有變', '打九折要寫成 * 0.9 才會有效果', 'struct 的欄位宣告之後就不能修改', '迴圈的條件應該是 i <= n'],
    answer: 0,
    explain: 'struct 用 = 指定時會整份複製。it 是新的變數，改它不會影響 items[i]。要直接改 items[i].price，或是用指標 struct Item *p = &items[i]; 再改 p->price。',
  },
  {
    id: 'r106',
    type: 'debug',
    topic: '堆疊與佇列',
    prompt: '佇列用陣列 q 存：head 是下一個要拿出來的位置，tail 是下一個要放進去的位置。size 想回傳佇列裡目前有幾個數，但有錯誤。下列哪一個說法正確？',
    code: c`int q[100], head = 0, tail = 0;
void push(int x) { q[tail++] = x; }
int pop(void) { return q[head++]; }
int size(void) { return tail - head + 1; }`,
    options: ['size 每次都多算 1，應該是 tail - head', 'push 應該寫成 q[++tail] = x', 'pop 應該寫成 q[--head]', 'head 和 tail 一開始應該都是 1'],
    answer: 0,
    explain: '佇列裡的數放在 q[head] 到 q[tail − 1]，一共 tail − head 個。一開始 head 和 tail 都是 0，佇列是空的，size 卻回傳 1，就是多算了。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int alwaysPlusOne = 1, real = 0;
    unsigned seed = 3;
    if (size() != real + 1) alwaysPlusOne = 0;
    for (int k = 0; k < 60; k++) {
        seed = seed * 1103515245u + 12345u;
        if (real > 0 && (seed >> 16) % 3 == 0) { pop(); real--; }
        else { push(k); real++; }
        if (size() != real + 1) alwaysPlusOne = 0;
    }
    if (alwaysPlusOne) printf("%s\n", opt[0]);
    return 0;
}
`,
    },
  },
  {
    id: 'r107',
    type: 'debug',
    topic: '排序與搜尋',
    prompt: 'search 是一般的二分搜（陣列要由小到大排好）。用它在下列哪一個陣列裡找 7，會找不到？（每個陣列裡都有 7）',
    code: c`int search(int a[], int n, int x) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == x) return mid;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    options: ['1 3 5 7 9', '7 8 9 10 11', '9 7 5 3 1', '2 4 6 7 8'],
    answer: 2,
    explain: '二分搜靠的是「由小到大排好」：a[mid] 比 x 小，x 就一定在右邊。9 7 5 3 1 是由大到小，第一次看到 5 比 7 小就往右找，結果把 7 錯過了。用二分搜之前要先排序。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int a[5];
        sscanf(opt[i], "%d %d %d %d %d", &a[0], &a[1], &a[2], &a[3], &a[4]);
        if (search(a, 5, 7) == -1) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r108',
    type: 'debug',
    topic: '函式',
    prompt: 'hasDup 想在陣列裡有重複的數時回傳 1，否則回傳 0，但有錯誤。用下列哪一組資料測試，可以發現錯誤？',
    code: c`int hasDup(int a[], int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] == a[j]) return 1;
            else return 0;
    return 0;
}`,
    options: ['5 5 1 2', '1 2 3 4', '1 2 1 3', '7 7 7 7'],
    answer: 2,
    explain: 'else 跟著內層的 if：第一次比較 a[0] 和 a[1] 不一樣，就直接回傳 0，後面都沒檢查。1 2 1 3 的重複出現在第 0 和第 2 個，被漏掉了。要把 return 0 移到兩層迴圈都結束之後。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int good(int a[], int n) { for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (a[i] == a[j]) return 1; return 0; }
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int i = 0; i < {{count}}; i++) {
        int a[4];
        sscanf(opt[i], "%d %d %d %d", &a[0], &a[1], &a[2], &a[3]);
        if (hasDup(a, 4) != good(a, 4)) printf("%s\n", opt[i]);
    }
    return 0;
}
`,
    },
  },

  // ---------- 程式效能分析 ----------
  {
    id: 'r109',
    type: 'perf',
    topic: '選擇與重複',
    prompt: 'n = 10 時，迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
for (int i = 0; i < n; i += 2)
    for (int j = 0; j < i; j++)
        cnt++;`,
    options: ['45', '25', '20', '50'],
    answer: 2,
    explain: 'i 依序是 0、2、4、6、8，內層各跑 i 次：0 + 2 + 4 + 6 + 8 = 20。',
    verify: { mode: 'output', program: COUNT(10) },
  },
  {
    id: 'r110',
    type: 'perf',
    topic: '陣列與字串',
    prompt: '陣列有 n 個數，要回答 q 次「第 l 個到第 r 個數的總和」。n 和 q 都是 100000，下列哪一種做法最適合？',
    options: ['每次詢問都用迴圈把 a[l] 加到 a[r]', '先算好前綴和 P，每次詢問用 P[r] − P[l − 1]', '每次詢問都先把陣列排序再加總', '每次詢問都把陣列複製一份再加總'],
    answer: 1,
    explain: '每次用迴圈加總最壞是 n 次，q 次就是 10¹⁰，太慢。前綴和只要先花 n 次算好，之後每次詢問一個減法，總共大約 n + q 次。',
  },
  {
    id: 'r111',
    type: 'perf',
    topic: '遞迴',
    prompt: '呼叫 hanoi(6, 1, 3, 2) 之後，cnt 是多少？（呼叫之前 cnt 是 0）',
    code: c`int cnt = 0;

void hanoi(int n, int from, int to, int via) {
    if (n == 0) return;
    hanoi(n - 1, from, via, to);
    cnt++;
    hanoi(n - 1, via, to, from);
}`,
    options: ['36', '64', '12', '63'],
    answer: 3,
    explain: '搬 n 個圓盤要先搬 n − 1 個、再搬 1 個、再搬 n − 1 個，所以次數是 2 × (n − 1 個的次數) + 1，算出來是 2ⁿ − 1。n = 6 時是 63。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) { hanoi(6, 1, 3, 2); printf("%d\n", cnt); return 0; }
`,
    },
  },
  {
    id: 'r112',
    type: 'perf',
    topic: '排序與搜尋',
    prompt: '把兩個已經排好的陣列合併成一個。這段程式會印出什麼？',
    code: c`int a[4] = {1, 2, 3, 4}, b[4] = {5, 6, 7, 8}, c[8];
int i = 0, j = 0, k = 0, cmp = 0;
while (i < 4 && j < 4) {
    cmp++;
    if (a[i] <= b[j]) c[k++] = a[i++];
    else c[k++] = b[j++];
}
while (i < 4) c[k++] = a[i++];
while (j < 4) c[k++] = b[j++];
printf("%d\n", cmp);`,
    options: ['8', '4', '7', '16'],
    answer: 1,
    explain: 'a 的數都比 b 小，比較 4 次就把 a 全部放完了，剩下的 b 直接接在後面，不用再比。合併 n 個和 m 個數，最多只要比較 n + m − 1 次。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r113',
    type: 'perf',
    topic: '函式',
    prompt: '下面是輾轉相除法。這段程式會印出什麼？',
    code: c`int a = 89, b = 55, cnt = 0;
while (b != 0) {
    int t = a % b;
    a = b;
    b = t;
    cnt++;
}
printf("%d\n", cnt);`,
    options: ['55', '9', '34', '89'],
    answer: 1,
    explain: '(89, 55) → (55, 34) → (34, 21) → (21, 13) → (13, 8) → (8, 5) → (5, 3) → (3, 2) → (2, 1) → (1, 0)，一共 9 次。相鄰的費氏數是輾轉相除法最慢的情況，但次數也只和 log n 成正比。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r114',
    type: 'perf',
    topic: '資料型態與運算',
    prompt: 'n = 1000 時，迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
while (n > 0) {
    n &= n - 1;
    cnt++;
}`,
    options: ['10', '1000', '3', '6'],
    answer: 3,
    explain: 'n & (n − 1) 會把 n 最右邊的 1 變成 0，所以迴圈的次數就是 n 的二進位裡有幾個 1。1000 的二進位是 1111101000，有 6 個 1。',
    verify: { mode: 'output', program: COUNT(1000) },
  },

  // ---------- 解析計算邏輯 ----------
  {
    id: 'r115',
    type: 'logic',
    topic: '結構',
    prompt: 'p 是 n 個點的陣列（n ≥ 2），f(p, n) 回傳的是什麼？（abs 是絕對值）',
    code: c`struct Pt { int x, y; };

int f(struct Pt p[], int n) {
    int best = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            int d = abs(p[i].x - p[j].x) + abs(p[i].y - p[j].y);
            if (d > best) best = d;
        }
    return best;
}`,
    options: ['任兩個點之間，橫向距離加縱向距離的最大值', '任兩個點之間，橫向距離加縱向距離的最小值', '離原點最遠的點，到原點的橫向加縱向距離', '所有點的 x 座標總和'],
    answer: 0,
    explain: '兩層迴圈列出每一對點，d 是兩點的橫向距離加縱向距離（叫做曼哈頓距離），best 留下最大的那一個。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <stdlib.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 11;
    for (int t = 0; t < 500; t++) {
        int n = 2 + t % 6;
        struct Pt p[8];
        for (int i = 0; i < n; i++) {
            seed = seed * 1103515245u + 12345u; p[i].x = (int)((seed >> 16) % 21) - 10;
            seed = seed * 1103515245u + 12345u; p[i].y = (int)((seed >> 16) % 21) - 10;
        }
        int mx = 0, mn = 1 << 30, far = 0, sx = 0;
        for (int i = 0; i < n; i++) {
            int o = abs(p[i].x) + abs(p[i].y);
            if (o > far) far = o;
            sx += p[i].x;
            for (int j = i + 1; j < n; j++) {
                int d = abs(p[i].x - p[j].x) + abs(p[i].y - p[j].y);
                if (d > mx) mx = d;
                if (d < mn) mn = d;
            }
        }
        int r = f(p, n);
        if (r != mx) ok[0] = 0;
        if (r != mn) ok[1] = 0;
        if (r != far) ok[2] = 0;
        if (r != sx) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r116',
    type: 'logic',
    topic: '堆疊與佇列',
    prompt: 's 只由 I 和 O 組成：I 代表把一個東西放進堆疊，O 代表從堆疊拿出一個。f(s) 回傳 1 代表什麼？',
    code: c`int f(const char *s) {
    int top = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == 'I') top++;
        else if (--top < 0) return 0;
    }
    return top == 0;
}`,
    options: ['每次拿出來的時候堆疊都不是空的，而且最後堆疊是空的', 'I 和 O 的個數一樣多', 's 的前半都是 I、後半都是 O', 's 裡沒有連續兩個 O'],
    answer: 0,
    explain: 'top 是堆疊裡目前有幾個東西。拿的時候 top 變成負的，代表從空的堆疊拿東西，馬上回傳 0；全部做完後還要剛好拿光。光是 I 和 O 一樣多不夠，例如 OI 一開始就從空堆疊拿。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    char s[16];
    for (int len = 0; len <= 10; len++) {
        for (int mask = 0; mask < (1 << len); mask++) {
            int ins = 0, outs = 0, low = 0, depth = 0, oo = 0;
            for (int i = 0; i < len; i++) {
                s[i] = (mask >> i) & 1 ? 'O' : 'I';
                if (s[i] == 'I') { ins++; depth++; } else { outs++; depth--; if (depth < 0) low = 1; }
                if (i > 0 && s[i] == 'O' && s[i - 1] == 'O') oo = 1;
            }
            s[len] = '\0';
            int halves = 1;
            for (int i = 0; i < len; i++) if (s[i] != (i < len / 2 ? 'I' : 'O')) halves = 0;
            if (len % 2 == 1) halves = 0;
            int r = f(s);
            if (r != (!low && depth == 0)) ok[0] = 0;
            if (r != (ins == outs)) ok[1] = 0;
            if (r != halves) ok[2] = 0;
            if (r != !oo) ok[3] = 0;
        }
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r117',
    type: 'logic',
    topic: '函式',
    prompt: 'y 是正整數，什麼情況下 f(y) 回傳 1？',
    code: c`int f(int y) {
    if (y % 400 == 0) return 1;
    if (y % 100 == 0) return 0;
    if (y % 4 == 0) return 1;
    return 0;
}`,
    options: ['y 是閏年', 'y 是 4 的倍數', 'y 是 400 的倍數', 'y 不是 100 的倍數'],
    answer: 0,
    explain: '依序檢查：400 的倍數是閏年；其他 100 的倍數不是；剩下的 4 的倍數是閏年。用好幾個 return 依順序排除，和寫成一個大條件的效果一樣。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int y = 1; y <= 3000; y++) {
        int r = f(y), leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
        if (r != leap) ok[0] = 0;
        if (r != (y % 4 == 0)) ok[1] = 0;
        if (r != (y % 400 == 0)) ok[2] = 0;
        if (r != (y % 100 != 0)) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r118',
    type: 'logic',
    topic: '陣列與字串',
    prompt: '陣列 a 有 n 個數，已經由小到大排好。迴圈結束後，c 是什麼？',
    code: c`int c = 0;
for (int i = 0; i < n; i++)
    if (i == 0 || a[i] != a[i - 1]) c++;`,
    options: ['a 裡有幾種不同的數', 'a 裡一共有幾個數', '出現最多次的數出現了幾次', 'a 裡有幾個數和前一個數一樣'],
    answer: 0,
    explain: '排好之後，一樣的數會排在一起。每一段一樣的數只有第一個會和前一個不同，所以 c 數到的是「段數」，也就是不同的數有幾種。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 23;
    for (int t = 0; t < 1000; t++) {
        int n = 1 + t % 9, a[10];
        for (int i = 0; i < n; i++) { seed = seed * 1103515245u + 12345u; a[i] = (int)((seed >> 16) % 5); }
        for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (a[j] < a[i]) { int x = a[i]; a[i] = a[j]; a[j] = x; }
        {
{{code}}
        int kinds = 0, best = 0, same = 0;
        for (int i = 0; i < n; i++) {
            if (i == 0 || a[i] != a[i - 1]) kinds++;
            if (i > 0 && a[i] == a[i - 1]) same++;
            int f = 0;
            for (int j = 0; j < n; j++) if (a[j] == a[i]) f++;
            if (f > best) best = f;
        }
        if (c != kinds) ok[0] = 0;
        if (c != n) ok[1] = 0;
        if (c != best) ok[2] = 0;
        if (c != same) ok[3] = 0;
        }
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r119',
    type: 'logic',
    topic: '遞迴',
    prompt: 'n 是非負整數，isEven(n) 回傳 1 代表什麼？',
    code: c`int isOdd(int n);

int isEven(int n) {
    if (n == 0) return 1;
    return isOdd(n - 1);
}

int isOdd(int n) {
    if (n == 0) return 0;
    return isEven(n - 1);
}`,
    options: ['n 是偶數', 'n 是奇數', 'n 是 0', 'n 是 2 的次方'],
    answer: 0,
    explain: '兩個函式互相呼叫：n 是偶數 ⇔ n − 1 是奇數，n 是奇數 ⇔ n − 1 是偶數，一路減到 0（0 是偶數）。第一行的 int isOdd(int n); 是先宣告，讓 isEven 可以呼叫寫在後面的 isOdd。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int n = 0; n <= 200; n++) {
        int r = isEven(n);
        if (r != (n % 2 == 0)) ok[0] = 0;
        if (r != (n % 2 == 1)) ok[1] = 0;
        if (r != (n == 0)) ok[2] = 0;
        if (r != (n > 0 && (n & (n - 1)) == 0)) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r120',
    type: 'logic',
    topic: '排序與搜尋',
    prompt: '陣列 a 有 n 個數，每個都介於 0 到 9。程式結束後，b 的前 n 格是什麼？',
    code: c`int cnt[10] = {0}, k = 0;
for (int i = 0; i < n; i++) cnt[a[i]]++;
for (int v = 9; v >= 0; v--)
    while (cnt[v]-- > 0) b[k++] = v;`,
    options: ['a 由大到小排序的結果', 'a 由小到大排序的結果', 'a 前後倒過來的結果', 'a 裡不重複的數'],
    answer: 0,
    explain: '先數出每個數出現幾次，再從 9 往 0，每個數出現幾次就放幾個進 b。這叫做計數排序，數值範圍小的時候只要 O(n)。v 從 9 開始，所以是由大到小。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 31;
    for (int t = 0; t < 500; t++) {
        int n = 1 + t % 12, a[20], b[40], o[20];
        for (int i = 0; i < n; i++) { seed = seed * 1103515245u + 12345u; a[i] = o[i] = (int)((seed >> 16) % 10); }
        {
{{code}}
        }
        int up[20], down[20], uniq[20], u = 0;
        for (int i = 0; i < n; i++) up[i] = o[i];
        for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (up[j] < up[i]) { int x = up[i]; up[i] = up[j]; up[j] = x; }
        for (int i = 0; i < n; i++) down[i] = up[n - 1 - i];
        for (int i = 0; i < n; i++) if (i == 0 || up[i] != up[i - 1]) uniq[u++] = up[i];
        for (int i = 0; i < n; i++) {
            if (b[i] != down[i]) ok[0] = 0;
            if (b[i] != up[i]) ok[1] = 0;
            if (b[i] != o[n - 1 - i]) ok[2] = 0;
            if (i >= u || b[i] != uniq[i]) ok[3] = 0;
        }
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },

  // ===================== 第四批 =====================
  // ---------- 程式運行追蹤 ----------
  {
    id: 'r121',
    type: 'trace',
    topic: '結構',
    prompt: '三隊打了 5 場比賽，g[i] 記著第 i 場 {贏的隊, 輸的隊} 的編號。程式會印出什麼？',
    code: c`struct Team { char name[4]; int win, lose; };
struct Team t[3] = {{"A", 0, 0}, {"B", 0, 0}, {"C", 0, 0}};
int g[5][2] = {{0, 1}, {2, 0}, {1, 2}, {2, 1}, {0, 2}};
for (int i = 0; i < 5; i++) {
    t[g[i][0]].win++;
    t[g[i][1]].lose++;
}
for (int i = 0; i < 3; i++)
    printf("%s%d-%d ", t[i].name, t[i].win, t[i].lose);`,
    options: ['A2-1 B2-1 C1-3', 'A2-1 B1-2 C2-2', 'A1-2 B2-1 C2-2', 'A2-2 B1-2 C2-1'],
    answer: 1,
    explain: 'g[i][0] 是贏的隊、g[i][1] 是輸的隊，直接拿來當 t 的索引。A（編號 0）贏了第 0、4 場，輸了第 1 場；B 贏了第 2 場，輸了第 0、3 場；C 贏了第 1、3 場，輸了第 2、4 場。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r122',
    type: 'trace',
    topic: '結構',
    prompt: '下面的程式片段會印出什麼？',
    code: c`struct S { char name[8]; int sc[3]; };
struct S s[3] = {{"Amy", {80, 90, 70}}, {"Bob", {60, 100, 95}}, {"Cy", {90, 90, 74}}};
for (int i = 0; i < 3; i++) {
    int sum = 0;
    for (int j = 0; j < 3; j++) sum += s[i].sc[j];
    if (sum / 3 >= 85) printf("%s ", s[i].name);
}`,
    options: ['Bob Cy', 'Cy', 'Bob', 'Amy Bob Cy'],
    answer: 2,
    explain: 's[i].sc[j] 是第 i 個人的第 j 科分數。三個人的總分是 240、255、254。sum / 3 是整數除法，小數直接捨去：Amy 是 80，Bob 剛好 85，Cy 是 84.67，捨去後只有 84，不到 85。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r123',
    type: 'trace',
    topic: '堆疊與佇列',
    prompt: '桌上有一疊 6 張牌，由上到下是 1 到 6。每一輪先丟掉最上面的牌，再把下一張移到最底下，直到剩一張為止。程式用佇列來模擬，會印出什麼？',
    code: c`int q[50], head = 0, tail = 0;
for (int i = 1; i <= 6; i++) q[tail++] = i;
while (tail - head > 1) {
    printf("%d ", q[head++]);
    q[tail++] = q[head++];
}
printf("| %d\n", q[head]);`,
    options: ['2 4 6 3 1 | 5', '1 3 5 4 2 | 6', '1 3 5 2 6 | 4', '1 3 5 2 4 | 6'],
    answer: 2,
    explain: '佇列一開始是 1 2 3 4 5 6。丟掉 1、把 2 移到最後：3 4 5 6 2。丟掉 3、移 4：5 6 2 4。丟掉 5、移 6：2 4 6。丟掉 2、移 4：6 4。丟掉 6、移 4：只剩 4。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r124',
    type: 'trace',
    topic: '資料型態與運算',
    prompt: '下面的程式片段會印出什麼？',
    code: c`int a = -7, b = 2;
printf("%d %d %d\n", a / b, a % b, -a % b);`,
    options: ['-3 -1 1', '-4 1 1', '-3 1 1', '-4 -1 -1'],
    answer: 0,
    explain: 'C 的整數除法一律往 0 的方向捨去：−7 / 2 = −3.5，捨去後是 −3，不是 −4。餘數要滿足 (a / b) × b + a % b = a，所以 −7 % 2 = −7 − (−3 × 2) = −1，和被除數一樣是負的。−a 是 7，7 % 2 = 1。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r125',
    type: 'trace',
    topic: '排序與搜尋',
    prompt: '下面是快速排序的「分割」步驟，用最後一個數當基準。程式會印出什麼？',
    code: c`int a[7] = {4, 8, 1, 6, 3, 7, 5};
int p = a[6], k = 0;
for (int i = 0; i < 6; i++)
    if (a[i] < p) {
        int t = a[i]; a[i] = a[k]; a[k] = t;
        k++;
    }
int t = a[6]; a[6] = a[k]; a[k] = t;
for (int i = 0; i < 7; i++) printf("%d ", a[i]);`,
    options: ['1 3 4 5 6 7 8', '4 1 3 5 6 8 7', '1 3 4 5 8 7 6', '4 1 3 5 8 7 6'],
    answer: 3,
    explain: '基準 p 是 5，k 是下一個「比 5 小的數」要放的位置。i 從頭走到尾，遇到 4、1、3 就依序換到第 0、1、2 格，陣列變成 4 1 3 6 8 7 5，k 是 3。最後把 5 和第 3 格的 6 交換，得到 4 1 3 5 8 7 6。5 左邊都比它小、右邊都比它大，但兩邊都還沒排好。',
    verify: { mode: 'output', program: MAIN },
  },
  {
    id: 'r126',
    type: 'trace',
    topic: '函式',
    prompt: '下面的程式會印出什麼？',
    code: c`#include <stdio.h>

void f(int a[], int n) {
    for (int i = 0; i < n; i++) a[i] *= 2;
    n = 0;
}

int main(void) {
    int a[3] = {1, 2, 3}, n = 3;
    f(a, n);
    printf("%d %d %d %d\n", a[0], a[1], a[2], n);
    return 0;
}`,
    options: ['2 4 6 3', '1 2 3 3', '2 4 6 0', '1 2 3 0'],
    answer: 0,
    explain: '陣列傳進函式時，傳的是陣列的位址，f 裡的 a 和 main 的 a 是同一個陣列，所以每一格都真的變成兩倍。n 是 int，傳進去的是複製的值，f 把自己的 n 改成 0，main 的 n 還是 3。',
    verify: { mode: 'output', program: '{{code}}' },
  },

  // ---------- 程式填空 ----------
  {
    id: 'r127',
    type: 'fill',
    topic: '結構',
    prompt: '用陣列存的鏈結串列：nd[i].val 是節點 i 的值，nd[i].next 是下一個節點的編號，−1 代表後面沒有了。insertAfter 要把節點 k 接到節點 p 的後面。空格應該填什麼？',
    code: c`struct Node { int val, next; };

void insertAfter(struct Node nd[], int p, int k) {
    nd[k].next = ____;
    nd[p].next = k;
}`,
    options: ['p', 'nd[p].next', 'k', '-1'],
    codeOptions: true,
    answer: 1,
    explain: 'k 要先接上 p 原本的下一個節點，p 再改成接到 k。兩行的順序不能對調：先改了 nd[p].next，p 原本的下一個節點就找不到了。',
    verify: {
      mode: 'fill',
      expect: '10 20 30 40',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    struct Node nd[4] = {{10, 1}, {20, 2}, {40, -1}, {30, -1}};
    insertAfter(nd, 1, 3);
    int c = 0;
    for (int q = 0; q != -1 && c < 8; q = nd[q].next, c++) printf("%d ", nd[q].val);
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r128',
    type: 'fill',
    topic: '結構',
    prompt: '長方形的四個邊都和座標軸平行，lo 是左下角、hi 是右上角。inside(r, p) 在點 p 落在長方形 r 的裡面或邊上時回傳 1，否則回傳 0。空格應該填什麼？',
    code: c`struct Pt { int x, y; };
struct Rect { struct Pt lo, hi; };

int inside(struct Rect r, struct Pt p) {
    return r.lo.x <= p.x && p.x <= r.hi.x && ____;
}`,
    options: ['r.lo.y <= p.x && p.x <= r.hi.y', 'p.y <= r.lo.y && r.hi.y <= p.y', 'r.lo.y <= p.y && p.y <= r.hi.y', 'r.lo.x <= p.y && p.y <= r.hi.x'],
    codeOptions: true,
    answer: 2,
    explain: 'r.lo.y 是「r 的左下角 lo 的 y 座標」，struct 裡面還有 struct，就用點號一層一層往裡面拿。x 座標前面已經檢查過了，空格要檢查 y 座標：p.y 要在下邊 r.lo.y 和上邊 r.hi.y 之間。',
    verify: {
      mode: 'fill',
      expect: '1 0 0 1 0 1',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    struct Rect r = {{0, 0}, {4, 3}};
    struct Pt p[6] = {{2, 2}, {2, 4}, {5, 1}, {4, 3}, {1, -1}, {0, 0}};
    for (int i = 0; i < 6; i++) printf("%d ", inside(r, p[i]));
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r129',
    type: 'fill',
    topic: '堆疊與佇列',
    prompt: '程式依序讀過陣列 a 的 n 個數，每讀一個就放進佇列，但佇列裡只留最近的 3 個數。每讀一個數，就印出佇列裡數字的總和。空格應該填什麼？',
    code: c`int q[100], head = 0, tail = 0, sum = 0;
for (int i = 0; i < n; i++) {
    q[tail++] = a[i];
    sum += a[i];
    if (____) sum -= q[head++];
    printf("%d ", sum);
}`,
    options: ['tail - head >= 3', 'tail > head', 'head > 3', 'tail - head > 3'],
    codeOptions: true,
    answer: 3,
    explain: '佇列裡的數是 q[head] 到 q[tail − 1]，一共 tail − head 個。放進新的數之後如果變成 4 個，就把最前面（最舊）的那個拿出來，總和也扣掉它。寫成 >= 3 的話，佇列裡只會留 2 個數。',
    verify: {
      mode: 'fill',
      expect: '1 3 6 9 12 15',
      program: c`#include <stdio.h>
int main(void) {
    int a[6] = {1, 2, 3, 4, 5, 6}, n = 6;
{{code}}
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r130',
    type: 'fill',
    topic: '堆疊與佇列',
    prompt: '要把字串 s 裡相鄰的兩個相同字元刪掉，刪完之後新變成相鄰的相同字元也要繼續刪，例如 abbaca 會變成 ca。程式用字元陣列 st 當作堆疊，最後 st 就是結果。空格應該填什麼？',
    code: c`int top = 0;
for (int i = 0; s[i] != '\0'; i++) {
    if (top > 0 && ____) top--;
    else st[top++] = s[i];
}
st[top] = '\0';`,
    options: ['st[top - 1] == s[i]', 'st[top] == s[i]', 's[i] == s[i + 1]', 'st[0] == s[i]'],
    codeOptions: true,
    answer: 0,
    explain: '依序看 s 的每個字元：和堆疊最上面的 st[top − 1] 一樣，兩個就互相抵消，把最上面的拿掉；不一樣就放進堆疊。abbaca：放 a、放 b，第二個 b 和 b 抵消，接著 a 和 a 抵消，再放 c、a，剩下 ca。st[top] 是最上面那個再上去一格，裡面不是堆疊的東西。',
    verify: {
      mode: 'fill',
      expect: '[ca][][abc][]',
      program: c`#include <stdio.h>
char st[100];
void run(const char *s) {
{{code}}
    printf("[%s]", st);
}
int main(void) {
    run("abbaca");
    run("aabb");
    run("abc");
    run("abccba");
    printf("\n");
    return 0;
}
`,
    },
  },
  {
    id: 'r131',
    type: 'fill',
    topic: '資料型態與運算',
    prompt: 'bit(n, k) 要回傳非負整數 n 的二進位從右邊數來第 k 位（最右邊是第 0 位）是 0 還是 1。例如 6 的二進位是 110，第 0 位是 0、第 1 位是 1。空格應該填什麼？',
    code: c`int bit(int n, int k) {
    return ____;
}`,
    options: ['(n >> k) & 1', 'n & k', 'n >> k', '(n & 1) >> k'],
    codeOptions: true,
    answer: 0,
    explain: 'n >> k 把 n 往右移 k 位，原本的第 k 位就移到了最右邊；再 & 1 只留下最右邊這一位。n & k 是把 n 和 k 兩個數逐位做 AND，和「第 k 位」無關。',
    verify: {
      mode: 'fill',
      expect: '1 0 1 1 0 0',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    printf("%d %d %d %d %d %d\n", bit(5, 0), bit(5, 1), bit(5, 2), bit(12, 3), bit(12, 0), bit(6, 0));
    return 0;
}
`,
    },
  },
  {
    id: 'r132',
    type: 'fill',
    topic: '排序與搜尋',
    prompt: '陣列 a 的前 n 個數已經由小到大排好，後面還有空位。insert 要把 x 放進去並保持由小到大，再回傳新的個數。空格應該填什麼？',
    code: c`int insert(int a[], int n, int x) {
    int i = n - 1;
    while (i >= 0 && ____) {
        a[i + 1] = a[i];
        i--;
    }
    a[i + 1] = x;
    return n + 1;
}`,
    options: ['a[i] < x', 'a[i] > a[i + 1]', 'i > x', 'a[i] > x'],
    codeOptions: true,
    answer: 3,
    explain: '從最後一個數往前看，比 x 大的數都往後移一格，空出位置；遇到不比 x 大的數就停下來，x 放在它的後面。插入排序每一輪做的就是這件事。',
    verify: {
      mode: 'fill',
      expect: '2 2 5 7 8',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    int a[10] = {0}, n = 0;
    int v[5] = {5, 2, 8, 2, 7};
    for (int k = 0; k < 5; k++) n = insert(a, n, v[k]);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
`,
    },
  },

  // ---------- 程式測試與除錯 ----------
  {
    id: 'r133',
    type: 'debug',
    topic: '結構',
    prompt: 's 是 n 位學生的陣列。sortByScore 想依分數由高到低排序，排完之後分數確實由高到低，名字和分數卻對不起來。原因是什麼？',
    code: c`struct Student { char name[8]; int score; };

void sortByScore(struct Student s[], int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (s[j].score > s[i].score) {
                int t = s[i].score;
                s[i].score = s[j].score;
                s[j].score = t;
            }
}`,
    options: ['內層迴圈應該從 j = 0 開始', '只交換了分數，名字還留在原位；應該整個 struct 一起交換', '比較應該寫成 s[j].score < s[i].score', 'struct 陣列不能排序，要先把分數複製到另一個陣列'],
    answer: 1,
    explain: '每個學生的名字和分數放在同一個 struct 裡，排序時要整個 struct 一起換：struct Student t = s[i]; s[i] = s[j]; s[j] = t;。只換 score 的話，名字都還在原來的位置，就和別人的分數配在一起了。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <string.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    struct Student s[4] = {{"Ann", 70}, {"Ben", 95}, {"Cat", 80}, {"Dan", 60}};
    sortByScore(s, 4);
    int desc = 1;
    for (int i = 1; i < 4; i++) if (s[i].score > s[i - 1].score) desc = 0;
    int stayed = !strcmp(s[0].name, "Ann") && !strcmp(s[1].name, "Ben") && !strcmp(s[2].name, "Cat") && !strcmp(s[3].name, "Dan");
    if (desc && stayed && s[0].score == 95) printf("%s\n", opt[1]);
    return 0;
}
`,
    },
  },
  {
    id: 'r134',
    type: 'debug',
    topic: '結構',
    prompt: 's 是 4 位學生的陣列。這段程式想印出分數最高的學生名字，但有錯誤。用下列哪一組分數（依序是 s[0] 到 s[3] 的分數）測試，可以發現錯誤？',
    code: c`int best = 0;
for (int i = 1; i < 4; i++)
    if (s[i].score > best) best = i;
printf("%s\n", s[best].name);`,
    options: ['50 60 70 80', '10 20 30 40', '90 80 70 60', '0 0 0 5'],
    answer: 2,
    explain: 'best 存的是編號，條件卻拿 s[i].score 和 best 這個編號比，應該和 s[best].score 比。分數通常比編號大，所以 best 幾乎每次都被換掉，最後總是指向最後一個人。最高分剛好在最後的資料看不出錯；90 80 70 60 會印出 60 分的那個人。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <string.h>
struct Student { char name[8]; int score; };
static char buf[64];
static int blen;
#define printf(...) (blen += sprintf(buf + blen, __VA_ARGS__))
void run(struct Student s[]) {
{{code}}
}
#undef printf
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int k = 0; k < {{count}}; k++) {
        struct Student s[4] = {{"A", 0}, {"B", 0}, {"C", 0}, {"D", 0}};
        sscanf(opt[k], "%d %d %d %d", &s[0].score, &s[1].score, &s[2].score, &s[3].score);
        int good = 0;
        for (int i = 1; i < 4; i++) if (s[i].score > s[good].score) good = i;
        blen = 0;
        buf[0] = '\0';
        run(s);
        char want[16];
        sprintf(want, "%s\n", s[good].name);
        if (strcmp(buf, want) != 0) printf("%s\n", opt[k]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r135',
    type: 'debug',
    topic: '堆疊與佇列',
    prompt: '程式用下面的佇列處理工作。佇列裡同時最多只會有 10 個數，陣列卻開了 100 格。放進佇列的總次數不多時都正常，超過 100 次之後就出錯了。原因是什麼？',
    code: c`int q[100], head = 0, tail = 0;
void push(int x) { q[tail++] = x; }
int pop(void) { return q[head++]; }`,
    options: ['head 和 tail 都只會往後走，拿出來的位置不會再用到，第 101 次放進去就超出陣列了', '佇列裡同時有 10 個數，已經超過陣列的大小', 'pop 應該拿 q[tail]，因為最後放進去的要先出來', 'push 應該寫成 q[++tail] = x'],
    answer: 0,
    explain: '每放一次 tail 就加 1。就算前面的數已經拿走了，那些位置也不會再用，所以能放進去的「總次數」只有 100 次，和佇列裡同時有幾個數無關。解法是讓 head 和 tail 走到尾端時繞回 0，也就是環狀佇列：tail = (tail + 1) % 100。',
  },
  {
    id: 'r136',
    type: 'debug',
    topic: '資料型態與運算',
    prompt: '這段程式想在 x 介於 1 到 10 之間（包含 1 和 10）時印出 in，否則印出 out。用下列哪一個 x 測試，可以發現錯誤？',
    code: c`if (1 <= x <= 10) printf("in\n");
else printf("out\n");`,
    options: ['1', '20', '5', '10'],
    answer: 1,
    explain: '1 <= x <= 10 會先算 1 <= x，結果是 1（成立）或 0（不成立），再拿這個 0 或 1 和 10 比，一定成立。所以不管 x 是多少都印 in，只有範圍外的 x 才看得出錯，例如 20。要寫成 1 <= x && x <= 10。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <string.h>
static char buf[64];
static int blen;
#define printf(...) (blen += sprintf(buf + blen, __VA_ARGS__))
void run(int x) {
{{code}}
}
#undef printf
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int k = 0; k < {{count}}; k++) {
        int x;
        sscanf(opt[k], "%d", &x);
        blen = 0;
        buf[0] = '\0';
        run(x);
        const char *want = (1 <= x && x <= 10) ? "in\n" : "out\n";
        if (strcmp(buf, want) != 0) printf("%s\n", opt[k]);
    }
    return 0;
}
`,
    },
  },
  {
    id: 'r137',
    type: 'debug',
    topic: '函式',
    prompt: '這支程式想印出 1 3 6（也就是 1、1 + 2、1 + 2 + 3），卻印出 1 6。原因是什麼？',
    code: c`#include <stdio.h>

int i;

int sum(int n) {
    int s = 0;
    for (i = 1; i <= n; i++) s += i;
    return s;
}

int main(void) {
    for (i = 1; i <= 3; i++) printf("%d ", sum(i));
    printf("\n");
    return 0;
}`,
    options: ['sum 少了 return，回傳值不固定', 'printf 不能直接印出函式的回傳值', 'main 的迴圈條件應該寫成 i < 3', 'main 和 sum 用的是同一個全域變數 i，sum 跑完之後 i 被改掉了'],
    answer: 3,
    explain: 'i 宣告在所有函式外面，main 和 sum 改的都是它。main 的 i 是 1 時呼叫 sum(1)，sum 跑完時 i 變成 2；回到 main 再加 1 變成 3，所以下一次直接算 sum(3)，之後 i 變成 5，迴圈就結束了。迴圈變數要在各自的函式裡宣告，例如 for (int i = 1; ...)。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <string.h>
static char buf[64];
static int blen;
#define printf(...) (blen += sprintf(buf + blen, __VA_ARGS__))
#define main program_main
{{code}}
#undef main
#undef printf
int main(void) {
    const char *opt[{{count}}] = {{options}};
    program_main();
    if (strcmp(buf, "1 6 \n") == 0) printf("%s\n", opt[3]);
    return 0;
}
`,
    },
  },
  {
    id: 'r138',
    type: 'debug',
    topic: '遞迴',
    prompt: 'show(n) 想由左到右印出正整數 n 的每一位數，例如 show(123) 印出 1 2 3，但有錯誤。用下列哪一個 n 測試，可以發現錯誤？',
    code: c`void show(int n) {
    if (n == 0) return;
    printf("%d ", n % 10);
    show(n / 10);
}`,
    options: ['121', '7', '44', '123'],
    answer: 3,
    explain: 'printf 寫在遞迴呼叫的前面，所以先印個位數，再去處理前面的位數，順序剛好反過來。7、44、121 倒過來還是一樣，看不出錯；123 會印出 3 2 1。要先呼叫 show(n / 10)，再印 n % 10。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <string.h>
static char buf[64];
static int blen;
#define printf(...) (blen += sprintf(buf + blen, __VA_ARGS__))
{{code}}
#undef printf
int main(void) {
    const char *opt[{{count}}] = {{options}};
    for (int k = 0; k < {{count}}; k++) {
        int n;
        sscanf(opt[k], "%d", &n);
        blen = 0;
        buf[0] = '\0';
        show(n);
        char want[64] = "";
        for (int i = 0; opt[k][i] != '\0'; i++) {
            char t[3] = {opt[k][i], ' ', '\0'};
            strcat(want, t);
        }
        if (strcmp(buf, want) != 0) printf("%s\n", opt[k]);
    }
    return 0;
}
`,
    },
  },

  // ---------- 程式效能分析 ----------
  {
    id: 'r139',
    type: 'perf',
    topic: '結構',
    prompt: 'sortRec 用選擇排序把 n 筆資料依 key 由小到大排好，並回傳交換了幾次。每筆資料都是很大的 struct，交換一次要複製一千多個位元組。不管資料原本的順序是什麼，回傳值最多是多少？',
    code: c`struct Rec { int key; char data[1000]; };

int sortRec(struct Rec r[], int n) {
    int cnt = 0;
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (r[j].key < r[m].key) m = j;
        if (m != i) {
            struct Rec t = r[i]; r[i] = r[m]; r[m] = t;
            cnt++;
        }
    }
    return cnt;
}`,
    options: ['n(n − 1) / 2', 'n − 1', 'n', 'n / 2'],
    answer: 1,
    explain: '外層迴圈跑 n − 1 輪，每一輪最多交換一次，所以最多交換 n − 1 次。比較的次數一定是 n(n − 1) / 2，但 struct 很大的時候，交換（整份複製）比比較花時間得多。選擇排序交換的次數很少，這是它的優點。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
struct Rec rec[8];
int perm[8], best[9];
void gen(int n, int k, int used) {
    if (k == n) {
        for (int i = 0; i < n; i++) rec[i].key = perm[i];
        int c = sortRec(rec, n);
        if (c > best[n]) best[n] = c;
        return;
    }
    for (int v = 0; v < n; v++)
        if (!((used >> v) & 1)) { perm[k] = v; gen(n, k + 1, used | (1 << v)); }
}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok = 1;
    for (int n = 1; n <= 7; n++) {
        best[n] = -1;
        gen(n, 0, 0);
        if (best[n] != n - 1) ok = 0;
    }
    if (ok) printf("%s\n", opt[1]);
    return 0;
}
`,
    },
  },
  {
    id: 'r140',
    type: 'perf',
    topic: '堆疊與佇列',
    prompt: '陣列 a 有 n 個數。不管 a 裡面是什麼數，迴圈結束後 cnt 最多是多少？',
    code: c`int st[100], top = 0, cnt = 0;
for (int i = 0; i < n; i++) {
    while (top > 0 && st[top - 1] <= a[i]) {
        top--;
        cnt++;
    }
    st[top++] = a[i];
}`,
    options: ['n − 1', 'n(n − 1) / 2', 'n²', 'n'],
    answer: 0,
    explain: '每個數只會被放進堆疊一次，所以最多也只會被拿出來一次。一共放進去 n 次，而最後放進去的 a[n − 1] 不會被拿出來，所以 cnt 最多是 n − 1（例如 a 由小到大排好時）。雖然有兩層迴圈，全部加起來只要 O(n) 的時間。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok = 1;
    for (int n = 1; n <= 8; n++) {
        int total = 1, best = -1;
        for (int i = 0; i < n; i++) total *= 3;
        for (int m = 0; m < total; m++) {
            int a[8], c = m;
            for (int i = 0; i < n; i++) { a[i] = c % 3; c /= 3; }
            {
{{code}}
                if (cnt > best) best = cnt;
            }
        }
        if (best != n - 1) ok = 0;
    }
    if (ok) printf("%s\n", opt[0]);
    return 0;
}
`,
    },
  },
  {
    id: 'r141',
    type: 'perf',
    topic: '堆疊與佇列',
    prompt: 'n × n 的方格每一格都可以走。下面從左上角開始做廣度優先搜尋（BFS），seen 記錄哪些格子已經放進過佇列。n = 10 時，迴圈結束後 cnt 是多少？',
    code: c`int qr[10000], qc[10000], head = 0, tail = 0, cnt = 0;
int seen[100][100] = {0};
int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
qr[tail] = 0; qc[tail] = 0; tail++;
seen[0][0] = 1;
while (head < tail) {
    int r = qr[head], c = qc[head];
    head++;
    cnt++;
    for (int k = 0; k < 4; k++) {
        int nr = r + dr[k], nc = c + dc[k];
        if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
        if (seen[nr][nc]) continue;
        seen[nr][nc] = 1;
        qr[tail] = nr; qc[tail] = nc; tail++;
    }
}`,
    options: ['100', '400', '40', '20'],
    answer: 0,
    explain: '一格放進佇列時就標記 seen，之後就不會再放進去，所以每一格都只會進出佇列一次，cnt 就是格子數 10 × 10 = 100。每一格還要檢查 4 個方向，那是另外大約 400 次的檢查，不算在 cnt 裡。BFS 的時間和格子數成正比。',
    verify: { mode: 'output', program: COUNT(10) },
  },
  {
    id: 'r142',
    type: 'perf',
    topic: '資料型態與運算',
    prompt: '有 q = 100000 次詢問，每次給一個 int 變數 n（1 ≤ n ≤ 10⁹），要回答 1 + 2 + … + n。下列哪一種做法又快又正確？',
    options: [
      '用迴圈從 1 加到 n，總和存在 long long',
      '用 n * (n + 1) / 2 計算，結果存在 int',
      '用 n * (n + 1) / 2 計算，結果存在 long long',
      '用 (long long)n * (n + 1) / 2 計算，結果存在 long long',
    ],
    answer: 3,
    explain: '迴圈每次要加 n 次，最壞要做 10⁵ × 10⁹ 次，太慢。公式只要算一次，但 n × (n + 1) 最大大約是 10¹⁸，遠遠超過 int 的範圍（大約 21 億）。n * (n + 1) 兩邊都是 int，乘的時候就已經超出範圍，算完才存進 long long 也來不及；要先把其中一個數轉成 long long，乘法才會用 long long 來算。',
  },
  {
    id: 'r143',
    type: 'perf',
    topic: '排序與搜尋',
    prompt: '下面的泡沫排序在某一輪完全沒有交換時就提早結束。a 有 n = 100 個數，而且已經由小到大排好。迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
for (int p = 0; p < n - 1; p++) {
    int swapped = 0;
    for (int j = 0; j < n - 1 - p; j++) {
        cnt++;
        if (a[j] > a[j + 1]) {
            int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            swapped = 1;
        }
    }
    if (!swapped) break;
}`,
    options: ['4950', '100', '99', '1'],
    answer: 2,
    explain: '陣列已經排好，第一輪比較 n − 1 = 99 次都不用交換，swapped 還是 0，就直接 break 了。這是泡沫排序最好的情況，只要 O(n)；最壞的情況（由大到小）還是要比較 n(n − 1) / 2 = 4950 次。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    int n = 100, a[100];
    for (int i = 0; i < n; i++) a[i] = i * 3;
{{code}}
    printf("%d\n", cnt);
    return 0;
}
`,
    },
  },
  {
    id: 'r144',
    type: 'perf',
    topic: '陣列與字串',
    prompt: '下面的程式算出陣列 a 每一段連續 k 個數的總和，存進 sum。n = 10、k = 3 時，迴圈結束後 cnt 是多少？',
    code: c`int cnt = 0;
for (int i = 0; i + k <= n; i++) {
    int s = 0;
    for (int j = i; j < i + k; j++) {
        s += a[j];
        cnt++;
    }
    sum[i] = s;
}`,
    options: ['24', '30', '8', '27'],
    answer: 0,
    explain: 'i 從 0 到 7，一共 8 段，每段加 3 次，8 × 3 = 24。一般來說是 (n − k + 1) × k 次，k 大約是 n / 2 時就和 n² 同一個等級。可以改用「滑動視窗」：下一段的總和 = 這一段的總和 − a[i] + a[i + k]，每段只要算一次加減。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    int n = 10, k = 3, a[10] = {3, 1, 4, 1, 5, 9, 2, 6, 5, 3}, sum[10];
{{code}}
    printf("%d\n", cnt);
    return 0;
}
`,
    },
  },

  // ---------- 解析計算邏輯 ----------
  {
    id: 'r145',
    type: 'logic',
    topic: '結構',
    prompt: 'struct Seg 代表一段時間，從 s 開始、到 e 結束（s < e）。f(a, b) 回傳 1 代表什麼？',
    code: c`struct Seg { int s, e; };

int f(struct Seg a, struct Seg b) {
    return a.s < b.e && b.s < a.e;
}`,
    options: ['a 完全包含 b', 'a 比 b 早開始', 'a 和 b 有重疊的時間（只在端點碰到不算）', 'a 和 b 完全沒有重疊'],
    answer: 2,
    explain: '兩段時間沒有重疊只有兩種情況：a 在 b 開始前就結束了（a.e <= b.s），或 b 在 a 開始前就結束了（b.e <= a.s）。把這兩種情況都排除，就是 a.s < b.e 而且 b.s < a.e，也就是兩段有重疊。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int as = 0; as < 7; as++) for (int ae = as + 1; ae <= 7; ae++)
    for (int bs = 0; bs < 7; bs++) for (int be = bs + 1; be <= 7; be++) {
        struct Seg a = {as, ae}, b = {bs, be};
        int lo = as > bs ? as : bs, hi = ae < be ? ae : be;
        int overlap = hi > lo, r = f(a, b);
        if (r != (as <= bs && be <= ae)) ok[0] = 0;
        if (r != (as < bs)) ok[1] = 0;
        if (r != overlap) ok[2] = 0;
        if (r != !overlap) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r146',
    type: 'logic',
    topic: '結構',
    prompt: 'struct Frac 代表分數 p / q，p 和 q 都是正整數。f(a, b) 回傳 1 代表什麼？',
    code: c`struct Frac { int p, q; };

int f(struct Frac a, struct Frac b) {
    return a.p * b.q < b.p * a.q;
}`,
    options: ['a 的分子比 b 的分子小', 'a 比 b 小', 'a 比 b 大', 'a 的分母比 b 的分母小'],
    answer: 1,
    explain: '要比較 a.p / a.q 和 b.p / b.q，兩邊同乘 a.q × b.q（都是正數，不等號的方向不變），就變成 a.p × b.q < b.p × a.q。這樣只用整數乘法，不用除法，也不會有小數的誤差。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int ap = 1; ap <= 8; ap++) for (int aq = 1; aq <= 8; aq++)
    for (int bp = 1; bp <= 8; bp++) for (int bq = 1; bq <= 8; bq++) {
        struct Frac a = {ap, aq}, b = {bp, bq};
        double x = (double)ap / aq, y = (double)bp / bq;
        int r = f(a, b);
        if (r != (ap < bp)) ok[0] = 0;
        if (r != (x < y - 1e-12)) ok[1] = 0;
        if (r != (x > y + 1e-12)) ok[2] = 0;
        if (r != (aq < bq)) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r147',
    type: 'logic',
    topic: '堆疊與佇列',
    prompt: '陣列 a 有 n 個數。程式從最後一個數往前做，結束後 b[i] 是什麼？',
    code: c`int st[100], top = 0;
for (int i = n - 1; i >= 0; i--) {
    while (top > 0 && st[top - 1] <= a[i]) top--;
    b[i] = top > 0 ? st[top - 1] : -1;
    st[top++] = a[i];
}`,
    options: ['a[i] 右邊最大的數，沒有的話是 −1', 'a[i] 左邊第一個比 a[i] 大的數，沒有的話是 −1', 'a[i] 右邊第一個比 a[i] 小的數，沒有的話是 −1', 'a[i] 右邊第一個比 a[i] 大的數，沒有的話是 −1'],
    answer: 3,
    explain: '堆疊裡放的是 a[i] 右邊、還可能是答案的數。比 a[i] 小或一樣大的數不會是 a[i] 的答案；對更左邊的數來說，a[i] 比它們更近、又不比它們小，所以它們以後也用不到，可以直接拿掉。拿完之後最上面那個，就是 a[i] 右邊第一個比它大的數。每個數最多進出堆疊一次，整段只要 O(n)。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 7;
    for (int t = 0; t < 2000; t++) {
        int n = 1 + t % 9, a[10], b[10];
        for (int i = 0; i < n; i++) { seed = seed * 1103515245u + 12345u; a[i] = (int)((seed >> 16) % 6); }
        {
{{code}}
        }
        for (int i = 0; i < n; i++) {
            int rmax = -1, lgt = -1, rlt = -1, rgt = -1;
            for (int j = i + 1; j < n; j++) if (a[j] > rmax) rmax = a[j];
            for (int j = i - 1; j >= 0; j--) if (a[j] > a[i]) { lgt = a[j]; break; }
            for (int j = i + 1; j < n; j++) if (a[j] < a[i]) { rlt = a[j]; break; }
            for (int j = i + 1; j < n; j++) if (a[j] > a[i]) { rgt = a[j]; break; }
            if (b[i] != rmax) ok[0] = 0;
            if (b[i] != lgt) ok[1] = 0;
            if (b[i] != rlt) ok[2] = 0;
            if (b[i] != rgt) ok[3] = 0;
        }
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r148',
    type: 'logic',
    topic: '資料型態與運算',
    prompt: 'x 是整數，可能是負數。f(x) 的值是什麼？',
    code: c`int f(int x) {
    return (x % 3 + 3) % 3;
}`,
    options: ['(x + 3) / 3', 'x 除以 3 的餘數，而且一定是 0、1、2 其中一個（x 是負數也一樣）', '和 x % 3 一樣，x 是負數時結果是負的或 0', 'x 的絕對值除以 3 的餘數'],
    answer: 1,
    explain: 'x 是負數時，C 的 x % 3 可能是 −1 或 −2。先加 3 會變成 1 到 5 之間的數，再 % 3 一次就落在 0 到 2。例如 x = −1：−1 % 3 = −1，加 3 是 2，2 % 3 = 2，而 −1 確實比 3 的倍數 −3 多 2。x 不是負數時，加 3 再 % 3 不會改變結果。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
#include <stdlib.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int x = -300; x <= 300; x++) {
        int r = f(x), m = 0;
        while ((x - m) % 3 != 0) m++;
        if (r != (x + 3) / 3) ok[0] = 0;
        if (r != m) ok[1] = 0;
        if (r != x % 3) ok[2] = 0;
        if (r != abs(x) % 3) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r149',
    type: 'logic',
    topic: '排序與搜尋',
    prompt: '陣列 a 有 n 個數，由小到大排好，是 1 到 n + 1 這 n + 1 個整數少掉其中一個。f(a, n) 回傳的是什麼？',
    code: c`int f(int a[], int n) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] == mid + 1) lo = mid + 1;
        else hi = mid - 1;
    }
    return lo + 1;
}`,
    options: ['少掉的那個數', 'a 裡最大的數', 'n + 1', '少掉的那個數的前一個數'],
    answer: 0,
    explain: '在少掉的數前面，a[i] 剛好等於 i + 1；從少掉的地方開始，後面的數都往前擠了一格，變成 a[i] = i + 2。所以「a[mid] == mid + 1」在前半段成立、後半段不成立，二分搜找的是第一個不成立的位置 lo，少掉的數就是 lo + 1。只要比較大約 log n 次。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    for (int n = 1; n <= 12; n++)
        for (int miss = 1; miss <= n + 1; miss++) {
            int a[16], k = 0;
            for (int v = 1; v <= n + 1; v++) if (v != miss) a[k++] = v;
            int r = f(a, n);
            if (r != miss) ok[0] = 0;
            if (r != a[n - 1]) ok[1] = 0;
            if (r != n + 1) ok[2] = 0;
            if (r != miss - 1) ok[3] = 0;
        }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
  {
    id: 'r150',
    type: 'logic',
    topic: '函式',
    prompt: '陣列 a 有 n 個數（n ≥ 1）。呼叫 f(a, n, &x, &y) 之後，x 和 y 是什麼？',
    code: c`void f(int a[], int n, int *p, int *q) {
    *p = 0;
    *q = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > a[*p]) *p = i;
        if (a[i] <= a[*q]) *q = i;
    }
}`,
    options: ['x 是最大的數，y 是最小的數', 'x 是最大的數第一次出現的位置，y 是最小的數第一次出現的位置', 'x 是最大的數第一次出現的位置，y 是最小的數最後一次出現的位置', 'x 和 y 不會改變，因為函式改不到 main 裡的變數'],
    answer: 2,
    explain: 'p、q 是 x、y 的位址，*p、*q 改的就是 x、y 本身，這是讓函式「傳回」兩個值的方法。x 和 y 存的是位置，不是數值。*p 只在遇到更大的數時才換，所以停在最大值第一次出現的地方；*q 的條件是 <=，遇到一樣小的也會換，所以停在最小值最後一次出現的地方。',
    verify: {
      mode: 'output',
      program: c`#include <stdio.h>
{{code}}
int main(void) {
    const char *opt[{{count}}] = {{options}};
    int ok[4] = {1, 1, 1, 1};
    unsigned seed = 5;
    for (int t = 0; t < 2000; t++) {
        int n = 1 + t % 8, a[8];
        for (int i = 0; i < n; i++) { seed = seed * 1103515245u + 12345u; a[i] = (int)((seed >> 16) % 4); }
        int x = -1, y = -1;
        f(a, n, &x, &y);
        int mx = a[0], mn = a[0];
        for (int i = 0; i < n; i++) { if (a[i] > mx) mx = a[i]; if (a[i] < mn) mn = a[i]; }
        int firstMax = -1, firstMin = -1, lastMin = -1;
        for (int i = 0; i < n; i++) {
            if (a[i] == mx && firstMax < 0) firstMax = i;
            if (a[i] == mn && firstMin < 0) firstMin = i;
            if (a[i] == mn) lastMin = i;
        }
        if (!(x == mx && y == mn)) ok[0] = 0;
        if (!(x == firstMax && y == firstMin)) ok[1] = 0;
        if (!(x == firstMax && y == lastMin)) ok[2] = 0;
        if (!(x == -1 && y == -1)) ok[3] = 0;
    }
    for (int i = 0; i < 4; i++) if (ok[i]) printf("%s\n", opt[i]);
    return 0;
}
`,
    },
  },
];
