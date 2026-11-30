---
title: 最大連續和
kind: exercise
level: D
topics: [複雜度, 最大連續和, 動態規劃]
timeLimit: 1
subtasks:
  - points: 20
    desc: n ≤ 300
  - points: 30
    desc: n ≤ 5000
  - points: 50
    desc: n ≤ 200000
samples:
  - input: |
      8
      -2 1 -3 4 -1 2 1 -5
    output: |
      6
    note: 4 −1 2 1 這一段的總和是 6，是最大的。
  - input: |
      3
      -5 -2 -9
    output: |
      -2
    note: 至少要選一個數。全部都是負數時，只選最大的那一個 −2。
hints:
  - 子題的範圍就是提示：n ≤ 300 可以枚舉每一段再加總（O(n³)），n ≤ 5000 要在枚舉時接著加（O(n²)），n 到 20 萬就需要 O(n)。
  - O(n) 的方法：從左往右，cur 是「以目前這個數結尾的最大和」，cur = max(a[i], cur + a[i])，答案是所有 cur 裡最大的。
  - 總和可能超過 21 億，要用 long long。答案的初始值不能設成 0，因為全部是負數時答案是負的。
lessons: [d/01-complexity]
starter: |
  #include <iostream>
  #include <vector>
  using namespace std;

  int main() {
      int n;
      cin >> n;
      vector<long long> a(n);
      for (auto& x : a) cin >> x;
      // 找出總和最大的一段連續的數

      return 0;
  }
---

有一串 `n` 個整數，有正也有負。請從中選出**連續的一段**（至少一個數），讓這一段的總和最大，輸出這個最大的總和。

## 輸入

第一行有一個整數 `n`。

第二行有 `n` 個整數。

- 1 ≤ `n` ≤ 200000
- 每個數介於 −10^9 和 10^9 之間

## 輸出

輸出一個整數，是最大的總和。
