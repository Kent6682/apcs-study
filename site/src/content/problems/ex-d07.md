---
title: 最短的送貨路線
kind: exercise
level: D
topics: [圖, 最短路, Dijkstra]
timeLimit: 1
subtasks:
  - points: 30
    desc: n、m ≤ 1000
  - points: 70
    desc: n、m ≤ 200000
samples:
  - input: |
      4 5
      1 2 5
      1 3 2
      3 2 1
      2 4 1
      3 4 7
    output: |
      4
    note: 走 1 → 3 → 2 → 4，長度 2 + 1 + 1 = 4。直接 1 → 2 → 4 要 6，1 → 3 → 4 要 9。
  - input: |
      3 1
      1 2 5
    output: |
      -1
    note: 沒有任何道路通到 3 號。
  - input: |
      2 1
      2 1 3
    output: |
      -1
    note: 道路是單行道，只能從 2 號開到 1 號，不能從 1 號開到 2 號。
hints:
  - 這是單一起點的最短路徑，道路長度都是正的，用 Dijkstra：優先佇列每次取出目前距離最小的點，再用它更新可以直接開到的點。
  - 道路是單行道，只要把 a 到 b 這個方向記進鄰接串列。
  - 距離可能到 2 × 10^14，要用 long long。優先佇列記得加 greater<>，取出時距離比記錄的大就跳過。
lessons: [d/07-graphs]
starter: |
  #include <iostream>
  #include <vector>
  #include <queue>
  using namespace std;

  int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      int n, m;
      cin >> n >> m;
      // 讀入單行道，算出從 1 號到 n 號的最短距離

      return 0;
  }
---

城市裡有 `n` 個路口，編號 1 到 `n`，以及 `m` 條**單行道**。每條單行道從路口 `a` 開到路口 `b`，長度是 `w`。

貨車從 1 號路口出發，要開到 `n` 號路口。請算出最短要開多遠。如果開不到，輸出 −1。

## 輸入

第一行有兩個整數 `n`、`m`。

接下來 `m` 行，每行有三個整數 `a`、`b`、`w`，代表一條從 `a` 開到 `b`、長度為 `w` 的單行道。

- 2 ≤ `n` ≤ 200000，1 ≤ `m` ≤ 200000
- 1 ≤ `a`、`b` ≤ `n`
- 1 ≤ `w` ≤ 10^9

## 輸出

輸出一個整數，是最短的距離；開不到時輸出 −1。
