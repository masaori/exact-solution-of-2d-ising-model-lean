// 本文の定義・主張・定理の文が、ほかのブロックの証明の中（段・準備・鎖・前置き・略記）を引いていないことを検査する
// （ゴール台帳の本文の段のゴール「引用」）。引用の根拠になるのは主張の結論と定義の内容だけで、証明の中の事実や略記は根拠にならない。
//
// 使い方: node tools/verify-no-citation-of-other-proofs.ts [content ディレクトリ]
//
// 引用 〔X〕（`ref` か式の中の `\blkref`）の後、句点・式の区切り・次の引用を挟まずに 25 字以内で「の証明」「その証明」が続く箇所と、
// 読点も挟まずに 15 字以内で「の Step」「の準備」「の鎖」「の段」が続く箇所を出す。X が証明を持たない定義のときの後者は、
// 定義の文の中の段や鎖（帰納の段、右辺が定まることの鎖など）を指し、定義の内容なので出さない。
// 一つでもあれば終了コード 1。
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";

type Block = { id?: string; kind?: string; labels?: string[]; statement?: unknown; proof?: unknown };

const contentDir = resolve(process.argv[2] ?? join(import.meta.dirname, "..", "content"));

function plain(n: unknown): string {
  if (typeof n === "string") return n;
  if (Array.isArray(n)) return n.map(plain).join("");
  if (!n || typeof n !== "object") return "";
  const o = n as Record<string, unknown>;
  if (o.type === "ref" && typeof o.target === "string") return `〔${o.target}〕`;
  if ((o.type === "math" || o.type === "displayMath") && typeof o.tex === "string") {
    return "$" + o.tex.replace(/\\blkref\{([^}]+)\}/g, "〔$1〕") + "$";
  }
  return Object.entries(o).filter(([k]) => k !== "type").map(([, v]) => plain(v)).join("");
}

const definitionsWithoutProof = new Set<string>();
const files = readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort();
for (const f of files) {
  const mod = (await import(join(contentDir, f))) as Record<string, unknown>;
  for (const v of Object.values(mod)) if (Array.isArray(v)) for (const b of v as Block[]) for (const l of b?.labels ?? []) if (b.kind === "definition" && !(Array.isArray(b.proof) && b.proof.length > 0)) definitionsWithoutProof.add(l);
}
const found: string[] = [];
for (const f of files) {
  const mod = (await import(join(contentDir, f))) as Record<string, unknown>;
  for (const v of Object.values(mod)) {
    if (!Array.isArray(v)) continue;
    for (const b of v as Block[]) {
      if (!b?.id || !["definition", "claim", "theorem"].includes(b.kind ?? "")) continue;
      for (const part of ["statement", "proof"] as const) {
        const t = plain(b[part]).replace(/\s+/g, " ");
        const re = /〔([^〕]+)〕(?:([^〔。$]{0,25}?)(その証明|の証明)|([^〔。$、]{0,15}?)(の\s*Step|の準備|の鎖|の段))/g;
        let m: RegExpExecArray | null;
        while ((m = re.exec(t))) {
          if (m[5] !== undefined && definitionsWithoutProof.has(m[1] ?? "")) continue;
          const at = Math.max(0, m.index - 40);
          found.push(`${f}\t${b.labels?.[0] ?? b.id}\t${part}\t${m[1]}\t…${t.slice(at, m.index + m[0].length + 40)}…`);
        }
      }
    }
  }
}
for (const l of found) console.log(l);
if (found.length > 0) {
  console.log(`NG: ほかのブロックの証明の中を引く箇所が ${found.length} 件ある（主張にするか、引く側で示すか、説明の文なら参照用ノートへ移す）`);
  process.exit(1);
}
console.log("OK: 本文の文は、ほかのブロックの証明の中を引いていない");
