#include <stdio.h>

int main(void) {
    int n = 42;
    long long big = 10000000000LL;
    double pi = 3.14159;
    char ch = 'A';
    char name[] = "APCS";
    printf("%d|%5d|%-5d|\n", n, n, n);     // 整數、靠右佔 5 格、靠左佔 5 格
    printf("%lld\n", big);                  // long long 用 %lld
    printf("%f %.2f\n", pi, pi);            // 小數，.2 是小數點後 2 位
    printf("%c %d\n", ch, ch);              // 同一個字元，當字元印和當整數印
    printf("%s 100%%\n", name);             // 字串用 %s，%% 印出一個 %
    return 0;
}
