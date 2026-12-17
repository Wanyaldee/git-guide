#!/usr/bin/env bash
# Git Graph のスクショが撮れるまでの仮画像（PNG）を作る。
#   使い方: scripts/make-placeholder.sh <name> "<説明>"
#   → slides/images/<name>.png を作り、SCREENSHOTS.md に撮影項目を追記する
set -euo pipefail
name=${1:?name}; caption=${2:?caption}
here=$(cd "$(dirname "$0")/.." && pwd)
out="$here/slides/images/$name.png"
chrome=${CHROME_PATH:-$(ls -d "$HOME"/.cache/puppeteer/chrome-headless-shell/linux-*/chrome-headless-shell-linux64/chrome-headless-shell | tail -1)}
tmp=$(mktemp --suffix=.html)
trap 'rm -f "$tmp"' EXIT
cat > "$tmp" <<HTML
<html><body style="margin:0;width:1200px;height:600px;display:flex;align-items:center;justify-content:center;
background:repeating-linear-gradient(45deg,#f3f5f8 0 24px,#e9edf2 24px 48px);font-family:'Noto Sans CJK JP',sans-serif">
<div style="text-align:center;color:#165e83;border:4px dashed #165e83;padding:40px 64px;background:#fff">
<div style="font-size:44px;font-weight:700">Git Graph スクショ差し替え予定</div>
<div style="font-size:30px;margin-top:16px;color:#333a44">$caption</div>
<div style="font-size:22px;margin-top:12px;color:#6b7380">images/$name.png</div></div></body></html>
HTML
"$chrome" --no-sandbox --hide-scrollbars --window-size=1200,600 --screenshot="$out" "file://$tmp" >/dev/null 2>&1
grep -q "($name.png)" "$here/slides/images/SCREENSHOTS.md" || echo "- [ ] $caption ($name.png)" >> "$here/slides/images/SCREENSHOTS.md"
echo "$out"
