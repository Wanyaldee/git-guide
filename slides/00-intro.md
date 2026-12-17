---
marp: true
theme: kosen-guide
title: 00 入門：Git ってなに？
category: 必修
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 00 入門：Git ってなに？

<span class="badge">必修</span>

Git を初めて触る人へ。考え方と、最初に使うコマンドだけ

---


## このデッキについて

- 詳細編は、`git add` → `git commit` → `git push` の流れを一度やったことがある前提で書いています
- その流れをまだ知らない人は、先にこのデッキを読んでください
- ここでは**考え方と最初の一通り**だけを扱います。仕組みの詳しい話は 01 以降で説明します

<div class="note">知っている人は飛ばして「00 はじめに：Git の設定と Git Graph」へ進んでください。</div>

---

<!-- _class: section -->
<!-- header: "Git とは" -->


# Git とは

ファイルの変更を記録する道具

---


## Git ＝ 変更の記録係

<p class="one">ファイルを「いつ・何を・なぜ」変えたかを、あとから見返せる形で残す</p>

- こういう道具を**バージョン管理システム**と呼びます
- `report_final.c`・`report_final2.c`… とコピーを増やさなくても、1つのファイルのまま過去の状態を全部残せます
- 1人で使っても、チームで使っても役に立ちます。AI と一緒にコードを書くときにも使われます

---


## Git でできること

| できること | 例 |
|---|---|
| 履歴を残す | 「第2回の課題で、名前を表示するように直した」と記録される |
| 過去に戻す | バグを入れてしまっても、動いていた状態に戻せる |
| 試しを分ける | 本体を壊さずに、別の案を試せる（ブランチ → 04） |
| 共有する | GitHub に置いて、別の PC や他の人と共有できる（→ 05） |

---


## 学生が使うと何がいいか

- 授業ごとの進み具合が、そのまま記録として残る
- レポートを書くときに、変更の履歴をそのまま使える
- 課題でバグを入れても、前の状態に戻せる
- プロコンなどのチーム開発で、コードの共有が楽になる
- 「Git が使えます」と言える。情報系の仕事では、ほぼ必ず使います

---

<!-- _class: section -->
<!-- header: "最初に覚える言葉" -->


# 最初に覚える言葉

4つだけ

---


## 4つの言葉

| 言葉 | 意味 |
|---|---|
| リポジトリ | Git で記録を取っているフォルダ（と、その記録） |
| コミット | ある時点の状態を、メッセージ付きで記録すること。記録1つ1つもコミットと呼ぶ |
| ステージ | 次のコミットに入れるものを置いておく場所 |
| リモート | 別の場所（GitHub など）に置いた、同じリポジトリ |

---


## 基本の流れ

<p class="one">編集する → add で選ぶ → commit で記録する → push で GitHub に送る</p>

```mermaid
flowchart LR
  E["ファイルを編集"] -->|git add| S["ステージ"] -->|git commit| R["リポジトリ<br/>（自分の PC）"] -->|git push| G["GitHub<br/>（リモート）"]
```

- add と commit が分かれているのは、「どの変更を記録に入れるか」を選べるようにするためです
- commit までは自分の PC の中だけで完結します。GitHub に送るのは push したときだけです

---

<!-- _class: section -->
<!-- header: "やってみる" -->


# やってみる

インストールから最初のコミットまで

---


## インストールと名前の設定

WSL（Ubuntu）のターミナルで実行します。

```bash
$ sudo apt install git                              # インストール
$ git --version                                     # 確認（git version 2.43.0 など）
$ git config --global user.name "Taro Kosen"        # 自分の名前
$ git config --global user.email "you@example.com"  # 自分のメールアドレス
$ git config --global init.defaultBranch main       # 最初のブランチ名を main にする
```

<p class="small">名前とメールアドレスは、コミットの「誰が記録したか」として残ります。公開するリポジトリで使うときの注意は「00 はじめに」で説明します。</p>

---


## 最初のリポジトリと最初のコミット

```bash
$ mkdir kadai && cd kadai      # 課題用のフォルダを作って入る
$ git init                     # ここを Git のリポジトリにする
$ code hello.c                 # ファイルを作って保存する
$ git status                   # 変更されたファイルを確認する
$ git add .                    # 変更を全部ステージに載せる
$ git commit -m "第1回: Hello World を作成"   # 記録する
$ git log                      # 記録を確認する
```

<p class="small">コミットメッセージは「第◯回: 内容」の形にしておくと、あとで授業ごとに振り返りやすくなります。</p>

---


## GitHub に送る前に：必ず Private

<div class="note">授業の課題や演習のコードを置くリポジトリは、必ず Private（非公開）で作ってください。Public で作ると、課題の内容が誰にでも見える状態になります。</div>

- GitHub でリポジトリを作るときに **Private** を選ぶ
- 作ったあとも、Settings で公開範囲をときどき確かめる
- 個人情報やパスワードなどの秘密情報は、リポジトリに入れない

---


## GitHub に送る

```bash
$ git remote add origin https://github.com/<自分のユーザー名>/kadai.git
$ git push -u origin main
```

- 1行目で、送り先（リモート）に `origin` という名前を付けて登録します
- 2行目で送ります。2回目からは `git push` だけで送れます
- push するときの GitHub へのログインは「05 GitHub と連携する」で説明します

---


## コマンド一覧

| コマンド | 説明 | 詳しく扱う章 |
|---|---|---|
| `git init` | リポジトリを作る | 01 |
| `git add` | 変更をステージに載せる | 01・02 |
| `git commit` | 変更を記録する | 01・02 |
| `git status` | 今の状態を確認する | 02 |
| `git log` | 記録の一覧を見る | 02 |
| `git push` | 記録を GitHub に送る | 05 |

---


## まとめ

- Git は、ファイルの変更を「いつ・何を・なぜ」の形で記録する道具
- 編集 → `git add` → `git commit` → `git push` が基本の流れ
- 課題のリポジトリは必ず Private にする

次は「00 はじめに：Git の設定と Git Graph」です。履歴を目で見るための道具を入れます。
