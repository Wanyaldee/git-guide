---
marp: true
theme: kosen-guide
title: 11 活用：Zenn・Qiita で技術ブログを書く
category: 活用
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 11 活用：Zenn・Qiita で技術ブログを書く

<span class="badge">活用</span>

学んだことを、自分のエディタで書いて Git で公開する

---


## なぜアウトプットするのか

- 人に説明しようとすると、**分かったつもりの所**が見つかる
- 書いた記事は、半年後の自分が読み返すメモにもなる
- ソフトウェア系の企業では、就活で **技術ブログや GitHub を見られる** ことがある

<p class="one">「何を学んで、どう考えたか」を、記事という形で残しておける</p>

<div class="note">見られることがある、というだけで、書かないと不利になるわけではありません。まずは自分のための記録として始めます。</div>

---


## Zenn と Qiita

| | Zenn | Qiita |
|---|---|---|
| 書く道具 | Zenn CLI（`zenn-cli`） | Qiita CLI（`@qiita/qiita-cli`） |
| 記事を置く所 | `articles/` | `public/` |
| プレビュー | `npx zenn preview`（localhost:8000） | `npx qiita preview`（localhost:8888） |
| 公開のしかた | GitHub に push すると反映 | `npx qiita publish` か、push で Actions が反映 |
| 下書き | `published: false` | `private: true`（限定共有） |

<p class="small">どちらも、VS Code で Markdown を書き、Git で履歴を残せます。どちらか1つから始めれば十分です。</p>

---


## Zenn：準備する

```bash
$ gh repo create zenn-content --public --clone
$ cd zenn-content
$ npm init --yes
$ npm install zenn-cli
$ npx zenn init                   # articles/ などができる
```

- ブラウザで Zenn にログインし、ダッシュボードの「GitHub からのデプロイ」で、このリポジトリを連携する
- 連携すると、**main に push した記事が Zenn に反映される**

<p class="small">Node.js が入っていない場合は、先に入れておきます（<code>node -v</code> で確認）。</p>

---


## Zenn：記事を書いて公開する

```bash
$ npx zenn new:article --slug git-word-diff-japanese
$ npx zenn preview                 # http://localhost:8000 で見た目を確かめる
```

```yaml
---
title: "git diff で日本語の文章を1文字ずつ比べる"
emoji: "📝"
type: "tech"          # tech：技術記事 / idea：アイデア
topics: ["git"]
published: false      # true にして push すると公開される
---
```

```bash
$ git add articles/git-word-diff-japanese.md
$ git commit -m "記事: git diff で日本語を比べる（下書き）"
$ git push
```

---


## Qiita：準備する

```bash
$ gh repo create qiita-content --public --clone
$ cd qiita-content
$ npm init --yes
$ npm install @qiita/qiita-cli --save-dev
$ npx qiita init                   # qiita.config.json・.gitignore・Actions の設定ができる
$ npx qiita login                  # アクセストークンを貼り付ける
```

- トークンは Qiita の設定画面で作る。スコープは `read_qiita` と `write_qiita`
- トークンはリポジトリの外（`~/.config/qiita-cli`）に保存される

<div class="note">トークンはパスワードと同じです。記事やコミットに貼らないでください。</div>

---


## Qiita：記事を書いて公開する

```bash
$ npx qiita new git-word-diff-japanese   # public/git-word-diff-japanese.md ができる
$ npx qiita preview                      # http://localhost:8888
$ npx qiita publish git-word-diff-japanese
```

```yaml
---
title: git diff で日本語の文章を1文字ずつ比べる
tags:
  - Git
private: true        # 限定共有（URL を知っている人だけ）。公開するなら false
---
```

<p class="small">投稿すると <code>id</code> と <code>updated_at</code> が自動で書き込まれます。その変更もコミットしておきます。リポジトリの Secrets に <code>QIITA_TOKEN</code> を登録すると、<code>npx qiita init</code> が作った Actions で、push したときに投稿されます。</p>

---


## 書いてよいこと・書かないこと

| 書いてよい | 書かない |
|---|---|
| 自分で調べて試したこと | 研究室の未発表の内容 |
| つまずいた所と、その直し方 | 課題・テストの答えそのもの |
| 公式ドキュメントへのリンク | トークン・パスワード・個人情報 |
| 自分の言葉でまとめた説明 | 他人の記事や画像の丸写し |

<div class="note">記事は公開リポジトリと公開サイトの両方に残ります。消しても、誰かがコピーしている可能性があります。迷ったら書かないか、先生や先輩に相談します。</div>

---


## ネタの見つけ方

- このガイドで **つまずいた所**（例：コンフリクトの直し方）
- 演習や課題で調べたけど、**日本語の情報が少なかったこと**
- 自分で作ったもの（ツール・設定）の紹介
- 「〇〇を初めて使ってみた」でも十分

<p class="one">上手な記事より、自分が実際に試したことが書いてある記事のほうが読まれる</p>

---


<div class="try">

### やってみよう

1. Zenn か Qiita のどちらかを選び、記事用のリポジトリを作って CLI を入れる
2. このガイドで学んだことを1つ選び、下書き（Zenn は `published: false`、Qiita は `private: true`）で書く
3. プレビューで見た目を確かめ、コミットする
4. 読み返して直した所もコミットし、`git log -p` で推敲の跡を見る
5. 納得できたら公開する

</div>

---


## まとめ

| やりたいこと | Zenn | Qiita |
|---|---|---|
| 準備 | `npx zenn init` ＋ GitHub 連携 | `npx qiita init` ＋ `npx qiita login` |
| 記事を作る | `npx zenn new:article` | `npx qiita new <名前>` |
| 見た目を確かめる | `npx zenn preview` | `npx qiita preview` |
| 公開する | `published: true` で push | `npx qiita publish <名前>` |

活用編はここまでです。困ったときは「99 早見表」を引いてください。
