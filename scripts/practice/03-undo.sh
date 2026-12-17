#!/usr/bin/env bash
# 03-undo 用：02 の2コミットに続けて、名前の表示（正しい）と合計計算（壊れている）を足した状態。
# 最後のコミットは配列の範囲外を読むバグ入り。revert / reset / reflog の練習に使う。
set -euo pipefail
source "$(dirname "$0")/02-first-commit.sh"

cat > hello.c <<'C'
#include <stdio.h>

int main(void) {
    printf("Hello, Kagawa!\n");
    return 0;
}
C
commit_at "2027-04-19T10:30:00+09:00" "第2回: 名前を表示するように変更"

cat > sum.c <<'C'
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
C
commit_at "2027-04-26T10:50:00+09:00" "第3回: 点数の合計を計算"
