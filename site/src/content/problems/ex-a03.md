---
title: 分數換級分
kind: exercise
level: A
topics: [條件判斷]
timeLimit: 1
subtasks:
  - points: 100
    desc: 0 ≤ s ≤ 100
samples:
  - input: |
      95
    output: |
      5
  - input: |
      69
    output: |
      3
    note: 69 分落在 50 到 69 這一段，是 3 級分。只差 1 分就是 4 級分。
  - input: |
      0
    output: |
      1
hints:
  - 從最高的級分開始判斷：先問「是不是 90 以上」，不是的話再問「是不是 70 以上」，依此類推。
  - 用 if / else if / else 串起來。前面的條件不成立才會走到後面，所以後面的條件不用再寫上限。
  - 邊界要用 >=，不是 >。90 分是 5 級分，不是 4 級分。
lessons: [a/03-if]
starter: |
  #include <iostream>
  using namespace std;

  int main() {
      int s;
      cin >> s;
      // 依照 s 輸出級分

      return 0;
  }
---

APCS「程式識讀」的滿分是 100 分，成績會換算成 1 到 5 級分：

| 原始分數 | 級分 |
| --- | --- |
| 90 到 100 | 5 |
| 70 到 89 | 4 |
| 50 到 69 | 3 |
| 30 到 49 | 2 |
| 0 到 29 | 1 |

輸入一個原始分數 `s`，請輸出對應的級分。

## 輸入

一行，有一個整數 `s`。

- 0 ≤ `s` ≤ 100

## 輸出

輸出一個整數，是對應的級分。
