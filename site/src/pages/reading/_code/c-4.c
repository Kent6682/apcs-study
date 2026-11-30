#include <stdio.h>

void addOne(int *p) {          // p 存的是一個 int 的位址
    *p = *p + 1;               // *p 就是那個 int 本人
}

void fill(int a[], int n) {    // 陣列傳進函式，傳的是位址
    for (int i = 0; i < n; i++) a[i] = i * i;
}

int main(void) {
    int x = 5;
    addOne(&x);                // 把 x 的位址交出去
    printf("%d\n", x);

    int a[4];
    fill(a, 4);                // 函式裡改的就是這個陣列
    for (int i = 0; i < 4; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
