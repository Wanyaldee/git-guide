---
marp: true
theme: kosen-guide
title: 99 早見表とよくあるエラー
category: 付録
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 99 早見表とよくあるエラー

<span class="badge">付録</span>

困ったときに引くページ

---

<!-- _class: section -->
<!-- header: "コマンド早見表" -->


# コマンド早見表

各章で出てきたコマンドのまとめ

---


## 始める・見る

| コマンド | 意味 | 章 |
|---|---|---|
| `git init` | 今のフォルダをリポジトリにする | 00 |
| `git clone <URL>` | リモートを丸ごとコピーする | 05 |
| `git status` | 今の状態を見る（何も変えない） | 02 |
| `git diff` | 作業ツリーとステージの違い | 02 |
| `git diff --staged` | ステージと最新コミットの違い | 02 |
| `git log --oneline` | 履歴を1行ずつ見る | 02 |
| `git reflog` | HEAD が指したコミットの記録 | 03 |

---


## 記録する・戻す

| コマンド | 意味 | 章 |
|---|---|---|
| `git add <ファイル>` | ステージに載せる | 02 |
| `git commit -m "<メッセージ>"` | コミットを作る | 02 |
| `git restore <ファイル>` | 作業ツリーの編集を捨てる | 03 |
| `git restore --staged <ファイル>` | add を取り消す | 03 |
| `git revert <ID>` | コミットを打ち消すコミットを作る | 03 |
| `git reset <ID>` | ブランチを指定のコミットまで戻す | 03 |
| `git reset --hard <ID>` | 作業ツリーまで丸ごと戻す（注意） | 03 |

---


## ブランチ・リモート・GitHub

| コマンド | 意味 | 章 |
|---|---|---|
| `git switch -c <名前>` | ブランチを作って乗り換える | 04 |
| `git merge <名前>` | 今のブランチに取り込む | 04 |
| `git branch -d <名前>` | ブランチを消す | 04 |
| `git remote -v` / `set-url` | リモートを見る・付け替える | 05 |
| `git push` / `git pull` | 送る・もらう | 05 |
| `gh repo create <名前> --private` | Private リポジトリを作る | 05 |
| `gh issue list` / `gh pr create` | Issue を見る・PR を作る | 06・10 |

---

<!-- _class: section -->
<!-- header: "よくあるエラー" -->


# よくあるエラー

メッセージの読み方と直し方

---


## リポジトリと設定のエラー

```text
fatal: not a git repository (or any of the parent directories): .git
```

リポジトリの外にいます。`cd` でリポジトリのフォルダに移るか、新しく始めるなら `git init` します。

```text
Author identity unknown
*** Please tell me who you are.
```

名前とメールアドレスが未設定です。`git config --global user.name` と `user.email` を設定します（→ 00）。

---


## push のエラー

```text
error: src refspec main does not match any
```

まだコミットが1つもないか、ブランチ名が `master` です。`git log` と `git branch` で確かめます（→ 00）。

```text
! [rejected]        main -> main (fetch first)
```

GitHub 側に手元にないコミットがあります。先に `git pull` してから `git push` します。

---


## 権限とブランチのエラー

```text
remote: Permission to Wanyaldee/git-guide.git denied to <ユーザー名>.
fatal: ... The requested URL returned error: 403
```

書き込めないリポジトリに push しています。自分のリポジトリに付け替えます（→ 05）。

```text
You are in 'detached HEAD' state.
```

ブランチではなくコミットを直接指しています。戻るなら `git switch main`、ここから続けるなら `git switch -c <名前>` します。

---


## 作業中の変更があるときのエラー

```text
error: Your local changes to the following files would be overwritten by checkout:
        hello.c
```

コミットしていない編集が消えてしまうので止められました。先に `git commit` するか、いらない編集なら `git restore hello.c` します（→ 03）。

```text
CONFLICT (content): Merge conflict in hello.c
```

同じ行が両方で変わっています。マーカーを消して直し、`git add` → `git commit` します。やめるなら `git merge --abort`（→ 04）。

---


## pull のエラー

```text
hint: You have divergent branches and need to specify how to reconcile them.
fatal: Need to specify how to reconcile divergent branches.
```

手元と GitHub の両方に、相手にないコミットがあります。この章までのやり方（マージ）で合わせるなら、次のように打ちます。

```bash
$ git pull --no-rebase
$ git config --global pull.rebase false     # 次からはこのやり方にする
```

---


## 困ったときの順番

1. **`git status` を打つ**（今どの状態か、次に何を打てばいいか書いてある）
2. エラーメッセージの**最初の1行**を読む（`fatal:` `error:` のあと）
3. このページで探す
4. それでも分からなければ、**消したり作り直したりする前に**、`git status` と `git log --oneline` の結果を添えて人に聞く

<p class="small">コミット済みのものは、ほとんどの場合 reflog で取り戻せます（→ 03）。焦って <code>--hard</code> や削除をしないこと。</p>
