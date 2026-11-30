---
title: 剪緞帶
kind: exercise
level: C
topics: [二分搜, 二分搜答案]
timeLimit: 1
subtasks:
  - points: 30
    desc: n ≤ 100，每條緞帶的長度 ≤ 1000
  - points: 70
    desc: n ≤ 200000，每條緞帶的長度 ≤ 10^9
samples:
  - input: |
      4 11
      802 743 457 539
    output: |
      200
    note: 每段剪 200，四條分別剪出 4、3、2、2 段，共 11 段。每段剪 201 的話，802 只能剪出 3 段，一共只有 10 段，不夠。
  - input: |
      3 10
      1 2 3
    output: |
      0
    note: 總長度只有 6，每段長 1 也剪不出 10 段。
hints:
  - 給一個長度 len，每條緞帶可以剪出「長度 ÷ len」段（取整數），加起來就知道夠不夠 k 段。len 越長，剪出的段數越少。
  - 要找的是「最後一個夠用的長度」，範圍從 0 到最長的那條緞帶。mid 要往上取：mid = (lo + hi + 1) / 2，夠用就 lo = mid，不夠就 hi = mid − 1。
  - 段數的總和可能超過 21 億，要用 long long。
lessons: [c/08-binary-search]
starter: |
  #include <iostream>
  #include <vector>
  using namespace std;

  int main() {
      int n;
      long long k;
      cin >> n >> k;
      vector<long long> L(n);
      for (auto& x : L) cin >> x;
      // 找出每段最長可以是多少

      return 0;
  }
---

有 `n` 條緞帶，長度都是正整數。要從這些緞帶剪出**至少 `k` 段**長度相同的緞帶，每段的長度也要是正整數。剪剩的部分丟掉，不能把兩條緞帶接起來。

每一段最長可以是多少？如果每段長度 1 也剪不出 `k` 段，輸出 0。

## 輸入

第一行有兩個整數 `n`、`k`。

第二行有 `n` 個正整數，是每條緞帶的長度。

- 1 ≤ `n` ≤ 200000
- 1 ≤ `k` ≤ 10^9
- 1 ≤ 每條緞帶的長度 ≤ 10^9

## 輸出

輸出一個整數，是每段最長的長度。
