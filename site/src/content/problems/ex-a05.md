---
title: 整數邊長的三角形
kind: exercise
level: A
topics: [巢狀迴圈, 枚舉]
timeLimit: 1
subtasks:
  - points: 100
    desc: 1 ≤ n ≤ 100
samples:
  - input: |
      2
    output: |
      3
    note: 三個邊都不超過 2 的三角形有 1 1 1、1 2 2、2 2 2 三種。1 1 2 不行，因為 1 + 1 沒有大於 2。
  - input: |
      3
    output: |
      7
    note: 除了上面三種，還有 1 3 3、2 2 3、2 3 3、3 3 3。1 2 3 不行：1 + 2 剛好等於 3，三個邊會攤平成一條線。
hints:
  - 用三層迴圈列出三個邊 a、b、c。為了不重複計算，規定 a ≤ b ≤ c：b 從 a 開始，c 從 b 開始。
  - 三個邊能圍成三角形，條件是任兩邊的和都大於第三邊。排好 a ≤ b ≤ c 之後，只要檢查最短的兩邊 a + b > c 就夠了。
  - 要「大於」，不是「大於等於」。1、2、3 圍不出三角形。
lessons: [a/05-nested-loops]
starter: |
  #include <iostream>
  using namespace std;

  int main() {
      int n;
      cin >> n;
      // 列出所有 a ≤ b ≤ c ≤ n 的組合，數一數有幾種能圍成三角形

      return 0;
  }
---

三個邊長都是正整數、而且都不超過 `n` 的三角形，一共有幾種？

只看三個邊長是哪三個數，不管順序。例如 2、3、4 和 4、3、2 算同一種。

## 輸入

一行，有一個整數 `n`。

- 1 ≤ `n` ≤ 100

## 輸出

輸出一個整數，是三角形的種數。
