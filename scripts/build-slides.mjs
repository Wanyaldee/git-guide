// slides/*.md → public/slides/<id>.{html,pdf} と public/decks.json を作る。
// 1. Mermaid ブロックを SVG に置き換えた Markdown を build/md/ に作る（mmdc）
// 2. Marp CLI で HTML と PDF を出力する
// 3. デッキ一覧 decks.json を書き出す
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { checkAll, parseFrontMatter } from "./check-slides.mjs";

export const BASE = "/git-guide/";

export function buildManifest(decks, base) {
  const b = base.endsWith("/") ? base : `${base}/`;
  return [...decks]
    .sort((a, z) => a.id.localeCompare(z.id))
    .map(({ id, title, category }) => ({
      id,
      title,
      category,
      html: `${b}slides/${id}.html`,
      pdf: `${b}slides/${id}.pdf`,
    }));
}

function bin(name) {
  return join("node_modules", ".bin", name);
}

// puppeteer の import は Node 26 で終わらないことがあるので、キャッシュを直接探す
function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const root = join(homedir(), ".cache", "puppeteer", "chrome-headless-shell");
  const ver = existsSync(root) ? readdirSync(root).filter((d) => d.startsWith("linux-")).sort().pop() : undefined;
  if (!ver) throw new Error("chrome-headless-shell が見つかりません。CHROME_PATH を設定してください");
  return join(root, ver, "chrome-headless-shell-linux64", "chrome-headless-shell");
}

async function main() {
  const { errors } = checkAll();
  if (errors.length) {
    for (const e of errors) console.error(`error ${e}`);
    process.exit(1);
  }

  const env = { ...process.env, CHROME_PATH: chromePath() };
  const md = "build/md";
  const out = "public/slides";
  rmSync("build", { recursive: true, force: true });
  rmSync(out, { recursive: true, force: true });
  mkdirSync(md, { recursive: true });
  mkdirSync(out, { recursive: true });
  if (existsSync("slides/images")) {
    cpSync("slides/images", join(md, "images"), { recursive: true, filter: (p) => !p.endsWith(".md") });
    cpSync("slides/images", join(out, "images"), { recursive: true, filter: (p) => !p.endsWith(".md") });
  }

  const decks = [];
  for (const f of readdirSync("slides").filter((f) => f.endsWith(".md")).sort()) {
    const id = f.slice(0, -3);
    const src = readFileSync(join("slides", f), "utf8");
    const { data } = parseFrontMatter(src);
    decks.push({ id, title: data.title, category: data.category });
    const dest = join(md, f);
    if (src.includes("```mermaid")) {
      execFileSync(
        bin("mmdc"),
        ["-q", "-i", join("slides", f), "-o", dest, "-c", "mermaid.config.json", "-p", "puppeteer.config.json"],
        { env, stdio: "inherit" },
      );
    } else {
      writeFileSync(dest, src);
    }
  }
  // mmdc が作った SVG を HTML 版からも参照できるようにコピー
  for (const f of readdirSync(md).filter((f) => f.endsWith(".svg"))) {
    cpSync(join(md, f), join(out, f));
  }

  const marp = ["--theme-set", "themes", "--html", "--allow-local-files", "--input-dir", md, "--output", out];
  execFileSync(bin("marp"), marp, { env, stdio: "inherit" });
  execFileSync(bin("marp"), [...marp, "--pdf"], { env, stdio: "inherit" });

  writeFileSync("public/decks.json", JSON.stringify(buildManifest(decks, BASE), null, 2) + "\n");
  console.log(`build-slides: ${decks.length} deck(s)`);
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  await main();
}
