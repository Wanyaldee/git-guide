#include <stdio.h>

int main(void) {
    int scores[5] = {70, 85, 90, 60, 75};
    int total = 0;
    for (int i = 0; i <= 5; i++) {  /* <= のせいで6個目（存在しない）まで読んでしまう */
        total += scores[i];
    }
    printf("合計: %d\n", total);
    return 0;
}
