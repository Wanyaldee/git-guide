---
marp: true
theme: kosen-guide
title: 00 はじめに：番外編の続きと Git Graph
category: 必修
paginate: true
footer: "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada"
---

<!-- _class: title -->

# Gitの使い方【詳細編】
## 00 はじめに：番外編の続きと Git Graph

<span class="badge">必修</span>

対象環境：WSL（Ubuntu）上での操作を想定しています

---

<!-- _class: section -->

<p class="num">01</p>

# 仕組みを知ろう

コマンドの前に、Git が何を記録しているかを押さえる

---

<p class="eyebrow">1. MODEL</p>

## 3つの場所

```mermaid
flowchart LR
  W[作業ツリー] -- git add --> S[ステージ] -- git commit --> R[(リポジトリ)]
```

```bash
$ git commit -m "第2回: C言語課題"
```
