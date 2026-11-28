---
title: 長方形的周長與面積
kind: exercise
level: A
topics: [變數, 輸入, 算術運算]
timeLimit: 1
subtasks:
  - points: 100
    desc: 1 ≤ w、h ≤ 1000
samples:
  - input: |
      3 4
    output: |
      14
      12
    note: 周長是 2 × (3 + 4) = 14，面積是 3 × 4 = 12。
  - input: |
      10 1
    output: |
      22
      10
hints:
  - 先宣告兩個 int 變數，再用 cin >> w >> h; 一次讀進兩個數。
  - 周長是 2 * (w + h)。乘號要寫成 *，不能省略，2(w + h) 會編譯失敗。
  - 兩個答案各占一行，所以每個答案後面都要輸出 "\n"。
lessons: [a/02-variables]
starter: |
  #include <iostream>
  using namespace std;

  int main() {
      int w, h;
      // 讀入 w 和 h，再輸出周長和面積

      return 0;
  }
---

輸入長方形的寬 `w` 和高 `h`，請算出它的周長和面積。

## 輸入

一行，有兩個整數 `w`、`h`，中間以一個空格隔開。

- 1 ≤ `w`、`h` ≤ 1000

## 輸出

輸出兩行。第一行是周長，第二行是面積。
