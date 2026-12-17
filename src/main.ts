import { CATEGORY_NOTE, groupDecks, splitTitle, type Deck } from "./decks.ts";

const root = document.querySelector<HTMLDivElement>("#decks")!;

function escape(s: string): string {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

async function render(): Promise<void> {
  const res = await fetch(`${import.meta.env.BASE_URL}decks.json`);
  if (!res.ok) throw new Error(`decks.json: ${res.status}`);
  const decks = (await res.json()) as Deck[];
  root.innerHTML = groupDecks(decks)
    .map(
      (g) => `
      <section class="group">
        <div class="group__head">
          <h2>${g.category}</h2>
          <p>${CATEGORY_NOTE[g.category]}</p>
        </div>
        <ol class="rows">
          ${g.decks
            .map((d) => {
              const t = splitTitle(d.title);
              return `
            <li class="row">
              <span class="row__num num" aria-hidden="true">${escape(t.num)}</span>
              <h3 class="row__title"><span class="visually-hidden">${escape(t.num)} </span>${escape(t.text)}</h3>
              <p class="row__links">
                <a href="${d.html}">スライドを見る</a>
                <a href="${d.pdf}" download>PDF</a>
              </p>
            </li>`;
            })
            .join("")}
        </ol>
      </section>`,
    )
    .join("");
}

render().catch((e: unknown) => {
  root.innerHTML = `<p class="error">スライド一覧を読み込めませんでした（${escape(String(e))}）</p>`;
});
