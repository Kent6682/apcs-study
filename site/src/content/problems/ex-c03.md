---
title: 等待更熱的一天
kind: exercise
level: C
topics: [堆疊, 單調堆疊]
timeLimit: 1
subtasks:
  - points: 40
    desc: n ≤ 1000
  - points: 60
    desc: n ≤ 200000
samples:
  - input: |
      6
      2 7 3 5 4 6
    output: |
      5
    note: 第 1 天等 1 天就到第 2 天；第 2 天之後沒有更熱的，算 0；第 3 天等 1 天；第 4 天要等到第 6 天，是 2 天；第 5 天等 1 天；第 6 天算 0。總和是 5。
  - input: |
      4
      5 5 5 5
    output: |
      0
    note: 一樣熱不算更熱，每一天都是 0。
  - input: |
      5
      9 1 1 1 10
    output: |
      10
    note: 四天要等的天數依序是 4、3、2、1，最後一天是 0。
hints:
  - 從最後一天往前處理，用 stack 存「之後的日子裡，還可能是答案的那些天」。
  - 處理第 i 天時，先把 stack 上面不比第 i 天熱的日子全部拿掉，它們以後再也不會是答案。剩下最上面的那一天，就是第 i 天要等到的日子。
  - n 可以到 20 萬，天數的總和可能超過 21 億，要用 long long。
lessons: [c/03-stack]
starter: |
  #include <iostream>
  #include <vector>
  #include <stack>
  using namespace std;

  int main() {
      int n;
      cin >> n;
      vector<int> t(n);
      for (int& x : t) cin >> x;
      // 算出每一天要等幾天，輸出總和

      return 0;
  }
---

氣象站記錄了連續 `n` 天的氣溫。對每一天，想知道往後要等幾天，才會遇到**比這一天更熱**的日子。如果之後再也沒有更熱的日子，這一天就算 0。

例如第 4 天之後第一個更熱的日子是第 6 天，就要等 2 天。

請輸出每一天要等的天數的總和。

## 輸入

第一行有一個整數 `n`。

第二行有 `n` 個整數，依序是第 1 天到第 `n` 天的氣溫。

- 1 ≤ `n` ≤ 200000
- 1 ≤ 氣溫 ≤ 10^9

## 輸出

輸出一個整數，是所有天數的總和。
