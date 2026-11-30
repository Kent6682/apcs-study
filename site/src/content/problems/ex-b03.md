---
title: 凱薩密碼
kind: exercise
level: B
topics: [字元, 取餘數]
timeLimit: 1
subtasks:
  - points: 100
    desc: -1000 ≤ k ≤ 1000，一行文字最多 1000 個字元
samples:
  - input: |
      3
      Hello, World!
    output: |
      Khoor, Zruog!
    note: 每個字母往後移 3 個，大小寫不變。逗號、空格和驚嘆號不是字母，原樣輸出。
  - input: |
      -1
      Apcs 2026 abc
    output: |
      Zobr 2026 zab
    note: k 是負的，往前移 1 個。A 的前一個繞回 Z，a 的前一個繞回 z。數字不變。
hints:
  - 讀完 k 之後，輸入裡還留著換行，先用 cin.get() 把它讀掉。接著用 while (cin.get(c)) 一個一個讀，空格和標點也會讀到。
  - 小寫字母換成 (c - 'a' + k) % 26 + 'a'，大寫字母把 'a' 換成 'A'，其他字元原樣輸出。
  - k 可能是負的，也可能超過 26。先把 k 換成 0 到 25 之間：k = (k % 26 + 26) % 26。
lessons: [b/03-chars]
starter: |
  #include <iostream>
  using namespace std;

  int main() {
      int k;
      cin >> k;
      // 讀入下一行的文字，把每個字母移 k 個位置後輸出

      return 0;
  }
---

凱薩密碼是一種很古老的加密方法：把每個字母都換成字母表裡往後數第 `k` 個字母。超過 z 就從 a 繼續數，例如 `k` 是 3 時，x、y、z 分別變成 a、b、c。

`k` 是負數時往前數，例如 `k` 是 −1 時，b 變成 a，a 變成 z。

大寫字母一樣處理，而且仍然是大寫。字母以外的字元（數字、空格、標點）都不變。

輸入 `k` 和一行文字，請輸出加密之後的文字。

## 輸入

第一行有一個整數 `k`。

第二行是要加密的文字，由英文字母、數字、空格和標點符號組成，長度在 1 到 1000 之間。

- −1000 ≤ `k` ≤ 1000

## 輸出

輸出一行，是加密之後的文字。
