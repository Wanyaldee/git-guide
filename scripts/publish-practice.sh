#!/usr/bin/env bash
# 練習用の状態を作って push する。
#   使い方: scripts/publish-practice.sh <name>
#   → ブランチ practice/<name>（と、スクリプトが作る追加ブランチ）
#     タグ practice-start/<name>（練習の開始地点）
# 作者と日時を固定しているので、作り直しても同じハッシュになる。
set -euo pipefail

name=${1:?usage: publish-practice.sh <name>}
here=$(cd "$(dirname "$0")" && pwd)
script="$here/practice/$name.sh"
[ -f "$script" ] || { echo "not found: $script" >&2; exit 1; }
remote=${REMOTE:-$(git -C "$here/.." remote get-url origin)}

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git -C "$work" init -q -b "practice/$name"
git -C "$work" config commit.gpgsign false
(cd "$work" && bash "$script")
git -C "$work" switch -q "practice/$name"
git -C "$work" tag "practice-start/$name"

git -C "$work" push -q "$remote" 'refs/heads/practice/*:refs/heads/practice/*' "refs/tags/practice-start/$name"
git -C "$work" branch --list 'practice/*' --format='%(refname:short) %(objectname:short)'
