export type Category = "必修" | "発展" | "活用" | "付録";

export interface Deck {
  id: string;
  title: string;
  category: string;
  html: string;
  pdf: string;
}

export const CATEGORY_ORDER: Category[] = ["必修", "発展", "活用", "付録"];

export const CATEGORY_NOTE: Record<Category, string> = {
  必修: "まずはここから。上から順に、手を動かしながら進めよう",
  発展: "必修を終えて余裕があれば。チーム開発やAIとの開発で効いてくる",
  活用: "コード以外にも Git は使える。日記・ES・レポート・タスク管理・技術ブログ",
  付録: "困ったときに引く早見表",
};

export function groupDecks(decks: Deck[]): { category: Category; decks: Deck[] }[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    decks: decks.filter((d) => d.category === category).sort((a, b) => a.id.localeCompare(b.id)),
  })).filter((g) => g.decks.length > 0);
}

/** "02 基本コマンド：…" を番号と本文に分ける（一覧で番号を大きく置くため） */
export function splitTitle(title: string): { num: string; text: string } {
  const m = /^(\d+)\s+(.*)$/.exec(title);
  return m ? { num: m[1], text: m[2] } : { num: "", text: title };
}
