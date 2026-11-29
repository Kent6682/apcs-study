#include <iostream>
#include <string>
using namespace std;

string s;
int pos = 0;   // 下一個要讀的字元

// 讀出一塊邊長 size 的正方形的編碼，回傳裡面有幾格是 1
int count(int size) {
    char c = s[pos];
    pos++;
    if (c == '0') return 0;
    if (c == '1') return size * size;
    // c 是 '2'：後面接著左上、右上、左下、右下四塊，邊長各是一半
    int total = 0;
    for (int k = 0; k < 4; k++) total += count(size / 2);
    return total;
}

int main() {
    int n;
    cin >> s >> n;
    cout << count(n) << "\n";
    return 0;
}
