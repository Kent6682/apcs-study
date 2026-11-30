---
title: 最遠的兩個村莊
kind: exercise
level: D
topics: [樹, 樹的直徑, BFS]
timeLimit: 1
subtasks:
  - points: 30
    desc: n ≤ 1000
  - points: 70
    desc: n ≤ 200000
samples:
  - input: |
      5
      1 2 3
      1 3 4
      3 4 5
      3 5 1
    output: |
      12
    note: 最遠的是村莊 2 和村莊 4，路線 2 → 1 → 3 → 4，長度 3 + 4 + 5 = 12。
  - input: |
      2
      1 2 1000000000
    output: |
      1000000000
  - input: |
      1
    output: |
      0
    note: 只有一個村莊，距離是 0。
hints:
  - 這是樹的直徑：從任意一個村莊出發，找到離它最遠的村莊 a；再從 a 出發找最遠的村莊，那個距離就是答案。
  - 求距離時，因為樹上兩點之間只有一條路，從起點用 BFS（或 DFS）往外走，每走一條路就加上它的長度即可。
  - n 可以到 20 萬，用遞迴的 DFS 可能太深，用 BFS 比較保險。距離要用 long long。
lessons: [d/06-trees]
starter: |
  #include <iostream>
  #include <vector>
  #include <queue>
  using namespace std;

  int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      int n;
      cin >> n;
      // 讀入 n - 1 條道路，找出距離最遠的兩個村莊

      return 0;
  }
---

有 `n` 個村莊，用 `n − 1` 條雙向道路連起來，任兩個村莊之間都剛好只有一條路線（不重複經過同一個村莊）。每條道路都有長度。

兩個村莊之間的距離，是它們之間那條路線上的道路長度總和。請算出距離最遠的兩個村莊之間的距離。

## 輸入

第一行有一個整數 `n`。

接下來 `n − 1` 行，每行有三個整數 `a`、`b`、`w`，代表村莊 `a` 和村莊 `b` 之間有一條長度為 `w` 的道路。

- 1 ≤ `n` ≤ 200000
- 1 ≤ `a`、`b` ≤ `n`
- 1 ≤ `w` ≤ 10^9

## 輸出

輸出一個整數，是最遠的距離。
