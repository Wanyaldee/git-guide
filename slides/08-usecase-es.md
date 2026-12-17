---
marp: true
theme: kosen-guide
title: 08 活用：ES（エントリーシート）を Git で管理する
category: 活用
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 08 活用：ES（エントリーシート）を Git で管理する

<span class="badge">活用</span>

推敲の跡と、どこに何を出したかを残す

---


## ES で困ること

- 何社も書くうちに、**どの会社にどの文を出したか**分からなくなる
- 推敲して前の言い回しの方がよかったと思っても、**もう残っていない**
- 「自己PR_最終_本当に最終.docx」のようなファイルが増える

<p class="one">Git なら、ファイルは1つのまま、推敲の跡と提出した版が全部残る</p>

<div class="note">ES は個人情報のかたまりです。リポジトリは必ず Private にします。</div>

---


## フォルダの形

<div class="cols">
<div>

```text
es/
├── common/
│   ├── self-pr.md        # 自己PRの原本
│   └── gakuchika.md      # 学生時代に力を入れたこと
├── maru-maru/            # 〇〇株式会社
│   ├── self-pr.md
│   └── motivation.md     # 志望動機
└── sankaku/              # △△株式会社
    └── self-pr.md
```

</div>
<div>

- `common/` に原本を置き、会社ごとのフォルダにコピーして直す
- 原本をよくしたら、各社の版にも反映しやすい
- Markdown なら文字数も数えやすい

</div>
</div>

---


## 推敲するたびにコミット

```bash
$ git add es/maru-maru/self-pr.md
$ git commit -m "〇〇: 自己PR の具体例を演習の話に差し替え"
```

- メッセージに「何を・なぜ直したか」を書くと、あとで推敲の理由が分かる
- 面接の前に `git log -p es/maru-maru/` を見ると、何を書いて出したか思い出せる

---


## 文章の差分は --word-diff で見る

<p class="one">ふつうの git diff は行ごと。文章は単語や文字ごとに見たほうが分かりやすい</p>

```bash
$ git diff --word-diff=color --word-diff-regex=. es/maru-maru/self-pr.md
```

```text
私は学生時代、プログラミング演習で{+5人+}チームの[-まとめ役-]{+リーダー+}を務めました。
```

<p class="small">日本語は単語の間に空白がないので、<code>--word-diff-regex=.</code>（1文字ずつ比べる）をつけます。<code>[-…-]</code> が消した文字、<code>{+…+}</code> が足した文字です（<code>--word-diff=plain</code> のときの表示）。</p>

---


## 原本と各社の版を比べる

<p class="one">--no-index をつけると、どの2つのファイルでも比べられる</p>

```bash
$ git diff --no-index --word-diff=color --word-diff-regex=. \
    es/common/self-pr.md es/maru-maru/self-pr.md
```

- 会社に合わせて、原本のどこを変えたかが一目で分かる
- 原本を直したときに、各社の版で直し忘れている所を探せる

---


## 提出した版にタグをつける

<p class="one">タグは、動かない付箋。「この版を出した」という印にする</p>

```bash
$ git tag maru-maru-es-submitted          # 今のコミットに印をつける
$ git tag                                 # 印の一覧
$ git show maru-maru-es-submitted:es/maru-maru/self-pr.md   # 出した版を読む
```

<p class="small">提出後に文を直しても、タグをつけたコミットを見れば、実際に出した文がそのまま読めます。</p>

---


<div class="try">

### やってみよう

1. `gh repo create es --private --clone` で ES 用のリポジトリを作り、`cd es` する
2. `common/self-pr.md` に自己PRを書いてコミットする
3. 架空の会社フォルダにコピーして一部を書き換え、コミットする
4. `git diff --no-index --word-diff=color --word-diff-regex=.` で原本と比べる
5. `git tag` で「提出した版」の印をつけてみる

</div>

---


## まとめ

| やりたいこと | コマンド |
|---|---|
| 推敲の跡を残す | `git commit -m "何を・なぜ直したか"` |
| 文字単位で差分を見る | `git diff --word-diff=color --word-diff-regex=.` |
| 原本と各社の版を比べる | `git diff --no-index …` |
| 提出した版に印をつける | `git tag <名前>` |

**必ず Private リポジトリで。** 次は「09 活用：レポートを Git で書く」です。
