# Gitの使い方【詳細編】

コマンドを打つと履歴がどう変わるのかを、図と Git Graph で確かめながら学ぶスライド集です。
香川高専の演習（WSL（Ubuntu）＋ VS Code ＋ Git Graph）を前提にしています。

**サイト：https://wanyaldee.github.io/git-guide/**

各スライドは、サイトからブラウザで見るか、PDF でダウンロードできます。

## 内容

| 区分 | スライド |
|---|---|
| 必修 | 00 はじめに / 01 Git の仕組み / 02 基本コマンド / 03 戻し方 / 05 GitHub と連携する |
| 発展 | 04 ブランチとマージ / 06 AI 時代の Git |
| 活用 | 07 日記 / 08 ES / 09 レポート / 10 Issue でのタスク管理 / 11 技術ブログ（Zenn・Qiita） |
| 付録 | 99 早見表とよくあるエラー |

## 練習用ブランチの使い方

スライドの「やってみよう」で使う状態を、`practice/…` ブランチとして用意しています。
各ブランチは、練習に必要な履歴だけが入った独立したブランチです。

```bash
git clone -b practice/02-first-commit --single-branch \
    https://github.com/Wanyaldee/git-guide.git practice-02
cd practice-02
code .
```

| ブランチ | 使う章 |
|---|---|
| `practice/02-first-commit` | 01・02 |
| `practice/03-undo` | 03・05 |
| `practice/04-conflict`・`practice/04-conflict-feature` | 04 |

失敗しても、フォルダを消してもう一度 clone すれば最初からやり直せます。

## このリポジトリへの push について

このリポジトリの `main` と練習用ブランチには、作者以外は push もマージもできません。
練習や改造は、**自分のリポジトリ**でやってください（手順は「05 GitHub と連携する」）。

誤字や間違いの報告は、Issue か Pull Request で歓迎します。マージするかどうかは作者が判断します。

## ライセンス

- スライドの本文・図：[CC BY 4.0](LICENSE-CONTENT)
- コード（ビルドスクリプト・サイト）：[MIT](LICENSE)

## 手元でビルドする（メンテナンス用）

```bash
npm ci
npm run dev      # 開発用サーバー（スライドは public/slides に作ったものを表示）
npm run build    # スライドの検査 → HTML・PDF の生成 → サイトのビルド
npm test
```

ブランチ保護や練習用ブランチの作り方は [docs/maintainers.md](docs/maintainers.md) にあります。

---

NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada
