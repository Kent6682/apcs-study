#include <stdio.h>

int stack[100], top = 0;       // 堆疊：top 是目前有幾個
int queue[100], head = 0, tail = 0;   // 佇列：從 head 拿，從 tail 放

int main(void) {
    for (int i = 1; i <= 4; i++) {
        stack[top++] = i;      // push
        queue[tail++] = i;
    }
    printf("stack:");
    while (top > 0) printf(" %d", stack[--top]);    // pop：後進先出
    printf("\nqueue:");
    while (head < tail) printf(" %d", queue[head++]);   // 先進先出
    printf("\n");
    return 0;
}
