---
title: 質數還是平方數
kind: exercise
level: C
topics: [函式, 質數]
timeLimit: 1
subtasks:
  - points: 100
    desc: 1 ≤ q ≤ 20，1 ≤ n ≤ 10^12
samples:
  - input: |
      5
      2
      1
      49
      1000000007
      91
    output: |
      prime
      square
      square
      prime
      other
    note: 1 不是質數，但 1 = 1 × 1，是平方數。49 = 7 × 7。91 = 7 × 13，兩者都不是。
  - input: |
      2
      999999999999
      1000000000000
    output: |
      other
      square
    note: 999999999999 是 3 的倍數。1000000000000 是 1000000 的平方。
hints:
  - 寫兩個函式：bool isPrime(long long n) 和 bool isSquare(long long n)，主程式只負責讀入和輸出。
  - n 可以到 10^12，要用 long long。判斷質數時 i 也要是 long long，試到 i * i <= n 為止，最多試一百萬次。
  - 判斷平方數可以先用 sqrt 算出 r，再檢查 r * r == n。sqrt 算的是小數，保險起見把 r − 1 和 r + 1 也檢查一下。
lessons: [c/01-functions]
starter: |
  #include <iostream>
  #include <cmath>
  using namespace std;

  bool isPrime(long long n) {
      // 判斷 n 是不是質數

      return true;
  }

  bool isSquare(long long n) {
      // 判斷 n 是不是平方數

      return false;
  }

  int main() {
      int q;
      cin >> q;
      // 讀入 q 個數，依序輸出 prime、square 或 other

      return 0;
  }
---

輸入 `q` 個正整數。請判斷每一個數是哪一種：

- 是**質數**（大於 1，而且只有 1 和自己兩個因數）：輸出 `prime`。
- 是**平方數**（某個正整數乘以自己）：輸出 `square`。
- 都不是：輸出 `other`。

質數一定不是平方數，所以每個數只會屬於其中一種。

## 輸入

第一行有一個整數 `q`。

接下來 `q` 行，每行有一個整數 `n`。

- 1 ≤ `q` ≤ 20
- 1 ≤ `n` ≤ 10^12

## 輸出

輸出 `q` 行，依序是每個數的判斷結果。
