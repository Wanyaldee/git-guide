import "./style.css";
import { CATEGORY_NOTE, groupDecks, type Deck } from "./decks.ts";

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
        <h2><span class="badge badge-${g.category}">${g.category}</span></h2>
        <p class="note">${CATEGORY_NOTE[g.category]}</p>
        <ul class="cards">
          ${g.decks
            .map(
              (d) => `
            <li class="card">
              <h3>${escape(d.title)}</h3>
              <p class="links">
                <a href="${d.html}">スライドを見る</a>
                <a href="${d.pdf}" download>PDF</a>
              </p>
            </li>`,
            )
            .join("")}
        </ul>
      </section>`,
    )
    .join("");
}

render().catch((e: unknown) => {
  root.innerHTML = `<p class="error">スライド一覧を読み込めませんでした（${escape(String(e))}）</p>`;
});
