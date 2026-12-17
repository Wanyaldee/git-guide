---
marp: true
theme: kosen-guide
title: 01 Git の仕組み：スナップショット・3つの場所・ブランチ
category: 必修
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 01 Git の仕組み：スナップショット・3つの場所・ブランチ

<span class="badge">必修</span>

コマンドより先に、Git が何を記録しているかを押さえる

---

<p class="eyebrow">1. MODEL</p>

## なぜ仕組みから？

- `git add` や `git commit` は、丸暗記でもとりあえず使えます
- でも、思ったとおりに動かなかったとき、**何が起きたのか分からない**と直せません
- この章で覚えることは3つだけです

1. コミット ＝ プロジェクト全体の**スナップショット**（写真）
2. ファイルは**3つの場所**を移動する（作業ツリー・ステージ・リポジトリ）
3. ブランチと HEAD は、コミットを指す**付箋**

---

<!-- _class: section -->

<p class="num">01</p>

# コミットは「写真」

Git は差分ではなく、その時点の全体を記録する

---

<p class="eyebrow">1. SNAPSHOT</p>

## コミット ＝ その瞬間の写真

<p class="one">コミットするたびに、プロジェクト全体の写真を1枚撮る</p>

```mermaid
flowchart LR
  A["1枚目<br/>README.md"] --> B["2枚目<br/>README.md<br/>hello.c"] --> C["3枚目<br/>README.md<br/>hello.c（修正）"]
```

- 写真には**撮った人・日時・メッセージ・1つ前の写真**が書き込まれます
- 変わっていないファイルは前の写真と共有するので、容量はあまり増えません
- どの写真にもいつでも戻れます（→ 03 戻し方）

---

<p class="eyebrow">1. SNAPSHOT</p>

## コミットには ID がある

すべてのコミットには、中身から計算された **ID（ハッシュ）** が付きます。

```bash
$ git log --oneline
16c2e04 第1回: Hello World を追加
2983f03 第1回: 課題リポジトリを作成
```

- `16c2e04` は本当は 40 文字の ID の先頭 7 文字です
- 中身・作者・日時・親のどれか1つでも違えば、ID も変わります
- コマンドでコミットを指定するときは、この ID を使います（例：`git show 2983f03`）

---

<p class="eyebrow">1. SNAPSHOT</p>

## 親をたどると履歴になる

各コミットは、**1つ前のコミット**（親）を覚えています。親を順にたどったものが「履歴」です。

```mermaid
gitGraph BT:
  commit id: "2983f03 作成"
  commit id: "16c2e04 Hello"
  commit id: "a1b2c3d 課題1"
```

<p class="small">新しいコミットは右（Git Graph では上）に足されていきます。古いコミットが書き換わることはありません。</p>

---

<!-- _class: section -->

<p class="num">01</p>

# 3つの場所

作業ツリー・ステージ・リポジトリ

---

<p class="eyebrow">1. THREE AREAS</p>

## ファイルは3つの場所を移動する

```mermaid
flowchart LR
  W["作業ツリー<br/>（いま編集しているファイル）"] -- "git add" --> S["ステージ<br/>（次の写真に写すもの）"]
  S -- "git commit" --> R[("リポジトリ<br/>（撮った写真の束）<br/>.git フォルダ")]
  R -. "git restore" .-> W
```

| 場所 | たとえると | 中身 |
|---|---|---|
| 作業ツリー | 机の上 | VS Code で開いているファイル |
| ステージ | 撮影台 | 次のコミットに入れると決めた変更 |
| リポジトリ | アルバム | これまでのコミット全部（`.git` フォルダ） |

---

<p class="eyebrow">1. THREE AREAS</p>

## なぜステージがあるの？

<p class="one">「何を写真に写すか」を選べるようにするため</p>

例：課題の `kadai1.c` を直しつつ、ついでに `memo.txt` も書いた

```bash
$ git add kadai1.c                  # 課題の変更だけを撮影台に載せる
$ git commit -m "第3回: 課題1の境界条件を修正"
$ git add memo.txt
$ git commit -m "第3回: 実験メモを追加"
```

- 1つのコミットには **1つの意味**の変更だけを入れると、あとで読みやすく、戻しやすくなります
- 番外編の `git add .` は「全部まとめて載せる」という意味でした

---

<p class="eyebrow">1. THREE AREAS</p>

## ファイルの状態

```mermaid
stateDiagram-v2
  direction LR
  未追跡 --> ステージ済み: git add
  変更なし --> 変更あり: ファイルを編集
  変更あり --> ステージ済み: git add
  ステージ済み --> 変更なし: git commit
```

| 状態 | `git status` での表示 |
|---|---|
| 未追跡（Git がまだ知らない） | Untracked files |
| 変更あり（まだ add していない） | Changes not staged for commit |
| ステージ済み（add した） | Changes to be committed |

---

<!-- _class: section -->

<p class="num">01</p>

# ブランチと HEAD

コミットを指す「付箋」

---

<p class="eyebrow">1. BRANCH</p>

## ブランチ ＝ コミットに貼った付箋

<p class="one">ブランチは、どれか1つのコミットを指す名前つきの付箋</p>

```mermaid
gitGraph BT:
  commit id: "作成"
  commit id: "Hello"
  branch feature
  commit id: "課題1 試し書き"
  checkout main
  commit id: "README 修正"
```

- `main` も `feature` も、ただの付箋（ポインタ）です。ブランチを作ってもファイルはコピーされません
- コミットすると、**今いるブランチの付箋が新しいコミットへ移動**します

---

<p class="eyebrow">1. HEAD</p>

## HEAD ＝ 「今ここ」

<p class="one">HEAD は「今いるブランチ」を指す、特別な付箋</p>

- 作業ツリーのファイルは、HEAD が指すコミットの内容になっています
- `git switch feature` でブランチを切り替えると、HEAD が `feature` を指すようになり、ファイルもその状態に入れ替わります
- `git log` の先頭に出る `(HEAD -> main)` は「今 main にいる」という意味です

```bash
$ git log --oneline
16c2e04 (HEAD -> main) 第1回: Hello World を追加
2983f03 第1回: 課題リポジトリを作成
```

---

<p class="eyebrow">1. HEAD</p>

## コミットすると何が動く？

<div class="cols">
<div>

**実行前**

```mermaid
gitGraph BT:
  commit id: "A"
  commit id: "B" tag: "HEAD → main"
```

</div>
<div>

**`git commit` の後**

```mermaid
gitGraph BT:
  commit id: "A"
  commit id: "B"
  commit id: "C（新）" tag: "HEAD → main"
```

</div>
</div>

新しいコミット C の親は B。`main` の付箋が B から C に移り、HEAD もそれについていきます。

---

<p class="eyebrow">1. GIT GRAPH</p>

## Git Graph ではこう見える

![Git Graph のラベル](images/01-gitgraph-labels.png)

<p class="small">ブランチ名のラベルが付箋です。今いるブランチ（HEAD）は、ラベルが強調されて表示されます。</p>

---

<p class="eyebrow">1. REPOSITORY</p>

## リポジトリの正体は `.git` フォルダ

```bash
$ ls -a
.  ..  .git  README.md  hello.c
```

- `git init` は、このフォルダに `.git` を作るコマンドです
- コミット・ブランチ・設定は、すべて `.git` の中にあります
- **`.git` を消すと、履歴はすべて消えます**（ファイル自体は残ります）
- `.git` の中は直接いじらず、必ず `git` コマンドを使って操作します

---

<p class="eyebrow">1. TRY</p>

<div class="try">

### やってみよう

```bash
$ git clone -b practice/02-first-commit --single-branch \
    https://github.com/Wanyaldee/git-guide.git practice-02
$ cd practice-02
$ git log --oneline        # コミットはいくつ？ HEAD はどこ？
$ ls -a                    # .git はある？
$ git show 2983f03         # 1つ目のコミットの中身を見る
```

VS Code で開いて、Git Graph でも同じ2つのコミットが見えることを確認しよう。

</div>

---

<p class="eyebrow">1. SUMMARY</p>

## まとめ

- コミットは、プロジェクト全体の**写真**。ID と親を持ち、親をたどると履歴になる
- ファイルは **作業ツリー → ステージ → リポジトリ** の順に移動する
- ステージがあるのは、コミットに入れる変更を**選ぶ**ため
- ブランチは**付箋**、HEAD は「今ここ」
- 履歴の正体は `.git` フォルダ

次は「02 基本コマンド」です。ここで覚えた図を使って、コマンドを1つずつ見ていきます。
