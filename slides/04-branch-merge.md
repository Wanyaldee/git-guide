---
marp: true
theme: kosen-guide
title: 04 ブランチとマージ：branch・switch・merge・コンフリクト
category: 発展
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 04 ブランチとマージ：branch・switch・merge・コンフリクト

<span class="badge">発展</span>

練習用ブランチ：practice/04-conflict・practice/04-conflict-feature

---


## なぜブランチを使うの？

- 動いている状態（`main`）を壊さずに、**別の流れで試せる**
- うまくいったら**合流（マージ）**、だめなら**ブランチごと捨てる**
- チーム開発でも AI との開発でも、「試すときはブランチ」が基本になります

<p class="small">01 で見たとおり、ブランチはコミットに貼った付箋です。作ってもファイルはコピーされず、一瞬で作れます。</p>

---


## この章の準備

<div class="cols">
<div>

```bash
$ cd ~
$ git clone -b practice/04-conflict \
    --single-branch \
    https://github.com/Wanyaldee/git-guide.git \
    practice-04
$ cd practice-04
$ git fetch origin \
    practice/04-conflict-feature:feature
$ git branch -m main
$ code .
```

</div>
<div>

**スタート時点の状態**

```mermaid
gitGraph BT:
  commit id: "Hello"
  commit id: "名前を表示"
  branch feature
  commit id: "高松に変更"
  checkout main
  commit id: "香川高専に変更 ← HEAD"
```

</div>
</div>

---

<!-- _class: section -->
<!-- header: "branch と switch" -->


# branch と switch

付箋を作る・乗り換える

---


## git branch と git switch

<p class="one">branch で付箋を作り、switch でその付箋に乗り換える</p>

<div class="cols">
<div>

**`git switch -c try` の後**

```mermaid
gitGraph BT:
  commit id: "Hello"
  commit id: "名前を表示"
  branch try
```

</div>
<div>

```bash
$ git branch          # 一覧（* が今いるブランチ）
$ git switch -c try   # 作って、すぐ乗り換える
$ git switch main     # main に戻る
```

main と try が同じコミットを指しています。HEAD は try に乗り換わりました。

</div>
</div>

---


## ブランチでコミットすると

<p class="one">今いるブランチの付箋だけが進む。main はそのまま</p>

<div class="cols">
<div>

```mermaid
gitGraph BT:
  commit id: "Hello"
  commit id: "名前を表示"
  branch try
  commit id: "試し1"
  commit id: "試し2 ← HEAD"
```

</div>
<div>

- `try` で何をしても、`main` の付箋は「名前を表示」を指したまま
- `git switch main` すると、作業ツリーも main の状態に戻る
- 試しが失敗したら `git branch -D try` で捨てる

</div>
</div>

---

<!-- _class: section -->
<!-- header: "git merge" -->


# git merge

2つの流れを合流させる

---


## fast-forward とマージコミット

<div class="cols">
<div>

**main が進んでいないとき**

```mermaid
gitGraph BT:
  commit id: "名前を表示"
  commit id: "試し1"
  commit id: "試し2 ← HEAD"
```

付箋を前に動かすだけ（fast-forward）。新しいコミットはできません。

</div>
<div>

**両方が進んでいるとき**

```mermaid
gitGraph BT:
  commit id: "名前を表示"
  branch try
  commit id: "試し1"
  checkout main
  commit id: "README 修正"
  merge try id: "マージ ← HEAD"
```

2つの親を持つマージコミットができます。

</div>
</div>

---


## git merge の使い方

<p class="one">取り込む側のブランチにいて、取り込みたいブランチを指定する</p>

```bash
$ git switch main          # 取り込む側（合流先）に移る
$ git merge try            # try の変更を main に取り込む
$ git branch -d try        # 使い終わった付箋を消す（コミットは残る）
```

- 違うファイル、同じファイルの違う場所の変更なら、Git が自動で合わせます
- **同じ行**を両方で変えていると、Git はどちらを使うか決められません。これがコンフリクトです

---

<!-- _class: section -->
<!-- header: "コンフリクト" -->


# コンフリクト

同じ行の変更がぶつかったとき

---


## コンフリクトが起きると

```text
$ git merge feature
Auto-merging hello.c
CONFLICT (content): Merge conflict in hello.c
Automatic merge failed; fix conflicts and then commit the result.
```

```c
<<<<<<< HEAD
    printf("Hello, Kagawa College!\n");
=======
    printf("Hello, Takamatsu!\n");
>>>>>>> feature
```

<p class="small"><code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> から <code>=======</code> までが今いるブランチ（main）、そこから <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature</code> までが取り込もうとしたブランチの内容です。</p>

---


## コンフリクトの直し方

<p class="one">最終的に残したい形に書き直して、add して commit する</p>

1. `git status` で、コンフリクトしているファイル（both modified）を確かめる
2. ファイルを開き、`<<<<<<<`・`=======`・`>>>>>>>` の行を消して、残したい内容にする
3. `git add hello.c` で「直した」と Git に伝える
4. `git commit` でマージコミットを作る

```bash
$ git merge --abort        # 途中でやめて、マージ前に戻したいとき
```

---


## VS Code でコンフリクトを直す

![VS Code のコンフリクト表示](images/04-conflict-vscode.png)

<p class="small">「Accept Current（今のブランチ）」「Accept Incoming（取り込む側）」「Accept Both（両方）」を押すと、マーカーの行も一緒に消えます。</p>

---


<div class="try">

### やってみよう（practice/04-conflict）

1. Git Graph で、`main` と `feature` が分かれているのを確かめる
2. `git merge feature` を実行して、コンフリクトを起こす
3. `hello.c` を開き、あいさつを1行にまとめてマーカーを消す
4. `git add hello.c` → `git commit` でマージを終える
5. Git Graph で、2本の線が合流したのを確かめる
6. `git switch -c try` で新しいブランチを作り、コミットしてから main にマージする（fast-forward になる？）

</div>

---


## まとめ

| コマンド | ひとことで |
|---|---|
| `git switch -c <名前>` | ブランチを作って乗り換える |
| `git switch <名前>` | ブランチを乗り換える |
| `git merge <名前>` | 今のブランチに取り込む |
| `git merge --abort` | マージをやめて元に戻す |
| `git branch -d <名前>` | 使い終わったブランチを消す |

次は「06 AI 時代の Git」です。AI にコードを書いてもらうときの Git の使い方を見ていきます。
