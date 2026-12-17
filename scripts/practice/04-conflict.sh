#!/usr/bin/env bash
# 04-branch-merge 用：あいさつの同じ行を、2本のブランチで別々に書き換えた状態。マージするとコンフリクトになる。
# also: practice/04-conflict-feature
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

# feature 側：あいさつを高松に
git switch -q -c practice/04-conflict-feature
sed -i 's/Hello, Kagawa!/Hello, Takamatsu!/' hello.c
commit_at "2027-05-10T10:20:00+09:00" "第4回: あいさつを高松に変更"

# main 側：同じ行を香川高専に
git switch -q practice/04-conflict
sed -i 's/Hello, Kagawa!/Hello, Kagawa College!/' hello.c
commit_at "2027-05-10T10:40:00+09:00" "第4回: あいさつを香川高専に変更"
