---
title: 數字倒過來
kind: exercise
level: A
topics: [取餘數, 溢位, 迴圈]
timeLimit: 1
subtasks:
  - points: 100
    desc: 0 ≤ n ≤ 10^18
samples:
  - input: |
      9075
    output: |
      4 21 5709
    note: 9075 有 4 位數，數字和是 9 + 0 + 7 + 5 = 21，倒過來是 5709。
  - input: |
      1200
    output: |
      4 3 21
    note: 倒過來是 0021，開頭的 0 不寫，所以是 21。
  - input: |
      0
    output: |
      1 0 0
    note: 0 是一位數。
hints:
  - n 最大到 10 的 18 次方，超過 int 的範圍，要用 long long 讀進來。倒過來的數也要用 long long。
  - 用 while 迴圈：n % 10 是個位數，n /= 10 去掉個位數。倒過來的數用 r = r * 10 + 個位數，一位一位接上去。
  - n 是 0 的時候，while (n > 0) 一次都不會執行，要另外處理，或改用 do { ... } while (n > 0);。
lessons: [a/06-integer-traps]
starter: |
  #include <iostream>
  using namespace std;

  int main() {
      // 讀入 n，算出位數、數字和、倒過來的數

      return 0;
  }
---

輸入一個整數 `n`，請算出三件事：

1. `n` 有幾位數。
2. `n` 每一位數字的和。
3. 把 `n` 的數字順序倒過來之後的數。倒過來以後開頭的 0 不寫，例如 1200 倒過來是 21。

## 輸入

一行，有一個整數 `n`。

- 0 ≤ `n` ≤ 10^18

## 輸出

一行，有三個整數：位數、數字和、倒過來的數，以一個空格隔開。
