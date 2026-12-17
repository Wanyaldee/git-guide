import { describe, expect, it } from "vite-plus/test";
import { buildManifest } from "./build-slides.mjs";

const decks = [
  { id: "01-mental-model", title: "仕組み", category: "必修" },
  { id: "00-setup", title: "はじめに", category: "必修" },
];

describe("buildManifest", () => {
  it("base path から始まる HTML/PDF のリンクを作る", () => {
    const [first] = buildManifest(decks, "/git-guide/");
    expect(first).toEqual({
      id: "00-setup",
      title: "はじめに",
      category: "必修",
      html: "/git-guide/slides/00-setup.html",
      pdf: "/git-guide/slides/00-setup.pdf",
    });
  });

  it("ファイル名（id）の順に並べる", () => {
    expect(buildManifest(decks, "/git-guide/").map((d) => d.id)).toEqual([
      "00-setup",
      "01-mental-model",
    ]);
  });

  it("base の末尾スラッシュの有無で結果が変わらない", () => {
    expect(buildManifest(decks, "/git-guide")).toEqual(buildManifest(decks, "/git-guide/"));
  });
});
