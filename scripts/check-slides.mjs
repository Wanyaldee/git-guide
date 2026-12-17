// スライド（slides/*.md）の検査。エラーが1つでもあれば exit 1。
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

export const FOOTER =
  "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada";
export const CATEGORIES = ["必修", "発展", "活用", "付録"];

// 公開リポジトリに入れてはいけない実データの目印。
// 個人の案件名などの禁止語そのものは公開リポジトリに書かず、
// gitignore 済みの forbidden-words.local か CI シークレット FORBIDDEN_WORDS（1行1語）から読む。
const FORBIDDEN = [/[\w.+-]+@(gmail|yahoo|icloud|outlook|hotmail)\.(com|co\.jp)/];
export const FORBIDDEN_WORDS_FILE = "forbidden-words.local";

export function loadForbiddenWords({
  env = process.env.FORBIDDEN_WORDS,
  file = FORBIDDEN_WORDS_FILE,
} = {}) {
  const text = [env ?? "", existsSync(file) ? readFileSync(file, "utf8") : ""].join("\n");
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
}

export function parseFrontMatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: src };
  return { data: parse(m[1]) ?? {}, body: src.slice(m[0].length) };
}

export function checkDeck(path, src, practiceNames, forbiddenWords = []) {
  const errors = [];
  const { data } = parseFrontMatter(src);

  if (data.marp !== true) errors.push("marp: true がありません");
  if (data.theme !== "kosen-guide")
    errors.push(`theme が kosen-guide ではありません: ${data.theme}`);
  if (data.footer !== FOOTER) errors.push("footer が規定の文字列と一致しません");
  if (!CATEGORIES.includes(data.category))
    errors.push(`category が不正です: ${data.category}`);

  for (const name of new Set(src.match(/practice\/[\w-]+/g) ?? [])) {
    if (!practiceNames.has(name)) errors.push(`未定義の練習ブランチ: ${name}`);
  }

  for (const re of FORBIDDEN) {
    const hit = src.match(re);
    if (hit) errors.push(`実データ禁止の文字列があります: ${hit[0]}`);
  }
  for (const word of forbiddenWords) {
    if (src.includes(word)) errors.push(`実データ禁止の文字列があります: ${word}`);
  }

  // markdown の仕様で、記号で終わる太字の直後に文字が続くと（例: **親（parent）**を）太字にならない
  const { body } = parseFrontMatter(src);
  const prose = body.replace(/```[\s\S]*?```/g, "");
  for (const m of prose.matchAll(/\*\*([^*\n]+?)\*\*/gu)) {
    const inner = m[1];
    const before = prose[m.index - 1] ?? " ";
    const after = prose[m.index + m[0].length] ?? " ";
    const isWord = (c) => !/[\s\p{P}\p{S}]/u.test(c);
    const badClose = /\p{P}$/u.test(inner) && isWord(after);
    const badOpen = /^\p{P}/u.test(inner) && isWord(before);
    if (badClose || badOpen) {
      errors.push(`太字が崩れます（記号の前後に空白を入れるか <strong> を使う）: ${before}${m[0]}${after}`);
    }
  }

  for (const [, ref] of src.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)) {
    if (/^https?:/.test(ref)) continue;
    if (!existsSync(join(dirname(path), ref))) errors.push(`画像がありません: ${ref}`);
  }

  return { errors, warnings: [] };
}

export function checkScreenshotList(src) {
  return [...src.matchAll(/^- \[ \] (.+)$/gm)].map(
    ([, item]) => `スクショ未差し替え: ${item.trim()}`,
  );
}

export function loadPracticeNames(dir = "scripts/practice") {
  const names = new Set();
  if (!existsSync(dir)) return names;
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".sh") || f === "lib.sh" || f.startsWith("_")) continue;
    names.add(`practice/${f.slice(0, -3)}`);
    const src = readFileSync(join(dir, f), "utf8");
    for (const [, extra] of src.matchAll(/^# also: (practice\/[\w-]+)\s*$/gm)) {
      names.add(extra);
    }
  }
  return names;
}

export function checkAll(root = ".") {
  const slidesDir = join(root, "slides");
  const practice = loadPracticeNames(join(root, "scripts/practice"));
  const forbidden = loadForbiddenWords({ file: join(root, FORBIDDEN_WORDS_FILE) });
  const errors = [];
  const warnings = [];
  if (forbidden.length === 0)
    warnings.push(`禁止語リストが未設定です（${FORBIDDEN_WORDS_FILE} か FORBIDDEN_WORDS）`);
  for (const f of readdirSync(slidesDir).filter((f) => f.endsWith(".md")).sort()) {
    const p = join(slidesDir, f);
    const r = checkDeck(p, readFileSync(p, "utf8"), practice, forbidden);
    errors.push(...r.errors.map((e) => `${f}: ${e}`));
    warnings.push(...r.warnings.map((w) => `${f}: ${w}`));
  }
  const list = join(slidesDir, "images", "SCREENSHOTS.md");
  if (existsSync(list)) warnings.push(...checkScreenshotList(readFileSync(list, "utf8")));
  return { errors, warnings };
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const { errors, warnings } = checkAll();
  for (const w of warnings) console.warn(`warn  ${w}`);
  for (const e of errors) console.error(`error ${e}`);
  console.log(`check-slides: ${errors.length} error(s), ${warnings.length} warning(s)`);
  process.exit(errors.length ? 1 : 0);
}
