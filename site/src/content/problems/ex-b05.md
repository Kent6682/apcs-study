---
title: 區段反轉
kind: exercise
level: B
topics: [vector, 陣列]
timeLimit: 1
subtasks:
  - points: 100
    desc: 1 ≤ n、q ≤ 1000
samples:
  - input: |
      5 2
      1 2 3 4 5
      2 4
      1 5
    output: |
      5 2 3 4 1
    note: 第 2 到第 4 個倒過來，變成 1 4 3 2 5。接著整串倒過來，變成 5 2 3 4 1。
  - input: |
      3 1
      7 8 9
      2 2
    output: |
      7 8 9
    note: 只有一個數的區段，倒過來還是一樣。
hints:
  - 題目的位置從 1 開始，第 l 到第 r 個數是 v[l - 1] 到 v[r - 1]。
  - reverse 的範圍包含左端、不包含右端，所以要寫成 reverse(v.begin() + l - 1, v.begin() + r)。
  - 輸出時數字之間以一個空格隔開。
lessons: [b/05-vector]
starter: |
  #include <iostream>
  #include <vector>
  #include <algorithm>
  using namespace std;

  int main() {
      int n, q;
      cin >> n >> q;
      vector<int> v(n);
      // 讀入數列，依序做完 q 次反轉後輸出

      return 0;
  }
---

有一串 `n` 個整數。接著依序進行 `q` 次操作，每次給兩個位置 `l` 和 `r`，要把第 `l` 個到第 `r` 個數（包含兩端）的順序倒過來，其他的數不動。

請輸出全部操作做完之後的數列。

## 輸入

第一行有兩個整數 `n`、`q`。

第二行有 `n` 個整數，是一開始的數列。

接下來 `q` 行，每行有兩個整數 `l`、`r`。

- 1 ≤ `n`、`q` ≤ 1000
- 1 ≤ `l` ≤ `r` ≤ `n`
- 數列裡的數介於 −10^9 和 10^9 之間

## 輸出

輸出一行，是最後的數列，數字之間以一個空格隔開。
