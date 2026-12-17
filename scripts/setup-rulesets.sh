#!/usr/bin/env bash
# main と練習用ブランチ/タグを守る Ruleset を作る（または更新する）。
# 何度実行しても同じ状態になる。オーナー（Repository admin）だけが例外。
#   使い方: scripts/setup-rulesets.sh [owner/repo]
set -euo pipefail

repo=${1:-Wanyaldee/git-guide}
admin_bypass='[{"actor_id":5,"actor_type":"RepositoryRole","bypass_mode":"always"}]'

upsert() {
  local name=$1 body=$2 id
  id=$(gh api "repos/$repo/rulesets" --jq ".[] | select(.name == \"$name\") | .id")
  if [ -n "$id" ]; then
    gh api -X PUT "repos/$repo/rulesets/$id" --input - <<<"$body" >/dev/null
    echo "updated: $name"
  else
    gh api -X POST "repos/$repo/rulesets" --input - <<<"$body" >/dev/null
    echo "created: $name"
  fi
}

upsert protect-main "$(cat <<EOF
{
  "name": "protect-main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [{ "type": "deletion" }, { "type": "non_fast_forward" }, { "type": "update" }],
  "bypass_actors": $admin_bypass
}
EOF
)"

upsert protect-practice-branches "$(cat <<EOF
{
  "name": "protect-practice-branches",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["refs/heads/practice/*"], "exclude": [] } },
  "rules": [{ "type": "deletion" }, { "type": "non_fast_forward" }],
  "bypass_actors": $admin_bypass
}
EOF
)"

upsert protect-practice-tags "$(cat <<EOF
{
  "name": "protect-practice-tags",
  "target": "tag",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["refs/tags/practice-start/*"], "exclude": [] } },
  "rules": [{ "type": "deletion" }, { "type": "update" }, { "type": "non_fast_forward" }],
  "bypass_actors": $admin_bypass
}
EOF
)"
