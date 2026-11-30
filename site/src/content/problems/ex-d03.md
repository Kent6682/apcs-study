---
title: 藏寶圖
kind: exercise
level: D
topics: [前綴和, 二維前綴和]
timeLimit: 1
subtasks:
  - points: 30
    desc: R、C ≤ 50，q ≤ 50
  - points: 70
    desc: R、C ≤ 1000，q ≤ 100000
samples:
  - input: |
      3 4 2
      1 2 3 4
      5 6 7 8
      9 10 11 12
      1 1 2 2
      2 2 3 4
    output: |
      14
      54
    note: 第一個範圍是左上角的 1、2、5、6。第二個範圍是第 2、3 列的第 2 到第 4 行：6 + 7 + 8 + 10 + 11 + 12 = 54。
  - input: |
      1 1 1
      1000000000
      1 1 1 1
    output: |
      1000000000
hints:
  - 先算二維前綴和 S[r][c]（左上角到第 r 列第 c 行的總和），每次詢問就只要 O(1)。
  - S[r][c] = 這一格 + S[r − 1][c] + S[r][c − 1] − S[r − 1][c − 1]；詢問的答案是 S[r2][c2] − S[r1 − 1][c2] − S[r2][c1 − 1] + S[r1 − 1][c1 − 1]。
  - 總和可能到 10^15，要用 long long。資料很多，main 的開頭加上 ios::sync_with_stdio(false); cin.tie(nullptr);，輸出用 "\n"。
lessons: [d/03-prefix-sum]
starter: |
  #include <iostream>
  #include <vector>
  using namespace std;

  int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      int R, C, q;
      cin >> R >> C >> q;
      // 讀入地圖，算好二維前綴和，再回答每一次詢問

      return 0;
  }
---

藏寶圖是 `R` 列 `C` 行的格子，每一格寫著那裡埋了多少金幣。探險隊會詢問 `q` 次，每次給一個長方形的範圍，想知道範圍裡一共有多少金幣。

## 輸入

第一行有三個整數 `R`、`C`、`q`。

接下來 `R` 行，每行有 `C` 個整數，是每一格的金幣數。

再接下來 `q` 行，每行有四個整數 `r1`、`c1`、`r2`、`c2`，代表第 `r1` 到第 `r2` 列、第 `c1` 到第 `c2` 行的長方形（包含邊界，列和行都從 1 開始數）。

- 1 ≤ `R`、`C` ≤ 1000，1 ≤ `q` ≤ 100000
- 0 ≤ 每一格的金幣數 ≤ 10^9
- 1 ≤ `r1` ≤ `r2` ≤ `R`，1 ≤ `c1` ≤ `c2` ≤ `C`

## 輸出

輸出 `q` 行，依序是每一次詢問的答案。
