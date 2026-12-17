import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vite-plus/test";
import {
  FOOTER,
  checkDeck,
  checkScreenshotList,
  loadPracticeNames,
} from "./check-slides.mjs";

const front = (over: Record<string, string> = {}) => {
  const fm: Record<string, string> = {
    marp: "true",
    theme: "kosen-guide",
    title: "テスト",
    category: "必修",
    footer: `"${FOOTER}"`,
    ...over,
  };
  const lines = Object.entries(fm)
    .filter(([, v]) => v !== "")
    .map(([k, v]) => `${k}: ${v}`);
  return `---\n${lines.join("\n")}\n---\n`;
};

const dir = mkdtempSync(join(tmpdir(), "deck-"));
const deckPath = join(dir, "00-test.md");
const none = new Set<string>();

describe("checkDeck", () => {
  it("正しいデッキはエラーなし", () => {
    expect(checkDeck(deckPath, front() + "# 本文\n", none).errors).toEqual([]);
  });

  it("marp: true がないとエラー", () => {
    const r = checkDeck(deckPath, front({ marp: "" }), none);
    expect(r.errors).toContain("marp: true がありません");
  });

  it("テーマが kosen-guide 以外だとエラー", () => {
    const r = checkDeck(deckPath, front({ theme: "default" }), none);
    expect(r.errors.some((e) => e.includes("theme"))).toBe(true);
  });

  it("フッターが完全一致しないとエラー", () => {
    const r = checkDeck(deckPath, front({ footer: '"Koya Okada"' }), none);
    expect(r.errors.some((e) => e.includes("footer"))).toBe(true);
  });

  it("category が4区分以外だとエラー", () => {
    const r = checkDeck(deckPath, front({ category: "応用" }), none);
    expect(r.errors.some((e) => e.includes("category"))).toBe(true);
  });

  it("未定義の練習ブランチを参照するとエラー", () => {
    const src = front() + "git switch practice/04-conflict\n";
    expect(checkDeck(deckPath, src, none).errors).toContain(
      "未定義の練習ブランチ: practice/04-conflict",
    );
    const ok = new Set(["practice/04-conflict"]);
    expect(checkDeck(deckPath, src, ok).errors).toEqual([]);
  });

  it.each(["***REMOVED***", "***REMOVED***", "***REMOVED***", "taro.yamada@gmail.com", "a@icloud.com"])(
    "実データらしき文字列 %s はエラー",
    (word) => {
      const r = checkDeck(deckPath, front() + `本文 ${word}\n`, none);
      expect(r.errors.some((e) => e.startsWith("実データ禁止"))).toBe(true);
    },
  );

  it("example.invalid のような架空アドレスは許可", () => {
    const r = checkDeck(deckPath, front() + "guide@example.invalid\n", none);
    expect(r.errors).toEqual([]);
  });

  it("存在しない画像の参照はエラー、存在すればOK", () => {
    mkdirSync(join(dir, "images"), { recursive: true });
    writeFileSync(join(dir, "images", "ok.png"), "");
    const bad = checkDeck(deckPath, front() + "![w:600](images/x.png)\n", none);
    expect(bad.errors).toContain("画像がありません: images/x.png");
    const good = checkDeck(deckPath, front() + "![](images/ok.png)\n", none);
    expect(good.errors).toEqual([]);
  });
});

describe("checkDeck: 太字の崩れ", () => {
  it("全角カッコで終わる太字の直後に文字が続くとエラー", () => {
    const r = checkDeck(deckPath, front() + "各コミットは**1つ前（親）**を覚えている\n", none);
    expect(r.errors.some((e) => e.startsWith("太字が崩れます"))).toBe(true);
  });

  it("全角カッコで終わる太字でも、後ろが空白や句読点なら OK", () => {
    const r = checkDeck(deckPath, front() + "**ID（ハッシュ）** が付く。**写真（全体）**。\n", none);
    expect(r.errors).toEqual([]);
  });
});

describe("checkScreenshotList", () => {
  it("未完了の項目を警告として返す", () => {
    const w = checkScreenshotList("- [x] 撮影済み\n- [ ] 02-basic: add前後\n");
    expect(w).toEqual(["スクショ未差し替え: 02-basic: add前後"]);
  });
});

describe("loadPracticeNames", () => {
  it("<name>.sh と # also: を拾い、lib.sh と _ 始まりは除く", () => {
    const p = mkdtempSync(join(tmpdir(), "practice-"));
    writeFileSync(join(p, "lib.sh"), "");
    writeFileSync(join(p, "_tmp.sh"), "");
    writeFileSync(join(p, "02-first-commit.sh"), "#!/bin/bash\n");
    writeFileSync(
      join(p, "04-conflict.sh"),
      "#!/bin/bash\n# also: practice/04-conflict-feature\n",
    );
    expect([...loadPracticeNames(p)].sort()).toEqual([
      "practice/02-first-commit",
      "practice/04-conflict",
      "practice/04-conflict-feature",
    ]);
  });
});
