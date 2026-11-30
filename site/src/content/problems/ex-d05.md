---
title: 最長遞增子序列
kind: exercise
level: D
topics: [動態規劃, 最長遞增子序列, 二分搜]
timeLimit: 1
subtasks:
  - points: 40
    desc: n ≤ 5000
  - points: 60
    desc: n ≤ 200000
samples:
  - input: |
      6
      3 1 4 1 5 9
    output: |
      4
    note: 例如 1 4 5 9 或 3 4 5 9。
  - input: |
      5
      5 5 5 5 5
    output: |
      1
    note: 要嚴格遞增，一樣大的數不能同時選。
  - input: |
      7
      2 2 3 1 4 0 5
    output: |
      4
    note: 例如 2 3 4 5。
hints:
  - n ≤ 5000 時可以用 O(n²) 的 DP：dp[i] 是以第 i 個數結尾的最長長度，答案是全部 dp[i] 的最大值。
  - n 到 20 萬要用 O(n log n)：tails[k] 記錄長度 k + 1 的遞增子序列最小的結尾，每讀一個數就用 lower_bound 找到位置，替換或接在最後。
  - 要嚴格遞增，所以用 lower_bound（第一個大於等於 x 的位置），不是 upper_bound。
lessons: [d/05-dp-classic]
starter: |
  #include <iostream>
  #include <vector>
  #include <algorithm>
  using namespace std;

  int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      int n;
      cin >> n;
      // 算出最長嚴格遞增子序列的長度

      return 0;
  }
---

有一串 `n` 個整數。從中挑出一些數，**保持原本的先後順序**（不一定要相鄰），讓挑出來的數**嚴格遞增**。最多能挑出幾個數？

## 輸入

第一行有一個整數 `n`。

第二行有 `n` 個整數。

- 1 ≤ `n` ≤ 200000
- 每個數介於 −10^9 和 10^9 之間

## 輸出

輸出一個整數，是最長嚴格遞增子序列的長度。
