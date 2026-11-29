#include <iostream>
#include <algorithm>
using namespace std;

int a[10][10], t[10][10];
int rows, cols;

// 上下翻轉（翻轉的還原還是翻轉）
void flip() {
    for (int i = 0; i < rows / 2; i++)
        for (int j = 0; j < cols; j++) swap(a[i][j], a[rows - 1 - i][j]);
}

// 逆時針轉 90 度（順時針旋轉的還原）
void rotateBack() {
    // 新的矩陣有 cols 列、rows 行；原本第 i 列第 j 行的數字跑到第 cols-1-j 列、第 i 行
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++) t[cols - 1 - j][i] = a[i][j];
    swap(rows, cols);
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++) a[i][j] = t[i][j];
}

int main() {
    int m;
    cin >> rows >> cols >> m;
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++) cin >> a[i][j];
    int op[10];
    for (int k = 0; k < m; k++) cin >> op[k];

    // 從最後一個操作開始，一個一個還原
    for (int k = m - 1; k >= 0; k--) {
        if (op[k] == 1) flip();
        else rotateBack();
    }

    cout << rows << " " << cols << "\n";
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (j > 0) cout << " ";
            cout << a[i][j];
        }
        cout << "\n";
    }
    return 0;
}
