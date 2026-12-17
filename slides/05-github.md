---
marp: true
theme: kosen-guide
title: 05 GitHub と連携する：remote・push・pull・clone
category: 必修
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 05 GitHub と連携する：remote・push・pull・clone

<span class="badge">必修</span>

練習用ブランチ：practice/03-undo（03 の続きから）

---


## GitHub を使うと何ができる？

- 自分のパソコンの `.git` と同じ履歴を、**GitHub 上にも置いておける**（バックアップ）
- 家と学校など、**別のパソコンで続きができる**
- 先生や友達に、**見せたい相手にだけ**履歴ごと見せられる

<div class="note">授業の課題は必ず Private リポジトリにします。Public にすると、誰でも答えを見られる状態になります。</div>

---


## 手元と GitHub の関係

```mermaid
flowchart LR
  L["自分のパソコン<br/>（ローカルリポジトリ）"] -- "git push<br/>（送る）" --> R["GitHub<br/>（リモートリポジトリ）"]
  R -- "git pull<br/>（もらう）" --> L
  R -- "git clone<br/>（最初に丸ごとコピー）" --> N["別のパソコン"]
```

<p class="small">GitHub 側のリポジトリを「リモート」と呼びます。ふつうは <code>origin</code> という名前をつけます。</p>

---

<!-- _class: section -->
<!-- header: "リモートを用意する" -->


# リモートを用意する

GitHub に置き場所を作って、手元とつなぐ

---


## gh で Private リポジトリを作る

<p class="one">gh は GitHub をコマンドから操作するツール</p>

```bash
$ sudo apt install gh                      # 1回だけ
$ gh auth login                            # 1回だけ。ブラウザで GitHub にログイン
$ gh repo create kadai --private --clone   # Private の kadai を作って clone する
```

ブラウザから作ってもかまいません（GitHub 右上の ＋ → New repository → **Private** を選ぶ）。

---


## git remote

<p class="one">手元のリポジトリに、リモートの名前と URL を登録する</p>

```bash
$ git remote add origin https://github.com/<ユーザー名>/kadai.git
$ git remote -v                       # 登録されているリモートを見る
origin  https://github.com/<ユーザー名>/kadai.git (fetch)
origin  https://github.com/<ユーザー名>/kadai.git (push)
```

<p class="small">clone したリポジトリには、clone 元が <code>origin</code> として最初から登録されています。</p>

---

<!-- _class: section -->
<!-- header: "push と pull" -->


# push と pull

履歴を送る・もらう

---


## git push

<p class="one">手元のコミットを、リモートに送る</p>

<div class="cols">
<div>

**実行前**

| 手元の main | GitHub の main |
|---|---|
| A ← B ← C | A ← B |

</div>
<div>

**`git push` の後**

| 手元の main | GitHub の main |
|---|---|
| A ← B ← C | A ← B ← C |

</div>
</div>

```bash
$ git push -u origin main     # 初回：main を origin に送り、以後の送り先として覚える
$ git push                    # 2回目から
```

---


## git pull と git clone

<p class="one">pull はリモートの新しいコミットをもらう。clone は最初に丸ごとコピーする</p>

```bash
$ git pull                    # 別のパソコンで push した分を取り込む
$ git clone https://github.com/<ユーザー名>/kadai.git   # 新しいパソコンで最初の1回
```

- 作業を始める前に `git pull`、区切りがついたら `git push`
- 2台で同じ行を別々に直すと「コンフリクト」が起きます（→ 04 ブランチとマージ）

---

<!-- _class: section -->
<!-- header: "上げてはいけないもの" -->


# 上げてはいけないもの

.gitignore と秘密情報

---


## .gitignore

<p class="one">Git に「このファイルは無視して」と伝える一覧</p>

<div class="cols">
<div>

```text
# .gitignore の例（C の課題）
a.out
*.o
.env
.vscode/
```

</div>
<div>

- コンパイルでできるファイル（`a.out`・`*.o`）は、ソースから作り直せるので入れない
- `.gitignore` 自体はコミットする
- まだコミットしていないファイルは、書くと `git status` に出なくなる
- コミット済みのものは `git rm --cached` で外す

</div>
</div>

---


## 秘密情報を入れない

<div class="note">パスワード・API キー・個人情報を一度コミットすると、あとで消しても履歴に残ります。</div>

- API キーなどは `.env` に書き、`.env` を `.gitignore` に入れる
- 間違えて push したら、**ファイルを消すより先に、キーを無効にして作り直す**
- Private でも油断しない（共有した相手や、将来 Public にしたときに見えます）

```bash
$ git status         # commit の前に、入れるつもりのないファイルがないか見る
```

---

<!-- _class: section -->
<!-- header: "自分のリポジトリで練習する" -->


# 自分のリポジトリで練習する

このガイドのリポジトリには push できない

---


## このガイドのリポジトリに push すると

練習用ブランチは、このガイドのリポジトリから clone しています。そのまま push すると弾かれます。

```text
$ git push
remote: Permission to Wanyaldee/git-guide.git denied to <ユーザー名>.
fatal: unable to access 'https://github.com/Wanyaldee/git-guide.git/':
       The requested URL returned error: 403
```

<p class="small">作者以外は書き込めない設定にしてあります。練習や改造は、自分のリポジトリでやりましょう。</p>

---


## リモートを自分のリポジトリに付け替える

<p class="one">origin の URL を、自分の Private リポジトリに書き換える</p>

```bash
$ gh repo create practice-03 --private
$ git remote set-url origin https://github.com/<ユーザー名>/practice-03.git
$ git branch -m main                  # ブランチ名を main に変える
$ git push -u origin main
```

GitHub の自分のリポジトリを開くと、03 で作ったコミットが並んでいます。

---


<div class="try">

### やってみよう（practice/03-undo の続き）

1. `gh auth login` で GitHub にログインする
2. `git push` して、403 で弾かれるのを確かめる
3. `gh repo create practice-03 --private` で自分のリポジトリを作る
4. `git remote set-url` で付け替え、`git branch -m main` → `git push -u origin main`
5. GitHub で、コミットが4つ並んでいるのを確かめる
6. GitHub 上で README.md を編集してコミットし、手元で `git pull` する

</div>

---


## まとめ

| コマンド | ひとことで |
|---|---|
| `gh repo create <名前> --private` | GitHub に Private の置き場所を作る |
| `git remote add` / `set-url` | リモートを登録する・付け替える |
| `git push` | 手元のコミットを送る |
| `git pull` | リモートの新しいコミットをもらう |
| `git clone` | リモートを丸ごとコピーする |
| `.gitignore` | 入れないファイルを決める |

課題は Private に。秘密情報はコミットしない。必修はここまでです。
