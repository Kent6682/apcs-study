---
title: 修路
kind: exercise
level: D
topics: [並查集, 最小生成樹, 貪心]
timeLimit: 1
subtasks:
  - points: 30
    desc: n、m ≤ 1000
  - points: 70
    desc: n、m ≤ 200000
samples:
  - input: |
      4 5
      1 2 1
      2 3 4
      1 3 3
      3 4 2
      2 4 5
    output: |
      6
    note: 修 1-2（1）、3-4（2）、1-3（3）三條路，四個城市就連通了，總造價 6。
  - input: |
      3 1
      1 2 5
    output: |
      -1
    note: 只有一條路可以修，城市 3 怎樣都連不上。
  - input: |
      1 0
    output: |
      0
    note: 只有一個城市，不用修路。
hints:
  - Kruskal：把道路照造價由小到大排序，依序檢查。兩端的城市還不在同一組，就修這條路並把兩組合併；已經同組就跳過。
  - 用並查集判斷「是不是同一組」，find 要加上路徑壓縮，否則可能太慢。
  - 最後修了 n − 1 條路才算全部連通，否則輸出 −1。總造價可能超過 21 億，要用 long long。
lessons: [d/09-dsu-heap]
starter: |
  #include <iostream>
  #include <vector>
  #include <tuple>
  #include <algorithm>
  using namespace std;

  int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);
      int n, m;
      cin >> n >> m;
      // 讀入可以修的道路，算出讓所有城市連通的最少造價

      return 0;
  }
---

有 `n` 個城市，編號 1 到 `n`，目前沒有任何道路。有 `m` 條道路可以修，每條連接兩個城市，有各自的造價，修好之後雙向都能通行。

請選出一些道路來修，讓**任兩個城市之間都能互相到達**（可以經過別的城市），而且總造價最少。輸出最少的總造價；如果把全部的道路都修好也做不到，輸出 −1。

## 輸入

第一行有兩個整數 `n`、`m`。

接下來 `m` 行，每行有三個整數 `a`、`b`、`w`，代表城市 `a` 和城市 `b` 之間可以修一條造價為 `w` 的道路。

- 1 ≤ `n` ≤ 200000，0 ≤ `m` ≤ 200000
- 1 ≤ `a`、`b` ≤ `n`，`a` ≠ `b`
- 1 ≤ `w` ≤ 10^9

## 輸出

輸出一個整數，是最少的總造價；無法讓全部城市連通時輸出 −1。
