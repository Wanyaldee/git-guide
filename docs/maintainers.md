# メンテナンス用メモ

## ガード（Ruleset）

このリポジトリでは、`main` に push・マージできるのはオーナー（Wanyaldee）だけです。

1. **権限**：個人リポジトリで collaborator を追加していないので、他の人は書き込みできません。
2. **Ruleset**：`scripts/setup-rulesets.sh` が次の3つを作ります。例外（bypass）は Repository admin だけです。

| 名前 | 対象 | 禁止すること |
|---|---|---|
| `protect-main` | デフォルトブランチ | 削除・force push・更新（直接 push） |
| `protect-practice-branches` | `refs/heads/practice/*` | 削除・force push |
| `protect-practice-tags` | `refs/tags/practice-start/*` | 削除・更新・force push |

設定を変えたいときは、スクリプトを編集してもう一度実行します（同じ名前の Ruleset は上書き更新されます）。

```bash
scripts/setup-rulesets.sh
gh api repos/Wanyaldee/git-guide/rules/branches/main   # main にかかっているルールの確認
```

collaborator を追加しないでください。追加すると、その人は Pull Request をマージできるようになります。

## 練習用ブランチ

`scripts/practice/<name>.sh` が練習の状態を作り、`scripts/publish-practice.sh <name>` が `practice/<name>` ブランチと、開始地点のタグ `practice-start/<name>` を push します（ブランチと同じ名前のタグにすると `git switch` で「名前があいまい」と警告が出るため、タグ名を分けています）。作者と日時を固定しているので、作り直しても同じコミットハッシュになります。
