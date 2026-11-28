---
title: 印出兩行字
kind: exercise
level: A
topics: [輸出]
timeLimit: 1
subtasks:
  - points: 100
    desc: 輸出和範例完全相同
samples:
  - input: ""
    output: |
      Hello, APCS!
      2 + 3 = 5
hints:
  - 每一行的最後要換行，可以在 cout 的最後接上 "\n"。
  - 評分時大小寫、空格、標點都要一樣。逗號後面有一個空格，等號兩邊也各有一個空格。
  - 第二行的 5 可以直接寫在字串裡，也可以讓程式算：cout << "2 + 3 = " << 2 + 3 << "\n";
lessons: [a/01-hello]
starter: |
  #include <iostream>
  using namespace std;

  int main() {
      // 在這裡寫你的程式

      return 0;
  }
---

這一題沒有輸入。請讓程式印出下面兩行字，內容要一模一樣：

```
Hello, APCS!
2 + 3 = 5
```

## 輸入

沒有輸入。

## 輸出

輸出兩行，如上所示。
