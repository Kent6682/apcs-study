---
title: 字串壓縮
kind: exercise
level: B
topics: [字串, 連續區段]
timeLimit: 1
subtasks:
  - points: 100
    desc: 字串長度在 1 到 1000 之間
samples:
  - input: |
      aaabccddddd
    output: |
      a3bc2d5
    note: 三個 a 寫成 a3，一個 b 只寫 b，兩個 c 寫成 c2，五個 d 寫成 d5。
  - input: |
      abc
    output: |
      abc
    note: 沒有連續重複的字母，壓縮後和原本一樣。
  - input: |
      zzzzzzzzzzzz
    output: |
      z12
    note: 連續 12 個 z，次數有兩位數。
hints:
  - 用兩個索引找出每一段：i 是這一段的開頭，j 從 i 往後走，直到字母不一樣或走到字串結尾。這一段的長度是 j − i，下一段從 j 開始。
  - 長度大於 1 才寫數字。數字可能有好幾位，可以用 to_string(長度) 接進答案，也可以直接用 cout 印出。
  - 最後一段也要輸出。如果你的寫法是「遇到不一樣的字母，才輸出前一段」，迴圈結束後別忘了補上最後一段。
lessons: [b/04-strings]
starter: |
  #include <iostream>
  #include <string>
  using namespace std;

  int main() {
      string s;
      cin >> s;
      // 把每一段連續相同的字母寫成「字母 + 次數」

      return 0;
  }
---

有一種簡單的壓縮方法：把字串裡每一段**連續相同的字母**，寫成「那個字母，後面接著它連續出現的次數」。次數是 1 的時候，只寫字母，不寫 1。

例如 `aaabccddddd` 可以分成 `aaa`、`b`、`cc`、`ddddd` 四段，壓縮之後是 `a3bc2d5`。

輸入一個字串，請輸出壓縮之後的結果。

## 輸入

一行，有一個只由小寫英文字母組成的字串，長度在 1 到 1000 之間。

## 輸出

輸出一行，是壓縮之後的字串。
