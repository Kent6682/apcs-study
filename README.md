# APCS C++ 練習本

準備 APCS（大學程式設計先修檢測）C++ 的學習網站，加上個人的筆記與解題紀錄。

網站網址（repo 公開並啟用 GitHub Pages 之後）：<https://kent6682.github.io/apcs-study/>

## 網站：[site/](site/)

- **教學**：照 APCS 官方的四個題本（初級、中級、中高級、高級）分級，每課有可直接執行的範例和自動評分的課後練習。
- **題庫**：歷屆試題用自己的話改寫，可以在網頁上寫 C++、送出評分。另有一份歷屆試題總表，每題附原出處（ZeroJudge 或 AA 競程）的連結。
- **學習路線**：選起點和目標級分，排出該讀的課和該練的題。

在本機開啟：

```powershell
cd site
npm install
npm run dev
```

### 新增一題

1. `site/src/content/problems/<id>.md`：題目敘述、範例、子題配分、提示。
2. `site/judge-data/<id>/solution.cpp`：參考解。
3. `site/judge-data/<id>/gen.mjs`：測資。大型測資另外寫 `gen.h`，在線上編譯服務那一端產生。
4. `site/src/content/editorials/<id>.md`：題解（可省略）。
5. 執行 `npm run gen-tests <id>`。它會先確認參考解和題目上的範例一致，再產生 `site/public/tests/<id>.json`。

程式的執行和評分是把程式碼從瀏覽器送到公開的線上編譯服務（Compiler Explorer，備援是 Wandbox），編譯器和考場相同：g++ 11.4、C++17。

### 內容來源

APCS 官方不公布歷屆試題。題庫裡的歷屆題是依考生回憶的版本改寫題意，測資自行製作，和實際考試不完全相同。這不是官方網站，考試資訊以 [APCS 官方網站](https://apcs.csie.ntnu.edu.tw/) 為準。

## 個人紀錄

| 資料夾 | 放什麼 |
| --- | --- |
| [notes/](notes/) | 觀念筆記，一個主題一個檔案 |
| [problems/](problems/) | 題目紀錄：題意、想法、卡住的地方 |
| [solutions/](solutions/) | 解答程式碼，檔名對應題目編號 |

## 資源

- [APCS 官方網站](https://apcs.csie.ntnu.edu.tw/)：考試資訊、題目範例
- [ZeroJudge](https://zerojudge.tw/)：線上解題系統，可以練習考生整理的 APCS 歷屆實作題
