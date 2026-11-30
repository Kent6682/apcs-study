---
title: 湊出總和
kind: exercise
level: C
topics: [枚舉, 位元運算]
timeLimit: 1
subtasks:
  - points: 30
    desc: n ≤ 10
  - points: 70
    desc: n ≤ 20
samples:
  - input: |
      4 6
      1 2 3 4
    output: |
      2
    note: 2 + 4 和 1 + 2 + 3 都是 6。
  - input: |
      3 5
      5 5 5
    output: |
      3
    note: 三個 5 是不同位置的數，選第 1 個、第 2 個、第 3 個是三種不同的選法。
  - input: |
      2 2000000000
      1000000000 1000000000
    output: |
      1
    note: 兩個都選，總和是 20 億，超過 int 的範圍。
hints:
  - n 最多 20，選法最多 2^20，大約一百萬種，可以全部試一次。用 mask 從 1 跑到 (1 << n) - 1，第 i 位是 1 就代表選了第 i 個數。
  - 總和可能超過 21 億，要用 long long。
  - 至少要選一個數，所以 mask 從 1 開始。也可以用遞迴，對每個數決定選或不選。
lessons: [c/07-enumeration]
starter: |
  #include <iostream>
  using namespace std;

  int main() {
      int n;
      long long S;
      cin >> n >> S;
      long long a[20];
      for (int i = 0; i < n; i++) cin >> a[i];
      // 數一數有幾種選法的總和剛好是 S

      return 0;
  }
---

有 `n` 個正整數。從中選出**至少一個**數，讓它們的總和剛好等於 `S`，一共有幾種選法？

選的位置不同就算不同的選法。即使兩個位置上的數一樣，選第 1 個和選第 2 個也是兩種選法。

## 輸入

第一行有兩個整數 `n`、`S`。

第二行有 `n` 個正整數。

- 1 ≤ `n` ≤ 20
- 1 ≤ 每個數 ≤ 10^9
- 1 ≤ `S` ≤ 2 × 10^10

## 輸出

輸出一個整數，是選法的數量。
