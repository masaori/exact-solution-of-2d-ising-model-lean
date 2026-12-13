// 基準の版から変わった本文のブロックが全て、判定表に判定の種類と理由とともに載っていることを検査する。
//
// 使い方: node tools/verify-text-changes-are-judged.ts [content ディレクトリ] [判定表] [基準の版のハッシュ]
//
// 判定表 text-change-judgments.tsv は一行に「ブロック<TAB>変化<TAB>今の中身のハッシュ<TAB>判定<TAB>理由」。
// 変化は「変更」「削除」「追加」、削除の行のハッシュは空。一つの変更が二つ以上の種類に当たるときは、判定を「・」でつなぐ。判定の種類と意味はゴール台帳の本文の段の節が正本である。
// 行のハッシュが今の中身と違えば、判定した後にブロックが変わったので落とす。基準の版と同じに戻ったブロックの行も落とす。
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { readBlockHashes } from "./text-block-hashes.ts";

const root = join(import.meta.dirname, "..");
const contentDir = resolve(process.argv[2] ?? join(root, "content"));
const judgmentsPath = resolve(process.argv[3] ?? join(root, "text-change-judgments.tsv"));
const basePath = resolve(process.argv[4] ?? join(root, "text-base-block-hashes.tsv"));

const verdicts = new Set(["誤り", "欠け", "移す", "引用", "記号", "組み", "指示"]);
const dataLines = (p: string) => readFileSync(p, "utf8").split("\n").filter((l) => l !== "" && !l.startsWith("#"));

const base = new Map(dataLines(basePath).map((l) => { const [key = "", , hash = ""] = l.split("\t"); return [key, hash] as const; }));
const now = new Map((await readBlockHashes(contentDir)).map((r) => [r.key, r.hash] as const));

const needed = new Map<string, { change: string; hash: string }>();
for (const [key, hash] of now) {
  if (!base.has(key)) needed.set(key, { change: "追加", hash });
  else if (base.get(key) !== hash) needed.set(key, { change: "変更", hash });
}
for (const key of base.keys()) if (!now.has(key)) needed.set(key, { change: "削除", hash: "" });

const errors: string[] = [];
const seen = new Set<string>();
for (const l of dataLines(judgmentsPath)) {
  const [key = "", change = "", hash = "", verdict = "", reason = ""] = l.split("\t");
  if (seen.has(key)) { errors.push(`DUPLICATE\t${key}`); continue; }
  seen.add(key);
  const n = needed.get(key);
  if (!n) { errors.push(`NOT_CHANGED\t${key}\t基準の版と同じか、本文に無いのに判定表にある`); continue; }
  if (change !== n.change) errors.push(`WRONG_CHANGE\t${key}\t判定表は${change}、実際は${n.change}`);
  if ((hash ?? "") !== n.hash) errors.push(`STALE_HASH\t${key}\t判定した後に中身が変わった（今のハッシュ ${n.hash || "なし"}）`);
  if (!(verdict ?? "").split("・").every((v) => verdicts.has(v))) errors.push(`BAD_VERDICT\t${key}\t${verdict ?? ""}`);
  if (!reason?.trim()) errors.push(`NO_REASON\t${key}`);
}
for (const [key, n] of needed) if (!seen.has(key)) errors.push(`UNJUDGED\t${key}\t${n.change}\t${n.hash}`);

if (errors.length) {
  console.log(errors.join("\n"));
  console.error(`NG: 判定されていない本文の変更が ${errors.length} 件ある（判定の種類はゴール台帳の本文の段の節）`);
  process.exit(1);
}
console.log(`OK: 基準の版から変わった ${needed.size} ブロックが全て判定表にある`);
