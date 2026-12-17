---
marp: true
theme: kosen-guide
title: 06 AI 時代の Git：セーブポイント・ブランチ・diff・gh
category: 発展
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 06 AI 時代の Git：セーブポイント・ブランチ・diff・gh

<span class="badge">発展</span>

AI にコードを書いてもらうときこそ、Git が効いてくる

---


## AI と開発するときに起きること

- AI は一度にたくさんのファイルを、すばやく書き換えます
- AI も人間も、間違った実装をしてバグらせることがあります
- 時間がたつと「そもそもこれ何のコードだっけ？」となります

<p class="one">だから、AI に任せる前後で Git を使う習慣が大事になる</p>

---


## 5つの習慣

```mermaid
flowchart LR
  S["① 任せる前に<br/>コミット"] --> B["② 試すなら<br/>ブランチ"] --> A["AI が<br/>書き換える"] --> D["③ git diff で<br/>読む"]
  D -- "よい" --> C["⑤ 理由を書いて<br/>コミット"]
  D -- "だめ" --> R["④ 戻す"]
  R --> A
```

<p class="small">どれも 02〜04 で見たコマンドの組み合わせです。新しいコマンドはほとんどありません。</p>

---

<!-- _class: section -->
<!-- header: "任せる前と試すとき" -->


# 任せる前と試すとき

戻れる場所を作ってから頼む

---


## ① 任せる前にコミットする

<p class="one">コミットはセーブポイント。AI に頼む前に、今の状態を保存する</p>

```bash
$ git status                          # 途中の編集が残っていないか
$ git add .
$ git commit -m "AI に頼む前：ログイン画面が動く状態"
```

- 頼んだ後に何が変わったかが、`git diff` ではっきり分かる
- 結果が気に入らなければ、このコミットにすぐ戻せる

---


## ② 試すときはブランチを切る

<p class="one">大きな変更や「とりあえずやらせてみる」は、別のブランチで</p>

<div class="cols">
<div>

```mermaid
gitGraph BT:
  commit id: "動く状態"
  branch ai-try
  commit id: "AI の案1"
  commit id: "AI の案2 ← HEAD"
```

</div>
<div>

```bash
$ git switch -c ai-try
# … AI に作業してもらう …
$ git add . && git commit -m "AI の案"
$ git switch main
$ git merge ai-try     # よければ取り込む
$ git branch -D ai-try # だめなら捨てる
```

</div>
</div>

---

<!-- _class: section -->
<!-- header: "読む・戻す・残す" -->


# 読む・戻す・残す

AI の変更を自分のものにする

---


## ③ AI の変更を git diff で読む

<p class="one">AI が書いたコードも、コミットする前に自分の目で読む</p>

```bash
$ git status              # どのファイルが変わった？（頼んでいないファイルは？）
$ git diff                # 何行目がどう変わった？
$ git diff --stat         # ファイルごとの増減だけ見る
```

- VS Code のソース管理で、ファイルを押すと左右に並べて見られます
- 説明できない変更は、そのままコミットしない
- 消されたテストや、増えた依存ライブラリに注意

---


## ④ 壊れたら戻す

| 状況 | 戻し方 |
|---|---|
| まだコミットしていない変更を全部捨てたい | `git restore .` |
| 一部のファイルだけ元に戻したい | `git restore <ファイル>` |
| AI に頼んだ後のコミットを消したい（push 前） | `git reset --hard <セーブポイントの ID>` |
| ブランチで試したものを丸ごと捨てたい | ai-try でコミットし、main に戻って<br>`git branch -D ai-try` |
| AI が作った新しいファイルも消したい | `git clean -n` で確かめてから `git clean -f` |
| push 済みのコミットを打ち消したい | `git revert <ID>` |

<p class="small">それぞれの詳しい動きは「03 戻し方」を見てください。</p>

---


## ⑤ コミットメッセージに理由を残す

<p class="one">何を変えたかはコードを見れば分かる。なぜ変えたかは書かないと残らない</p>

<div class="cols">
<div>

**よい例**

```text
入力が空のとき落ちるので、
先頭でチェックするように変更
```

</div>
<div>

**よくない例**

```text
AI で修正
fix
```

</div>
</div>

<p class="small">半年後の自分や AI が <code>git log</code> を読んだとき、理由が分かるように書きます。</p>

---

<!-- _class: section -->
<!-- header: "GitHub CLI（gh）" -->


# GitHub CLI（gh）

GitHub を使うなら、端末から操作できると便利

---


## gh でできること

<p class="one">ブラウザを開かずに、GitHub の操作を端末で済ませられる</p>

```bash
$ gh repo create kadai --private --clone   # 作って clone する
$ gh repo clone <ユーザー名>/kadai          # 作ってあるものを clone する
$ gh issue list                            # Issue（やることリスト）を見る
$ gh issue create                          # Issue を作る
$ gh pr create                             # Pull Request を作る
$ gh browse                                # このリポジトリを GitHub で開く
```

<p class="small">入れ方とログインは「05 GitHub と連携する」を見てください。</p>

---


## AI と gh の相性がよい理由

- AI のコーディングツールも、端末でコマンドを打って作業します
- gh があると、AI に**Issue を読ませて作業させる**、**Pull Request を作らせる**ことができます
- 操作がコマンドとして残るので、AI が何をしたかを後から確かめやすい

```bash
$ gh issue view 12          # この Issue の内容を見て作業して、と頼める
$ gh pr diff                # AI が作った Pull Request の差分を読む
```

<div class="note">AI に gh を使わせるときも、Private リポジトリと秘密情報のルール（→ 05）は同じです。</div>

---


<div class="try">

### やってみよう（自分のリポジトリで）

1. 課題のリポジトリで `git status` がきれいなことを確かめ、コミットする
2. `git switch -c ai-try` でブランチを作る
3. AI にコードの一部を書き換えてもらう
4. `git diff` で変更を読み、説明できるか確かめる
5. ai-try でコミットし、よければ main にマージ、だめならブランチごと捨てる
6. `gh browse` で GitHub を開き、履歴を確かめる

</div>

---


## まとめ

| 習慣 | コマンド |
|---|---|
| ① 任せる前にコミット | `git add .` → `git commit` |
| ② 試すならブランチ | `git switch -c ai-try` |
| ③ 変更を読む | `git status` / `git diff` |
| ④ 壊れたら戻す | `git restore` / `git reset` / `git branch -D` |
| ⑤ 理由を残す | `git commit -m "なぜ変えたか"` |
| GitHub の操作 | `gh repo` / `gh issue` / `gh pr` |

AI が書いても、コミットするのは自分です。読んで、説明できるものだけを残しましょう。
