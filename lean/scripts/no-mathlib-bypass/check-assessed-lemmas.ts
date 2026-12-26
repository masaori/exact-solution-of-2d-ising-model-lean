/**
 * 具体版の宣言が使う Ising2D の外の補題を、査定の表 `assessed-mathlib-lemmas.tsv` と突き合わせる。
 *
 * 使い方: node check-assessed-lemmas.ts <査定の表> <本文の content> <使用の書き出し…>
 * 使用の書き出しは `MathlibLemmaUses.lean` が作る `<宣言>\t<補題>\t<対象>`。対象の印の読み方はそのファイルの冒頭にある。
 * 表は `<補題>\t<対象>\t<使ってよい理由>`。理由は `<種類>: <説明>` で、種類は下の `REASON_KINDS` のどれかに限る。
 * 補題か対象が表に無い使用、対象を決められない使用、使われていない行、理由の形が合わない行のどれがあっても落ちる。
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** 使ってよい理由の種類。複素数・数ベクトル・行列の計算は、本文が証明するので、どれにも当たらない。 */
const REASON_KINDS = [
  "論理",
  "集合・写像・自然数・整数",
  "実数の公理",
  "実数の完備性と数列の極限",
  "本文が証明せずに使う性質",
  "定義の展開",
  "型の変換",
];
/** 実数についての前提は、複素数（`C`）と、ℝ と ℂ をまとめて受ける型変数（`K`）の計算には使えない。 */
const REAL_ONLY_KINDS = ["実数の公理", "実数の完備性と数列の極限"];

const [table, content, ...useFiles] = process.argv.slice(2);
if (!table || !content || useFiles.length === 0) {
  console.error("使い方: node check-assessed-lemmas.ts <査定の表> <本文の content> <使用の書き出し…>");
  process.exit(2);
}

const lines = (path: string): string[] => readFileSync(path, "utf8").split("\n").filter((line) => line !== "");
const labels = new Set<string>();
for (const file of readdirSync(content).filter((name) => name.endsWith(".ts"))) {
  for (const match of readFileSync(join(content, file), "utf8").matchAll(/labels"?:\s*\[([^\]]*)\]/g)) {
    for (const label of match[1]!.matchAll(/"([^"]+)"/g)) labels.add(label[1]!);
  }
}

const errors: string[] = [];
const assessed = new Set<string>();
lines(table).forEach((line, index) => {
  const at = `${index + 1} 行目`;
  const columns = line.split("\t");
  const [lemma, target, reason] = columns;
  if (columns.length !== 3 || !lemma || !target || !reason) {
    errors.push(`TABLE\t${at}\t三列（補題・対象・理由）でない`);
    return;
  }
  const key = `${lemma}\t${target}`;
  if (assessed.has(key)) errors.push(`TABLE\t${at}\t同じ補題と対象の行が二つある\t${key}`);
  assessed.add(key);
  if (target.includes("?")) errors.push(`TABLE\t${at}\t対象を決められない使用は許せない\t${key}`);
  const kind = REASON_KINDS.find((name) => reason.startsWith(`${name}: `) && reason.length > name.length + 2);
  if (kind === undefined) {
    errors.push(`TABLE\t${at}\t理由が「<種類>: <説明>」の形でない\t${key}`);
    return;
  }
  if (REAL_ONLY_KINDS.includes(kind) && /[CK]/.test(target)) {
    errors.push(`TABLE\t${at}\t実数の前提を、複素数か型変数の計算の理由にしている\t${key}`);
  }
  const cited = [...reason.matchAll(/`([^`]+)`/g)].map((match) => match[1]!);
  for (const label of cited) {
    if (!labels.has(label)) errors.push(`TABLE\t${at}\t理由が引く本文のラベルが無い\t${label}`);
  }
  if (kind === "本文が証明せずに使う性質" && cited.length === 0) {
    errors.push(`TABLE\t${at}\t本文のどの断りに当たるかを書いていない\t${key}`);
  }
});

const used = new Set<string>();
let uses = 0;
for (const file of useFiles) {
  for (const line of lines(file)) {
    const [declaration, lemma, target] = line.split("\t");
    if (!declaration || !lemma || !target) {
      errors.push(`USES\t書き出しの行が三列でない\t${line}`);
      continue;
    }
    uses += 1;
    const key = `${lemma}\t${target}`;
    used.add(key);
    if (!assessed.has(key)) errors.push(`UNASSESSED\t${declaration}\t${key}`);
  }
}
if (uses === 0) errors.push("USES\t使用の書き出しが空である");
for (const key of assessed) if (!used.has(key)) errors.push(`STALE\t${key}\t使われていない行は消す`);

if (errors.length > 0) {
  console.error([...new Set(errors)].sort().join("\n"));
  console.error(`具体版が使う補題の査定: NG（${new Set(errors).size} 件）`);
  process.exit(1);
}
console.log(`具体版が使う補題の査定: OK（使用 ${uses} 件、補題と対象の組 ${assessed.size} 件）`);
