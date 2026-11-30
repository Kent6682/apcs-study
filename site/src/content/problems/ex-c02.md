---
title: 河內塔
kind: exercise
level: C
topics: [遞迴]
timeLimit: 1
subtasks:
  - points: 100
    desc: 1 ≤ n ≤ 10
samples:
  - input: |
      1
    output: |
      1
      1 A C
  - input: |
      2
    output: |
      3
      1 A B
      2 A C
      1 B C
    note: 先把 1 號移到 B 讓開，2 號才能移到 C，最後 1 號再移到 C 疊在 2 號上面。
  - input: |
      3
    output: |
      7
      1 A C
      2 A B
      1 C B
      3 A C
      1 B A
      2 B C
      1 A C
hints:
  - 要把 n 個圓盤從 A 搬到 C：先把上面的 n − 1 個從 A 搬到 B（借用 C），再把第 n 號從 A 搬到 C，最後把那 n − 1 個從 B 搬到 C（借用 A）。
  - 寫成函式 hanoi(n, 起點, 終點, 借用的柱子)，n 是 0 的時候什麼都不用做。
  - 最少的步數是 2^n − 1，可以寫成 (1 << n) - 1。
lessons: [c/02-recursion]
starter: |
  #include <iostream>
  using namespace std;

  void hanoi(int n, char from, char to, char via) {
      // 把 n 個圓盤從 from 搬到 to，可以借用 via

  }

  int main() {
      int n;
      cin >> n;
      // 先輸出最少步數，再輸出每一步

      return 0;
  }
---

有三根柱子 A、B、C。A 上面疊著 `n` 個大小都不同的圓盤，由上到下編號 1 到 `n`，1 號最小、`n` 號最大。

要把全部的圓盤搬到 C，規則是：

- 每次只能搬一個圓盤，而且只能搬某根柱子最上面的那一個。
- 大的圓盤不能放在小的圓盤上面。

請用最少的步數搬完。最少步數的搬法只有一種，請先輸出最少的步數，再依序輸出每一步。

## 輸入

一行，有一個整數 `n`。

- 1 ≤ `n` ≤ 10

## 輸出

第一行輸出最少的步數。

接下來每行輸出一步，格式是「圓盤編號 從哪根柱子 搬到哪根柱子」，例如 `1 A C` 代表把 1 號圓盤從 A 搬到 C。
