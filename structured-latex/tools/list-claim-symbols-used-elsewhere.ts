// 主張・定理の主張の文の中で `X := …` と定めた記号 X のうち、その主張を引くほかのブロックの文に現れるものを、
// 候補として一覧にする（ゴール台帳の本文の段のゴール「記号」の検査に使う）。
//
// 使い方: node tools/list-claim-symbols-used-elsewhere.ts [content ディレクトリ]
//
// 出力は一行に「主張のラベル<TAB>記号<TAB>その主張を引き、記号を含み、記号を自分で `X :=` と定めていないブロック」。
// 記号の切り出しは機械的なので、一文字の記号（K・I・R など）は、引くブロックが引数として与え直している（`K \to \mathbb{C}`）
// だけのものも拾う。候補は全部読み、ほかのブロックが主張を引いて記号の意味を得ているものは、記号を定義のブロックへ移す。
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";

type Block = { id?: string; kind?: string; labels?: string[]; statement?: unknown; proof?: unknown };

const contentDir = resolve(process.argv[2] ?? join(import.meta.dirname, "..", "content"));

function texts(n: unknown, out: string[]): void {
  if (typeof n === "string") { out.push(n); return; }
  if (Array.isArray(n)) { for (const x of n) texts(x, out); return; }
  if (n && typeof n === "object") {
    const o = n as Record<string, unknown>;
    if ((o.type === "math" || o.type === "displayMath") && typeof o.tex === "string") { out.push(o.tex); return; }
    for (const v of Object.values(o)) texts(v, out);
  }
}

function cites(n: unknown, out: Set<string>): void {
  if (typeof n === "string") { for (const m of n.matchAll(/\\blkref\{([^}]+)\}/g)) out.add(m[1] ?? ""); return; }
  if (Array.isArray(n)) { for (const x of n) cites(x, out); return; }
  if (n && typeof n === "object") {
    const o = n as Record<string, unknown>;
    if (o.type === "ref" && typeof o.target === "string") out.add(o.target);
    for (const v of Object.values(o)) cites(v, out);
  }
}

const blocks: Block[] = [];
for (const f of readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort()) {
  const mod = await import(resolve(join(contentDir, f)));
  for (const v of Object.values(mod)) {
    if (!Array.isArray(v)) continue;
    for (const b of v as Block[]) if (b && typeof b === "object" && b.id) blocks.push(b);
  }
}
const key = (b: Block) => b.labels?.[0] ?? `id:${b.id}`;
const norm = (s: string) => s.replace(/\s+/g, "");
const separators = [",", "\\qquad", "\\quad", "(", ";", "\n", "&", "\\\\", "、"];

for (const b of blocks) {
  if (b.kind !== "claim" && b.kind !== "theorem") continue;
  const ts: string[] = [];
  texts(b.statement, ts);
  const symbols = new Set<string>();
  for (const s of ts) {
    const parts = s.split(":=");
    for (let i = 0; i < parts.length - 1; i++) {
      let lhs = (parts[i] ?? "").replace(/\s+$/, "");
      const cut = Math.max(0, ...separators.map((c) => { const j = lhs.lastIndexOf(c); return j < 0 ? 0 : j + c.length; }));
      lhs = lhs.slice(cut).trim();
      if (lhs) symbols.add(lhs);
    }
  }
  for (const x of symbols) {
    const users: string[] = [];
    for (const c of blocks) {
      if (c === b || c.kind === "remark" || c.kind === "overview" || c.kind === "heading") continue;
      const cs = new Set<string>();
      cites([c.statement, c.proof], cs);
      if (!cs.has(key(b))) continue;
      const ct: string[] = [];
      texts([c.statement, c.proof], ct);
      const all = norm(ct.join(" "));
      if (all.includes(norm(x)) && !all.includes(`${norm(x)}:=`)) users.push(key(c));
    }
    if (users.length) console.log(`${key(b)}\t${x}\t${users.join(" ")}`);
  }
}
