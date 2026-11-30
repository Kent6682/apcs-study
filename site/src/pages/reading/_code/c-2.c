#include <stdio.h>

int main(void) {
    int a, b;
    char word[20];
    scanf("%d %d", &a, &b);     // 變數前面要加 &，把位址交給 scanf
    scanf("%s", word);          // 陣列的名字本身就是位址，不用 &
    printf("%d %s\n", a + b, word);
    return 0;
}
