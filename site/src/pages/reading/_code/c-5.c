#include <stdio.h>

struct Point {
    int x, y;
};

typedef struct {               // typedef 之後，宣告時可以省略 struct
    char name[10];
    int score;
} Student;

int main(void) {
    struct Point p = {3, 4};   // C 要寫 struct Point，不能只寫 Point
    Student s = {"Mei", 92};
    Student t = s;             // 整份複製，t 和 s 是兩個獨立的變數
    t.score = 60;
    printf("%d %d\n", p.x, p.y);
    printf("%s %d %d\n", s.name, s.score, t.score);
    return 0;
}
