import { describe, expect, it } from "vite-plus/test";
import { groupDecks, splitTitle } from "./decks.ts";

const d = (id: string, category: string) => ({
  id,
  title: id,
  category,
  html: `/git-guide/slides/${id}.html`,
  pdf: `/git-guide/slides/${id}.pdf`,
});

describe("groupDecks", () => {
  it("必修→発展→活用→付録の順に、空の区分は省いてまとめる", () => {
    const groups = groupDecks([d("99-cheatsheet", "付録"), d("00-setup", "必修"), d("02-basic", "必修")]);
    expect(groups.map((g) => g.category)).toEqual(["必修", "付録"]);
    expect(groups[0].decks.map((x) => x.id)).toEqual(["00-setup", "02-basic"]);
  });
});

describe("splitTitle", () => {
  it("先頭の番号と本文に分ける", () => {
    expect(splitTitle("02 基本コマンド：status・add・commit・diff・log")).toEqual({
      num: "02",
      text: "基本コマンド：status・add・commit・diff・log",
    });
  });
  it("番号がなければ num は空", () => {
    expect(splitTitle("早見表")).toEqual({ num: "", text: "早見表" });
  });
});
