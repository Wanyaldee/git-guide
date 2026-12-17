---
marp: true
theme: kosen-guide
title: 10 活用：GitHub Issue でタスクを管理する
category: 活用
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 10 活用：GitHub Issue でタスクを管理する

<span class="badge">活用</span>

課題・部活・就活のやることを、1か所で見渡す

---


## Issue ＝ やること1つ

<p class="one">GitHub の Issue は、番号つきのやることカード</p>

- 1つのやることに、Issue を1つ作る（例：「#12 実験1のレポートを出す」）
- 締め切り・メモ・関連するリンクを、Issue の中にまとめて書ける
- 終わったら Close（閉じる）。閉じた Issue も記録として残る

```bash
$ gh issue create --title "実験1のレポートを出す" --label "proj:kadai"
$ gh issue list                      # 開いている Issue の一覧
$ gh issue close 12                  # 終わったら閉じる
```

---


## ラベルで仕分ける

<p class="one">ラベルの軸を決めておくと、あとで絞り込みやすい</p>

| 軸 | ラベルの例 | 付け方 |
|---|---|---|
| 何の件か | `proj:kadai` `proj:club` `proj:job` | 1つ必ず |
| 種類 | `type:task` `type:decision` `type:idea` | 1つ必ず |
| 優先度 | `p:now` `p:next` `p:someday` | 1つ必ず |

```bash
$ gh issue list --label "p:now"      # 今すぐやるものだけ見る
```

---


## テンプレートで書き方をそろえる

<p class="one">.github/ISSUE_TEMPLATE/ に置くと、Issue を作るときに選べる</p>

```yaml
# .github/ISSUE_TEMPLATE/deadline.yml
name: 締め切りのある課題
description: 締め切りのある課題を登録する
labels: ["proj:kadai", "type:task"]
body:
  - type: input
    attributes:
      label: 締め切り
  - type: textarea
    attributes:
      label: やること
```

<p class="small">「締め切り」の欄を必ず用意しておくと、書き忘れがなくなります。</p>

---


## Projects ボードで見渡す

![Projects ボード](images/10-projects-board.png)

<p class="small">GitHub Projects に Issue を並べると、「未着手・作業中・完了」の列で全体が見えます。</p>

---


## コミットと Issue をつなぐ

<p class="one">メッセージに #番号 を書くと、Issue からそのコミットへリンクされる</p>

```bash
$ git commit -m "実験1: 考察を追加 (#12)"        # Issue #12 に表示される
$ git commit -m "実験1: レポート完成 (closes #12)"
```

- `closes #12`・`fixes #12` と書いたコミットや Pull Request が main に入ると、Issue #12 が自動で閉じます
- Issue を開くと、関係したコミットが時系列で並ぶ

---

<!-- _class: section -->
<!-- header: "司令塔リポジトリ" -->


# 司令塔リポジトリ

いくつもの活動を、1か所で管理する

---


## 二層で運用する

```mermaid
flowchart LR
  H["司令塔リポジトリ（Private）<br/>全部のやることの Issue<br/>Projects ボード・日記"]
  H -- "要約とリンク" --> A["課題のリポジトリ"]
  H -- "要約とリンク" --> B["部活の開発リポジトリ"]
  H -- "要約とリンク" --> C["ES のリポジトリ"]
```

- 細かい作業や技術的な話は、それぞれのリポジトリの Issue に書く
- 司令塔には**要約と元の Issue へのリンクだけ**を書く（同じことを2か所に書かない）
- 朝、司令塔の `p:now` を見れば、今日やることが分かる

---


## 司令塔に置くもの・置かないもの

| 置く | 置かない |
|---|---|
| 全部の活動の「やること」の Issue | 各リポジトリの細かい作業手順 |
| 締め切りと優先度 | 技術的な実装の詳細 |
| 日記（07）・横断的なメモ | 他人に見せられない画像 |

<div class="note">Issue に貼った画像は、Private リポジトリでも URL を知っている人なら見られる場合があります。見せられない画像は貼らないようにします。</div>

---


<div class="try">

### やってみよう

1. `gh repo create todo --private --clone` で司令塔用のリポジトリを作り、`cd todo` する
2. `gh label create "p:now"` などで、ラベルを3つの軸で作る
3. 今週のやることを、Issue で3つ作る
4. 1つ終わらせて、`closes #番号` をつけてコミットし push する
5. Issue が自動で閉じたのを確かめる

</div>

---


## まとめ

| やりたいこと | 方法 |
|---|---|
| やることを1つずつ管理する | Issue（`gh issue create`） |
| 仕分けて絞り込む | ラベルを3つの軸で |
| 書き方をそろえる | `.github/ISSUE_TEMPLATE/` |
| 全体を見渡す | Projects ボード |
| 作業と Issue をつなぐ | コミットに `#番号`・`closes #番号` |

活用編はここまでです。困ったときは「99 早見表」を引いてください。
