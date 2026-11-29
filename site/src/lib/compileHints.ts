// Plain-language explanations for the g++ errors beginners meet most often.
const RULES: [RegExp, string][] = [
  [/expected ';' before|expected ',' or ';' before/, '少了分號。到錯誤訊息指的那一行，或它的上一行，看看行尾有沒有 ;'],
  [/expected initializer before/, '上一行的結尾很可能少了分號。'],
  [/was not declared in this scope/, '用了沒有宣告的名字。檢查有沒有拼錯、變數是不是忘了宣告，或是忘了寫 #include 和 using namespace std;'],
  [/expected '\}' at end of input|expected declaration before '\}'/, '大括號沒有成對。數一數 { 和 } 的數量是否一樣。'],
  [/no match for 'operator>>' \(operand types are 'std::ostream'/, 'cout 後面要用 <<，不是 >>。'],
  [/no match for 'operator<<' \(operand types are 'std::istream'/, 'cin 後面要用 >>，不是 <<。'],
  [/no match for 'operator>>' \(operand types are '(?!std::ostream)/, '>> 用錯地方了。cin 要配 >>，而且右邊必須是變數。'],
  [/no match for 'operator<<' \(operand types are '(?!std::istream)/, '<< 用錯地方了。檢查 << 兩邊的東西是不是都能印出來。'],
  [/missing terminating " character/, '字串少了右邊的雙引號 "。'],
  [/missing terminating ' character/, '字元少了右邊的單引號 \'。單引號裡只能放一個字元，文字要用雙引號。'],
  [/stray '\\\d+' in program/, '程式裡混進了全形符號（例如全形的分號、括號、引號）。切回英文輸入法重新打那個符號。'],
  [/invalid conversion from|cannot convert/, '型別對不上。例如把字串放進 int 變數，或把數字當成字串用。'],
  [/redeclaration of|conflicting declaration/, '同一個名字宣告了兩次。'],
  [/'main' must return 'int'/, 'main 的開頭要寫成 int main()。'],
  [/undefined reference to .main|'::main' has not been declared/, '找不到 main 函式。每支程式都需要一個 int main() { ... }'],
  [/expected '\)' before/, '小括號沒有成對，少了右括號 )。'],
  [/lvalue required as left operand of assignment/, '等號左邊必須是變數。如果是想比較兩個值是否相等，要用 ==。'],
  [/No such file or directory/, '#include 的檔名打錯了。'],
];

/**
 * g++ follows one mistake with pages of template candidates. Keep only the
 * lines that name an error in the learner's own file.
 */
export function mainErrors(output: string): string {
  const lines = output.split('\n').filter((l) => /^main\.cpp:\d+:\d+: (fatal error|error):/.test(l));
  return lines.slice(0, 8).join('\n');
}

export function explainCompileError(output: string): string[] {
  const tips: string[] = [];
  for (const [re, tip] of RULES) {
    if (re.test(output) && !tips.includes(tip)) tips.push(tip);
  }
  return tips.slice(0, 3);
}
