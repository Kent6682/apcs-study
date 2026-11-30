---
title: 迷宮最短路徑
kind: exercise
level: C
topics: [BFS, 佇列, 網格]
timeLimit: 1
subtasks:
  - points: 40
    desc: R、C ≤ 50
  - points: 60
    desc: R、C ≤ 1000
samples:
  - input: |
      3 4
      S..#
      .#..
      ...G
    output: |
      5
    note: 例如往下走兩格到最下面一列，再往右走三格到 G，一共 5 步。
  - input: |
      2 3
      S#G
      .#.
    output: |
      -1
    note: 中間一整行都是牆壁，走不到 G。
hints:
  - 用 BFS：dist 陣列一開始全部是 −1，起點設成 0 放進 queue。每次取出一格，把上下左右「在地圖裡、不是牆壁、dist 還是 −1」的格子設成 dist + 1，再放進 queue。
  - 地圖最大是 1000 × 1000，dist 陣列要開在 main 外面。用 string 陣列或 char 陣列讀入地圖。
  - 全部做完以後，G 的 dist 就是答案；如果還是 −1，代表走不到，剛好也是要輸出的值。
lessons: [c/04-queue-bfs]
starter: |
  #include <iostream>
  #include <queue>
  #include <string>
  using namespace std;

  int R, C;
  string g[1000];
  int dist[1000][1000];

  int main() {
      cin >> R >> C;
      for (int r = 0; r < R; r++) cin >> g[r];
      // 用 BFS 算出從 S 到 G 的最少步數

      return 0;
  }
---

迷宮是 `R` 列 `C` 行的格子，`.` 是空地，`#` 是牆壁，`S` 是起點，`G` 是終點。每一步可以往上、下、左、右走一格，不能走到牆壁上，也不能走出迷宮。

請算出從 `S` 走到 `G` 最少要幾步。如果走不到，輸出 −1。

## 輸入

第一行有兩個整數 `R`、`C`。

接下來 `R` 行，每行是一個長度為 `C` 的字串，由 `.`、`#`、`S`、`G` 組成。`S` 和 `G` 各剛好出現一次。

- 1 ≤ `R`、`C` ≤ 1000，而且迷宮至少有 2 格

## 輸出

輸出一個整數，是最少的步數；走不到時輸出 −1。
