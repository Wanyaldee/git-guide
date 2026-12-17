---
marp: true
theme: kosen-guide
title: 07 活用：日記を Git で書く
category: 活用
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 07 活用：日記を Git で書く

<span class="badge">活用</span>

テキストで書けるものは、たいてい Git で管理できる

---


## なぜ日記を Git で？

- 毎日 `git commit` すると、**履歴がそのまま「いつ書いたか」の記録**になる
- 1日分が1ファイルなので、あとから探しやすい
- GitHub に push すれば、パソコンが壊れても消えない
- コードを書かない日でも Git の練習になる

<div class="note">日記は必ず Private リポジトリにします。人の名前や予定など、個人的なことを書くからです。</div>

---


## フォルダの形

<div class="cols">
<div>

```text
diary/
├── README.md
├── 2027-04-12.md
├── 2027-04-13.md
├── 2027-04-14.md
└── ...
```

</div>
<div>

- 1日1ファイル、名前は `YYYY-MM-DD.md`
- この形にすると、ファイル名の順に並べるだけで日付順になる
- 中身は Markdown（見出し・箇条書きが使える）

</div>
</div>

---


## 1日の流れ

<p class="one">書いて、add して、commit する。02 の基本の流れと同じ</p>

```bash
$ code diary/2027-04-12.md               # 今日の分を書く
$ git add diary/2027-04-12.md
$ git commit -m "日記: 2027-04-12"
$ git push                               # GitHub にも置いておく
```

<p class="small">書き足しただけの日も、1回コミットしておけば「その日に何を書いたか」が残ります。</p>

---


## 履歴で振り返る

```bash
$ git log --oneline                      # いつ書いたかの一覧
$ git log --since="1 week ago" --stat    # 最近1週間に書いたファイル
$ git log -p diary/2027-04-12.md         # その日の日記を、あとで直した跡まで見る
$ git grep "テスト"                       # 全部の日記から言葉を探す
```

- ファイル名の日付と、コミットの日時の両方が記録になります
- あとから書き直しても、元の文は履歴に残ります

---


## 続けるコツ

- 書けない日は1行でいい（「今日は疲れた」でもコミット）
- 決まった見出しを用意しておくと、書き始めやすい

```markdown
# 2027-04-12

## やったこと
- 演習の課題1を提出

## 思ったこと
- for 文の範囲で 30 分迷った。<= と < に注意

## 明日やること
- 課題2を読む
```

---


<div class="try">

### やってみよう

1. `gh repo create diary --private --clone` で日記用のリポジトリを作り、`cd diary` する
2. `diary/` フォルダと今日の日付のファイルを作り、3行書く
3. `git add` → `git commit -m "日記: <今日の日付>"` → `git push`
4. 1週間続けたら、`git log --oneline` で並んだ履歴を見る

</div>

---


## まとめ

- 1日1ファイル（`YYYY-MM-DD.md`）、1日1コミット
- 履歴が「いつ書いたか」の記録になる
- `git log` と `git grep` で振り返る
- **必ず Private リポジトリで**

次は「08 活用：ES を Git で管理する」です。
