---
title: 最省力的路線
kind: exercise
level: D
topics: [動態規劃, 網格]
timeLimit: 1
subtasks:
  - points: 30
    desc: R、C ≤ 10
  - points: 70
    desc: R、C ≤ 1000
samples:
  - input: |
      3 3
      1 3 1
      1 5 1
      4 2 1
    output: |
      7
    note: 走 1 → 3 → 1 → 1 → 1，也就是先往右兩格，再往下兩格，總和是 7。
  - input: |
      1 4
      5 1 2 3
    output: |
      11
    note: 只有一列，只能一路往右，每一格都要經過。
hints:
  - 狀態：dp[r][c] 是從左上角走到第 r 列第 c 行，最少要花多少力氣（包含起點和這一格）。
  - 最後一步不是從上面來，就是從左邊來：dp[r][c] = 這一格 + min(dp[r − 1][c], dp[r][c − 1])。第一列只能從左邊來，第一行只能從上面來。
  - 總和可能超過 21 億，要用 long long。地圖最大一百萬格，讀入很多數字時記得加速 cin。
lessons: [d/04-dp-intro]
starter: |
  #include <iostream>
  #include <vector>
  using namespace std;

  int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      int R, C;
      cin >> R >> C;
      // 讀入地圖，算出從左上角走到右下角最少要花多少力氣

      return 0;
  }
---

登山地圖是 `R` 列 `C` 行的格子，每一格寫著走過那裡要花的力氣。從左上角出發，每一步只能**往右**或**往下**走一格，最後要走到右下角。

經過的每一格（包含起點和終點）的力氣都要算進去。最少要花多少力氣？

## 輸入

第一行有兩個整數 `R`、`C`。

接下來 `R` 行，每行有 `C` 個整數，是每一格要花的力氣。

- 1 ≤ `R`、`C` ≤ 1000
- 1 ≤ 每一格的力氣 ≤ 10^9

## 輸出

輸出一個整數，是最少要花的力氣。
