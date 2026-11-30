---
title: 逆序數對
kind: exercise
level: D
topics: [分治, 合併排序]
timeLimit: 1
subtasks:
  - points: 30
    desc: n ≤ 5000
  - points: 70
    desc: n ≤ 200000
samples:
  - input: |
      5
      2 4 1 3 5
    output: |
      3
    note: 逆序數對是 (2, 1)、(4, 1)、(4, 3)。
  - input: |
      6
      6 5 4 3 2 1
    output: |
      15
    note: 完全倒過來時，任兩個數都是逆序，共 6 × 5 ÷ 2 = 15 對。
  - input: |
      4
      1 2 2 3
    output: |
      0
    note: 一樣大的兩個數不算逆序。
hints:
  - n ≤ 5000 時，直接檢查每一對 (i, j) 是 O(n²)，可以拿到第一個子題的分數。
  - n 到 20 萬要用合併排序：合併時如果右邊的數比左邊的小，左邊還沒拿的每一個數都和它組成逆序數對，一次加上 mid − i。
  - 兩個數相等時先拿左邊的，才不會把相等的算成逆序。答案可能到 2 × 10^10，要用 long long。
lessons: [d/08-divide-conquer]
starter: |
  #include <iostream>
  #include <vector>
  using namespace std;

  int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      int n;
      cin >> n;
      // 數出逆序數對的個數

      return 0;
  }
---

有一串 `n` 個整數。如果位置在前面的數**比**位置在後面的數**大**，這兩個數就組成一個**逆序數對**。

請算出一共有幾個逆序數對。

## 輸入

第一行有一個整數 `n`。

第二行有 `n` 個整數。

- 1 ≤ `n` ≤ 200000
- 1 ≤ 每個數 ≤ 10^9

## 輸出

輸出一個整數，是逆序數對的個數。
