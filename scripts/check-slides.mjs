// スライド（slides/*.md）の検査。エラーが1つでもあれば exit 1。
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

export const FOOTER =
  "NATIONAL INSTITUTE OF TECHNOLOGY, KAGAWA COLLEGE Murakami Lab. Technical Assistant Koya Okada";
export const CATEGORIES = ["必修", "発展", "活用", "付録"];

// 公開リポジトリに入れてはいけない実データの目印
const FORBIDDEN = [
  /***REMOVED***/,
  /***REMOVED***/,
  /***REMOVED***/,
  /[\w.+-]+@(gmail|yahoo|icloud|outlook|hotmail)\.(com|co\.jp)/,
];

export function parseFrontMatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: src };
  return { data: parse(m[1]) ?? {}, body: src.slice(m[0].length) };
}

export function checkDeck(path, src, practiceNames) {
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
  const errors = [];
  const warnings = [];
  for (const f of readdirSync(slidesDir).filter((f) => f.endsWith(".md")).sort()) {
    const p = join(slidesDir, f);
    const r = checkDeck(p, readFileSync(p, "utf8"), practice);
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
