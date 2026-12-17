#!/usr/bin/env bash
# 02-basic 用：架空の演習課題リポジトリ。コミットが2つある状態から始める。
set -euo pipefail
source "$(dirname "$0")/lib.sh"

cat > README.md <<'MD'
# プログラミング演習 課題リポジトリ（練習用）

このリポジトリは Git の練習用です。中身は架空の課題です。
MD
commit_at "2027-04-12T10:00:00+09:00" "第1回: 課題リポジトリを作成"

cat > hello.c <<'C'
#include <stdio.h>

int main(void) {
    printf("Hello, World!\n");
    return 0;
}
C
commit_at "2027-04-12T10:40:00+09:00" "第1回: Hello World を追加"
