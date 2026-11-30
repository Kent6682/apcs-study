#include <stdio.h>
#include <string.h>

int main(void) {
    char s[20] = "apple";
    char t[20];
    printf("%d\n", (int)strlen(s));          // 長度：數到 '\0' 為止
    strcpy(t, s);                            // 複製：不能寫 t = s
    t[0] = 'A';
    printf("%s %s\n", s, t);
    printf("%d\n", strcmp(s, "apple") == 0); // 比較內容：不能寫 s == "apple"
    s[3] = '\0';                             // 在第 3 格放結束符號，字串就變短了
    printf("%s\n", s);
    return 0;
}
