---
title: 分餅乾
kind: exercise
level: D
topics: [貪心, 排序, 雙指標]
timeLimit: 1
subtasks:
  - points: 30
    desc: n、m ≤ 8
  - points: 70
    desc: n、m ≤ 200000
samples:
  - input: |
      3 2
      1 2 3
      1 1
    output: |
      1
    note: 兩塊餅乾都只有 1，只能讓食量 1 的小朋友滿意。每個小朋友最多拿一塊，所以答案是 1。
  - input: |
      4 4
      5 10 2 8
      9 1 3 4
    output: |
      2
    note: 例如大小 3 的給食量 2 的小朋友，大小 9 的給食量 5 的小朋友。
hints:
  - 小朋友的食量和餅乾的大小都由小到大排序。
  - 從食量最小的小朋友開始，給他「夠大的餅乾裡最小的那一塊」。太小的餅乾以後也沒有人吃得飽，可以直接跳過。
  - 用兩個索引分別指著目前的小朋友和目前的餅乾，一起往右移動，總共是 O(n + m)，加上排序 O(n log n)。
lessons: [d/02-greedy]
starter: |
  #include <iostream>
  #include <vector>
  #include <algorithm>
  using namespace std;

  int main() {
      int n, m;
      cin >> n >> m;
      vector<int> a(n), b(m);
      for (int& x : a) cin >> x;
      for (int& x : b) cin >> x;
      // 最多能讓幾個小朋友滿意

      return 0;
  }
---

有 `n` 個小朋友和 `m` 塊餅乾，每個小朋友有一個食量，每塊餅乾有一個大小。每個小朋友最多拿一塊餅乾，每塊餅乾也只能給一個小朋友。小朋友拿到的餅乾大小**大於等於**他的食量，他就會滿意。

最多能讓幾個小朋友滿意？

## 輸入

第一行有兩個整數 `n`、`m`。

第二行有 `n` 個整數，是每個小朋友的食量。

第三行有 `m` 個整數，是每塊餅乾的大小。

- 1 ≤ `n`、`m` ≤ 200000
- 1 ≤ 食量、餅乾的大小 ≤ 10^9

## 輸出

輸出一個整數，是最多能讓幾個小朋友滿意。
