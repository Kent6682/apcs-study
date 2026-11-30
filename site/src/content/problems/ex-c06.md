---
title: 島嶼
kind: exercise
level: C
topics: [DFS, 網格, 連通區塊]
timeLimit: 1
subtasks:
  - points: 40
    desc: R、C ≤ 20
  - points: 60
    desc: R、C ≤ 200
samples:
  - input: |
      4 6
      ##..#.
      #..##.
      ...#..
      ##...#
    output: |
      4 4
    note: 四座島的面積分別是 3、4、2、1。斜對角不算相連，所以右上那座島和右下角的那一格是兩座不同的島。
  - input: |
      2 3
      ...
      ...
    output: |
      0 0
    note: 沒有陸地。
hints:
  - 掃過每一格，遇到還沒走過的陸地，島的數量加 1，再從這一格做 DFS，把整座島標記起來並算出面積。
  - dfs(r, c) 回傳面積：先把自己標記成走過，面積從 1 開始，再加上每個「在地圖裡、是陸地、還沒走過」的鄰居 dfs 的結果。
  - 只有上下左右算相連，斜對角不算。
lessons: [c/06-dfs]
starter: |
  #include <iostream>
  #include <string>
  using namespace std;

  int R, C;
  string g[200];
  bool seen[200][200];

  int main() {
      cin >> R >> C;
      for (int r = 0; r < R; r++) cin >> g[r];
      // 數出島的數量，以及最大的島的面積

      return 0;
  }
---

地圖是 `R` 列 `C` 行的格子，`#` 是陸地，`.` 是水。上、下、左、右相鄰的陸地屬於同一座島，斜對角不算相鄰。一座島的面積是它包含的陸地格數。

請算出地圖上有幾座島，以及最大的那座島的面積。

## 輸入

第一行有兩個整數 `R`、`C`。

接下來 `R` 行，每行是一個長度為 `C`、由 `#` 和 `.` 組成的字串。

- 1 ≤ `R`、`C` ≤ 200

## 輸出

一行，有兩個整數：島的數量，以及最大的島的面積。沒有陸地時輸出 `0 0`。
