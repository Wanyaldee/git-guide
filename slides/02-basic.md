---
marp: true
theme: kosen-guide
title: 02 基本コマンド：status・add・commit・diff・log
category: 必修
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 02 基本コマンド：status・add・commit・diff・log

<span class="badge">必修</span>

練習用ブランチ：practice/02-first-commit

---

<p class="eyebrow">2. BASIC</p>

## この章の準備

01 で clone していなければ、練習用の状態を取ってきます。

```bash
$ cd ~
$ git clone -b practice/02-first-commit --single-branch \
    https://github.com/Wanyaldee/git-guide.git practice-02
$ cd practice-02 && code .
```

スタート時点の状態：

```mermaid
gitGraph BT:
  commit id: "第1回: 作成"
  commit id: "第1回: Hello" tag: "HEAD → main"
```

<p class="small">※ clone するとブランチ名は practice/02-first-commit ですが、この章の図では main と書きます。</p>

---

<!-- _class: section -->

<p class="num">02</p>

# git status

今どうなっているかを見る

---

<p class="eyebrow">2. STATUS</p>

## git status

<p class="one">3つの場所のどこに、どんな変更があるかを教えてくれる</p>

<div class="cols">
<div>

**`hello.c` を編集した直後**

| 作業ツリー | ステージ | リポジトリ |
|---|---|---|
| hello.c（変更） | — | 作成・Hello |

</div>
<div>

```bash
$ git status
On branch main
Changes not staged for commit:
  modified:   hello.c

no changes added to commit
```

</div>
</div>

`status` は何も変えない、**見るだけ**のコマンドです。迷ったらまず `git status`。

---

<p class="eyebrow">2. STATUS</p>

## VS Code ではこう見える

![VS Code のソース管理](images/02-status.png)

<p class="small">左のソース管理（枝分かれのアイコン）に、変更したファイルが「変更」として並びます。ファイル名の横の <strong>M</strong> は Modified（変更あり）、<strong>U</strong> は Untracked（未追跡）です。</p>

---

<!-- _class: section -->

<p class="num">02</p>

# git add

次のコミットに入れるものを選ぶ

---

<p class="eyebrow">2. ADD</p>

## git add

<p class="one">作業ツリーの変更を、ステージ（撮影台）に載せる</p>

<div class="cols">
<div>

**実行前**

| 作業ツリー | ステージ |
|---|---|
| hello.c（変更） | — |

</div>
<div>

**`git add hello.c` の後**

| 作業ツリー | ステージ |
|---|---|
| — | hello.c（変更） |

</div>
</div>

```bash
$ git add hello.c        # ファイルを指定する
$ git add .              # 今いるフォルダ以下の変更を全部
$ git add -p             # 変更を1かたまりずつ確認しながら選ぶ（発展）
```

履歴（コミット）は**まだ増えていません**。

---

<!-- _class: section -->

<p class="num">02</p>

# git commit

写真を撮る

---

<p class="eyebrow">2. COMMIT</p>

## git commit

<p class="one">ステージに載っている内容で、新しいコミットを作る</p>

<div class="cols">
<div>

**実行前**

```mermaid
gitGraph BT:
  commit id: "作成"
  commit id: "Hello" tag: "HEAD → main"
```

</div>
<div>

**`git commit` の後**

```mermaid
gitGraph BT:
  commit id: "作成"
  commit id: "Hello"
  commit id: "第2回: 名前を表示" tag: "HEAD → main"
```

</div>
</div>

```bash
$ git commit -m "第2回: 名前を表示するように変更"
```

---

<p class="eyebrow">2. COMMIT</p>

## Git Graph ではこう見える

![コミット後の Git Graph](images/02-commit-after.png)

<p class="small">いちばん上に新しいコミットが増え、ブランチのラベルがそこへ移動しています。</p>

---

<p class="eyebrow">2. COMMIT</p>

## よいコミットメッセージ

<div class="cols">
<div>

**よい例**

```text
第2回: 名前を表示するように変更
第3回: 課題1の境界条件(n=0)を修正
第3回: 実験メモを追加
```

</div>
<div>

**よくない例**

```text
修正
あああ
とりあえず
```

</div>
</div>

- **何を・なぜ**変えたかが、1行で分かるように書く
- 番外編の「第◯回：内容」の形をそのまま使えば十分です
- 半年後の自分（や AI）が読んで分かるか、を基準にする

---

<!-- _class: section -->

<p class="num">02</p>

# git diff

何が変わったかを見る

---

<p class="eyebrow">2. DIFF</p>

## git diff

<p class="one">2つの場所のあいだで、何が違うかを行単位で見せる</p>

```bash
$ git diff
--- a/hello.c
+++ b/hello.c
@@ -1,6 +1,6 @@
 #include <stdio.h>
 
 int main(void) {
-    printf("Hello, World!\n");
+    printf("Hello, Kagawa!\n");
     return 0;
 }
```

`-` で始まる行が消した行、`+` で始まる行が足した行です。

---

<p class="eyebrow">2. DIFF</p>

## どこと、どこを比べる？

```mermaid
flowchart LR
  W["作業ツリー"] --- |"git diff"| S["ステージ"]
  S --- |"git diff --staged"| R[("最新のコミット<br/>HEAD")]
```

| コマンド | 比べるもの | いつ使う |
|---|---|---|
| `git diff` | 作業ツリー ⇔ ステージ | add する前に「何を変えたっけ？」 |
| `git diff --staged` | ステージ ⇔ HEAD | commit する前に「何が入る？」 |
| `git diff 2983f03 HEAD` | 2つのコミット | 「あの時から何が変わった？」 |

<p class="small">add した後に <code>git diff</code> が空になるのは、作業ツリーとステージが同じになったからです。</p>

---

<p class="eyebrow">2. DIFF</p>

## VS Code で差分を見る

![VS Code の差分表示](images/02-diff.png)

<p class="small">ソース管理でファイル名をクリックすると、左右に並べた差分が開きます。AI が書き換えたコードを確認するときにも、この画面を使います（→ 06）。</p>

---

<!-- _class: section -->

<p class="num">02</p>

# git log

履歴をたどる

---

<p class="eyebrow">2. LOG</p>

## git log

<p class="one">HEAD から親をたどって、コミットの一覧を表示する</p>

```bash
$ git log --oneline
5e6f7a8 (HEAD -> main) 第2回: 名前を表示するように変更
16c2e04 第1回: Hello World を追加
2983f03 第1回: 課題リポジトリを作成

$ git log --oneline --graph --all     # ブランチの枝分かれも見る
$ git log -p hello.c                  # hello.c の変更内容つきで見る
$ git log --since="2 weeks ago"       # 最近2週間だけ
```

<p class="small">番外編の「ログをそのままレポートに貼る」は、<code>git log --oneline</code> の出力を使うと見やすくなります。</p>

---

<p class="eyebrow">2. FLOW</p>

## 基本の流れ（まとめ）

```mermaid
flowchart LR
  E["ファイルを編集"] --> ST["git status<br/>（何が変わった？）"] --> D["git diff<br/>（中身は？）"] --> A["git add"] --> DS["git diff --staged<br/>（入れるものは？）"] --> C["git commit"] --> L["git log<br/>（記録された？）"]
```

1回の練習ごと・課題の区切りごとに、この流れを1周させましょう。

---

<p class="eyebrow">2. TRY</p>

<div class="try">

### やってみよう（practice/02-first-commit）

1. `hello.c` の `Hello, World!` を自分の名前に変える
2. `git status` → `git diff` で変更を確認する
3. `git add hello.c` → `git diff` と `git diff --staged` の違いを確かめる
4. `git commit -m "第2回: 名前を表示するように変更"`
5. `git log --oneline` と Git Graph で、コミットが3つになったことを確認する
6. `memo.txt` を新しく作って `git status` を見る（Untracked になる？）

</div>

---

<p class="eyebrow">2. SUMMARY</p>

## まとめ

| コマンド | ひとことで | 図で言うと |
|---|---|---|
| `git status` | 今の状態を見る | 3つの場所を見る（何も変えない） |
| `git add` | 写真に写すものを選ぶ | 作業ツリー → ステージ |
| `git commit` | 写真を撮る | ステージ → リポジトリ（ブランチが進む） |
| `git diff` | 違いを見る | 2つの場所を比べる |
| `git log` | 履歴を見る | HEAD から親をたどる |

次は「03 戻し方」です。間違えたときに、どの場所をどう戻すかを見ていきます。
