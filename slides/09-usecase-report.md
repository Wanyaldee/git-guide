---
marp: true
theme: kosen-guide
title: 09 活用：レポートを Git で書く
category: 活用
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 09 活用：レポートを Git で書く

<span class="badge">活用</span>

実験レポート・課題レポート・卒業論文まで

---


## レポートを Git で書くと

- 書き直しても、前の版がすべて残る（「消した段落を戻したい」ができる）
- 実験のコードとデータとレポートを、**1つのリポジトリ**で管理できる
- コミットの履歴が、そのまま**作業の記録**になる
- 卒業論文のように長く書くものほど効いてくる

---


## Word（docx）だと差分が見えない

```text
$ git diff report.docx
diff --git a/report.docx b/report.docx
Binary files a/report.docx and b/report.docx differ
```

- docx の中身は、XML などをまとめて圧縮したファイル（バイナリ）です
- Git は「変わった」ことは分かっても、**どこがどう変わったかを表示できません**
- 保存はできるので、バックアップとしては使えます

---


## Markdown か LaTeX で書く

<div class="cols">
<div>

**Markdown**（短いレポート）

```markdown
# 実験1 オームの法則

## 目的
抵抗に流れる電流と電圧の関係を調べる。

## 結果
| 電圧 [V] | 電流 [mA] |
|---|---|
| 1.0 | 9.8 |
```

</div>
<div>

**LaTeX**（数式が多い・卒業論文）

```latex
\section{目的}
抵抗に流れる電流と電圧の
関係を調べる。
\begin{equation}
  V = RI
\end{equation}
```

</div>
</div>

<p class="small">どちらもテキストなので、git diff で1行ずつ変化が見えます。提出時に PDF に変換します。</p>

---


## 1文ごとに改行するとよい

<p class="one">Git の差分は行ごと。1行に1文にすると、どの文を直したかがすぐ分かる</p>

<div class="cols">
<div>

**1段落を1行で書くと**

```text
- 抵抗に流れる電流を測定した。結果は表1の
  とおりである。誤差は約2%であった。
+ 抵抗に流れる電流を測定した。結果は表1の
  とおりである。誤差は約3%であった。
```

</div>
<div>

**1文ごとに改行すると**

```text
  抵抗に流れる電流を測定した。
  結果は表1のとおりである。
- 誤差は約2%であった。
+ 誤差は約3%であった。
```

</div>
</div>

<p class="small">段落を分けるのは空行なので、段落の途中で改行しても段落は分かれません（Markdown では文の間に小さな空白が入ることがあります）。</p>

---


## コミットログを実験記録にする

```bash
$ git log --oneline
9c1e2f0 考察: 誤差の原因として接触抵抗を追記
51a7d3b 結果: 2回目の測定データを追加
0e8b4a2 実験1: 測定プログラムを作成
```

- 「いつ・何をしたか」が日時つきで残ります
- 測定プログラムとデータも同じリポジトリに入れると、**どの版のプログラムで測ったか**まで分かります
- `git log --oneline` の出力は、作業の経過としてレポートに貼れます

---


## リポジトリの形（例）

```text
report-exp1/
├── report.md          # レポート本文
├── figures/           # グラフ（.png は差分が見えないので、作るプログラムも入れる）
├── data/
│   └── measure.csv    # 測定データ（テキストなので差分が見える）
├── src/
│   └── plot.py        # データからグラフを作るプログラム
└── .gitignore         # 変換した PDF など、作り直せるものは入れない
```

---


<div class="try">

### やってみよう

1. `gh repo create report-exp1 --private --clone` でリポジトリを作り、`cd report-exp1` する
2. `report.md` に「目的」「方法」を、1文ごとに改行して書いてコミットする
3. 1文だけ書き換えて `git diff` を見る（どの文が変わったか分かる？）
4. `git log --oneline` で、作業の記録が並んでいるのを見る

</div>

---


## まとめ

- Word（docx）は差分が見えない。**Markdown か LaTeX**で書く
- **1文ごとに改行**すると、差分が読みやすい
- コード・データ・レポートを**1つのリポジトリ**に
- コミットログが**実験の記録**になる

次は「10 活用：Issue でタスクを管理する」です。
