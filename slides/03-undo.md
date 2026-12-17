---
marp: true
theme: kosen-guide
title: 03 戻し方：restore・revert・reset・reflog
category: 必修
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 03 戻し方：restore・revert・reset・reflog

<span class="badge">必修</span>

練習用ブランチ：practice/03-undo

---


## 間違えたとき、まず考えること

<p class="one">「どの場所の、何を戻したいか」で使うコマンドが決まる</p>

| やりたいこと | 戻す場所 | コマンド |
|---|---|---|
| 編集をなかったことにしたい | 作業ツリー | `git restore <ファイル>` |
| add を取り消したい | ステージ | `git restore --staged <ファイル>` |
| コミットを打ち消したい（push 済み） | リポジトリ | `git revert <ID>` |
| コミットをなかったことにしたい（push 前） | リポジトリ | `git reset <ID>` |
| 消したはずのコミットを取り戻したい | — | `git reflog` |

---


## この章の準備

<div class="cols">
<div>

```bash
$ cd ~
$ git clone -b practice/03-undo \
    --single-branch \
    https://github.com/Wanyaldee/git-guide.git \
    practice-03
$ cd practice-03 && code .
```

</div>
<div>

**スタート時点の状態**

```mermaid
gitGraph BT:
  commit id: "Hello"
  commit id: "名前を表示"
  commit id: "合計を計算 ← HEAD"
```

</div>
</div>

<p class="small">最後のコミット「第3回: 点数の合計を計算」にはバグがあります（配列の外を読んでいる）。これを戻していきます。</p>

---

<!-- _class: section -->
<!-- header: "git restore" -->


# git restore

コミットする前の変更を戻す

---


## git restore（作業ツリー）

<p class="one">編集した内容を捨てて、ステージ（なければ最新のコミット）の状態に戻す</p>

<div class="cols">
<div>

**実行前**

| 作業ツリー | ステージ |
|---|---|
| hello.c（変更） | — |

</div>
<div>

**`git restore hello.c` の後**

| 作業ツリー | ステージ |
|---|---|
| — | — |

</div>
</div>

```bash
$ git restore hello.c     # hello.c の編集を捨てる
$ git restore .           # 今いるフォルダ以下の編集を全部捨てる
```

<div class="note">捨てた編集は Git に記録されていないので、取り戻せません。</div>

---


## git restore --staged（ステージ）

<p class="one">add を取り消す。編集した内容は作業ツリーに残る</p>

<div class="cols">
<div>

**実行前**

| 作業ツリー | ステージ |
|---|---|
| — | hello.c（変更） |

</div>
<div>

**`git restore --staged hello.c` の後**

| 作業ツリー | ステージ |
|---|---|
| hello.c（変更） | — |

</div>
</div>

```bash
$ git restore --staged hello.c
```

`git status` にも、この2つのコマンドが案内として出てきます。

---

<!-- _class: section -->
<!-- header: "git revert" -->


# git revert

コミットを打ち消すコミットを作る

---


## git revert

<p class="one">指定したコミットと逆の変更を、新しいコミットとして足す</p>

<div class="cols">
<div>

**実行前**

```mermaid
gitGraph BT:
  commit id: "名前を表示"
  commit id: "合計を計算 ← HEAD"
```

</div>
<div>

**`git revert 4e302d7` の後**

```mermaid
gitGraph BT:
  commit id: "名前を表示"
  commit id: "合計を計算"
  commit id: "Revert 合計を計算 ← HEAD" type: REVERSE
```

</div>
</div>

```bash
$ git revert 4e302d7      # エディタが開くので、そのまま保存して閉じる
```

---


## revert は履歴を書き換えない

- バグ入りのコミットは**履歴に残ったまま**、その後ろに「打ち消し」が増えます
- 履歴を消さないので、**push 済みのコミット**を戻すときはこちらを使います
- 「いつ・何を・なぜ戻したか」も履歴に残ります

```bash
$ git log --oneline
9f3e1a2 (HEAD -> main) Revert "第3回: 点数の合計を計算"
4e302d7 第3回: 点数の合計を計算
68ab596 第2回: 名前を表示するように変更
```

<p class="small">※ 新しくできるコミットの ID（ここでは 9f3e1a2）は、人によって違います。</p>

---


## Git Graph ではこう見える

![revert 後の Git Graph](images/03-revert-after.png)

<p class="small">いちばん上に「Revert …」のコミットが増えています。元のコミットは消えていません。</p>

---

<!-- _class: section -->
<!-- header: "git reset" -->


# git reset

ブランチの付箋を前のコミットに戻す

---


## git reset

<p class="one">ブランチの付箋を、指定したコミットまで動かす</p>

<div class="cols">
<div>

**実行前**

```mermaid
gitGraph BT:
  commit id: "Hello"
  commit id: "名前を表示"
  commit id: "合計を計算 ← HEAD"
```

</div>
<div>

**`git reset HEAD~1` の後**

```mermaid
gitGraph BT:
  commit id: "Hello"
  commit id: "名前を表示 ← HEAD"
```

</div>
</div>

<p class="small"><code>HEAD~1</code> は「HEAD の1つ前（親）」という意味です。コミット ID を書いても同じです。</p>

---


## soft・mixed・hard の違い

<p class="one">付箋を動かしたあと、ステージと作業ツリーをどこまで戻すか</p>

| オプション | ブランチ（付箋） | ステージ | 作業ツリー |
|---|---|---|---|
| `--soft` | 戻る | そのまま | そのまま |
| `--mixed`（何もつけないとき） | 戻る | 戻る | そのまま |
| `--hard` | 戻る | 戻る | **戻る（編集が消える）** |

- `--soft`：コミットだけやり直したい（メッセージを直したい）
- `--mixed`：add からやり直したい
- `--hard`：その時点の状態に丸ごと戻したい

---


## reset --hard は慎重に

<div class="note">--hard は、まだコミットしていない編集も一緒に消します。消えた編集は Git でも取り戻せません。</div>

- 実行前に `git status` で、残したい編集がないか確かめる
- push 済みのコミットを reset で消すと、ほかの人や GitHub の履歴と食い違います。**push 済みなら revert**
- コミット済みのものなら、次の reflog で取り戻せます

```bash
$ git status              # 編集が残っていないか確認
$ git reset --hard HEAD~1
```

---

<!-- _class: section -->
<!-- header: "git reflog" -->


# git reflog

消したはずのコミットを探す

---


## git reflog

<p class="one">HEAD がこれまでに指したコミットを、新しい順に一覧にする</p>

```bash
$ git reflog
68ab596 (HEAD -> main) HEAD@{0}: reset: moving to HEAD~1
4e302d7 HEAD@{1}: clone: from https://github.com/Wanyaldee/git-guide.git
```

reset で付箋から外れた `4e302d7` も、ここに残っています。

```bash
$ git reset --hard 4e302d7          # 付箋をそのコミットに戻す
$ git switch -c rescue 4e302d7      # または、新しいブランチで拾う
```

<p class="small">reflog は自分のパソコンの中だけの記録です。しばらくたつと消えます（消えたコミットの記録は既定で30日）。</p>

---


<div class="try">

### やってみよう（practice/03-undo）

1. `hello.c` を適当に書き換え、`git restore hello.c` で元に戻す
2. もう一度書き換えて `git add`、`git restore --staged` でステージから下ろす
3. `git revert 4e302d7` でバグ入りのコミットを打ち消し、Git Graph で確かめる
4. `git reset --hard HEAD~1` で revert のコミットを消す
5. `git reset --hard HEAD~1` をもう一度。`sum.c` が消えたのを確かめる
6. `git reflog` で `4e302d7` を探し、`git reset --hard 4e302d7` で取り戻す

</div>

---


## まとめ

| 戻したいもの | コマンド | 履歴 |
|---|---|---|
| 作業ツリーの編集 | `git restore <ファイル>` | 変わらない（編集は消える） |
| ステージ（add） | `git restore --staged <ファイル>` | 変わらない |
| push 済みのコミット | `git revert <ID>` | 打ち消しのコミットが増える |
| push 前のコミット | `git reset <ID>` | 付箋が戻る |
| 消したコミット | `git reflog` → `git reset --hard <ID>` | 付箋が戻る |

次は「05 GitHub と連携する」です。自分の Private リポジトリに push して、別の場所と履歴を共有します。
