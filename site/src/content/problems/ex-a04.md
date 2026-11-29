---
title: 及格人數與最高分
kind: exercise
level: A
topics: [迴圈, 條件判斷]
timeLimit: 1
subtasks:
  - points: 100
    desc: 1 ≤ n ≤ 100，0 ≤ 分數 ≤ 100
samples:
  - input: |
      5
      58 60 92 47 60
    output: |
      3
      92
    note: 60 分以上的有 60、92、60 三個，最高分是 92。
  - input: |
      3
      12 0 59
    output: |
      0
      59
    note: 沒有人及格，第一行輸出 0。最高分還是要輸出。
hints:
  - 先讀進 n，再用 for (int i = 0; i < n; i++) 跑 n 次，每一輪讀一個分數。
  - 及格人數用一個變數記，在迴圈外面設成 0，遇到 60 分以上就加 1。
  - 最高分可以先放第一個分數，之後遇到更高的就換掉。這一題的分數不會是負的，所以從 0 開始也可以。
lessons: [a/04-loops]
starter: |
  #include <iostream>
  using namespace std;

  int main() {
      int n;
      cin >> n;
      // 用迴圈讀進 n 個分數，算出及格人數和最高分

      return 0;
  }
---

全班有 `n` 個人，輸入每個人的考試分數。請算出有幾個人及格（60 分以上，含 60 分），以及最高分是多少。

## 輸入

第一行有一個整數 `n`，是人數。

第二行有 `n` 個整數，是每個人的分數，以空格隔開。

- 1 ≤ `n` ≤ 100
- 0 ≤ 分數 ≤ 100

## 輸出

輸出兩行。第一行是及格的人數，第二行是最高分。
