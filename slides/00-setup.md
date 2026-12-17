---
marp: true
theme: kosen-guide
title: 00 はじめに：番外編の続きと Git Graph
category: 必修
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 00 はじめに：番外編の続きと Git Graph

<span class="badge">必修</span>

対象環境：WSL（Ubuntu）＋ VS Code ＋ Git Graph

---

<p class="eyebrow">0. INTRODUCTION</p>

## このガイドについて

- 番外編では「`git add` → `git commit` → `git push`」の流れを覚えました
- 詳細編では、**そのコマンドで何が起きているのか**を図で確かめます
- AI と一緒にコードを書くのが当たり前になるほど、Git は必須の道具になります
  - AI が書いた変更を**差分で確認する**
  - 壊れたら**前の状態に戻す**
  - 試したいことは**ブランチで試す**

<div class="note">番外編と同じく、このガイドも任意です。授業についていくために必須のものではありません。</div>

---

<p class="eyebrow">0. INTRODUCTION</p>

## スライドの全体像

| 区分 | 内容 |
|---|---|
| <span class="badge">必修</span> | 00 はじめに ／ 01 仕組み ／ 02 基本コマンド ／ 03 戻し方 ／ 05 GitHub |
| <span class="badge">発展</span> | 04 ブランチとマージ ／ 06 AI 時代の Git |
| <span class="badge">活用</span> | 07 日記 ／ 08 ES ／ 09 レポート ／ 10 Issue でタスク管理 |
| <span class="badge">付録</span> | 99 コマンド早見表とよくあるエラー |

まずは必修を上から順に。発展と活用は、興味のあるところから読んでください。

---

<p class="eyebrow">0. INTRODUCTION</p>

## 各コマンドの説明の読み方

1. **1行で言うと**：そのコマンドが何をするか
2. **実行前**：履歴（や3つの場所）の図
3. **コマンド**：実際に打つもの
4. **実行後**：図がどう変わったか
5. **Git Graph では**：VS Code での見え方
6. **やってみよう**：練習用リポジトリで手を動かす

---

<!-- _class: section -->

<p class="num">00</p>

# 番外編のおさらいと補足

設定を少しだけ足しておく

---

<p class="eyebrow">0. REVIEW</p>

## 番外編で使ったコマンド

| コマンド | 番外編での説明 | 詳細編で扱う章 |
|---|---|---|
| `git init` | リポジトリを作成する | 01 |
| `git add` | 変更をステージに追加する | 01・02 |
| `git commit` | 変更を記録する | 01・02 |
| `git status` | 現在の状態を確認する | 02 |
| `git log` | 変更の履歴を確認する | 02 |
| `git push` | 変更をリモートに反映する | 05 |

---

<p class="eyebrow">0. SETUP</p>

## 補足1：最初のブランチ名を main にする

<p class="one">git init で作られるブランチの名前を main にそろえる</p>

Ubuntu の Git（2.43）は、何も設定しないと最初のブランチを `master` という名前で作ります。番外編の `git push -u origin main` と名前が合わず、エラーになることがあります。

```bash
$ git config --global init.defaultBranch main
```

すでに `master` で作ってしまったリポジトリは、次のコマンドで名前を変えられます。

```bash
$ git branch -m master main
```

---

<p class="eyebrow">0. SETUP</p>

## 補足2：メールアドレスは公開される

- コミットには `user.name` と `user.email` が**そのまま記録**されます
- 公開リポジトリに push すると、**誰でもメールアドレスを見られる**状態になります
- GitHub の「noreply アドレス」を使うと、本当のアドレスを隠せます

```bash
# GitHub → Settings → Emails →「Keep my email addresses private」にチェック
# 表示された xxxxx+ユーザー名@users.noreply.github.com を設定する
$ git config --global user.email "12345678+yourname@users.noreply.github.com"
```

<div class="note">授業の課題は Private リポジトリで管理します（番外編のルールのまま）。それでも、将来公開するリポジトリのために設定しておくと安心です。</div>

---

<p class="eyebrow">0. SETUP</p>

## 補足3：エディタと設定の確認

コミットメッセージを書くエディタを VS Code にしておくと、長いメッセージも書きやすくなります。

```bash
$ git config --global core.editor "code --wait"
```

今の設定は一覧で確認できます。

```bash
$ git config --global --list
user.name=Taro Kagawa
user.email=12345678+yourname@users.noreply.github.com
init.defaultbranch=main
core.editor=code --wait
```

---

<!-- _class: section -->

<p class="num">00</p>

# Git Graph を入れる

履歴を「見える」ようにする

---

<p class="eyebrow">0. GIT GRAPH</p>

## Git Graph とは

<div class="cols">
<div>

- VS Code の拡張機能
- コミットの履歴を**線と丸のグラフ**で表示する
- コマンドを打つたびにグラフがどう変わるかを見ると、Git の動きがよく分かる

**WSL で使うときの注意**
VS Code を WSL に接続した状態（左下に `WSL: Ubuntu`）で、拡張機能を **WSL 側に** インストールします。

</div>
<div>

![Git Graph のインストール](images/00-gitgraph-install.png)

</div>
</div>

---

<p class="eyebrow">0. GIT GRAPH</p>

## Git Graph の画面の見方

![Git Graph の画面](images/00-gitgraph-overview.png)

<p class="small">● がコミット、縦の線がブランチの流れです。いちばん上が最新で、太字のコミットが今いる場所（HEAD）です。ブランチ名のラベルがどのコミットを指しているかも見えます。</p>

---

<!-- _class: section -->

<p class="num">00</p>

# 練習用リポジトリの使い方

自分の手で試す準備

---

<p class="eyebrow">0. PRACTICE</p>

## 練習用の状態をダウンロードする

このガイドのリポジトリには、章ごとに**練習を始める状態**をブランチとして用意しています。練習ごとに別のフォルダへ clone して使います。

```bash
$ cd ~
$ git clone -b practice/02-first-commit --single-branch \
    https://github.com/Wanyaldee/git-guide.git practice-02
$ cd practice-02
$ code .
```

- `-b practice/02-first-commit`：そのブランチだけを取り出す
- 最後の `practice-02`：作るフォルダの名前
- 失敗しても、フォルダを消してもう一度 clone すれば最初からやり直せます

---

<p class="eyebrow">0. PRACTICE</p>

## このリポジトリには push できません

<div class="note">練習で作ったコミットを、このガイドのリポジトリに push することはできません。作者以外は書き込めない設定にしてあります。</div>

```bash
$ git push
remote: Permission to Wanyaldee/git-guide.git denied to yourname.
fatal: unable to access 'https://github.com/Wanyaldee/git-guide.git/':
       The requested URL returned error: 403
```

push の練習をしたいときは、**自分の GitHub に Private リポジトリを作って**、そちらに push します。手順は「05 GitHub と連携する」で説明します。

---

<p class="eyebrow">0. SUMMARY</p>

## まとめ

- `init.defaultBranch main` を設定して、番外編の手順と名前をそろえる
- コミットにはメールアドレスが残る。公開するなら noreply アドレスを使う
- Git Graph を WSL 側に入れて、履歴を見ながら進める
- 練習は `practice/…` ブランチを別のフォルダに clone して行う

次は「01 Git の仕組み」です。コマンドより先に、Git が何を記録しているかを見ていきます。
