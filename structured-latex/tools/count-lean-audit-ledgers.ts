#!/usr/bin/env node
/**
 * Lean の点検の五つの観点の件数を、五つの台帳の行から数え、件数の記録（docs/tasks/lean-audit-research-management-log.md）の表「件数」の
 * 日付と差の欄を除いた欄（読解終点のコミット・分離・繋がり・一般論・一対一・迂回しない・和）を出す。
 *
 * 五つの検査（分離・繋がり・一般論・一対一・迂回しない）は、台帳が検査の結果と行ごとに一致しなければ落ちる。
 * 台帳を変える変更は検査を通してから main へ入れるので、main の台帳の行は検査の件数と同じである。
 * これで数えれば、lake build を待たずに数えられる（ビルドは一回に約一時間の CPU を使う）。
 *
 * - 分離: 台帳の DEP の行を使う側の分類（concrete／necsuf）で、IMPORT の行を取り込む側の分類で分けた四つ。
 *   検査の四つの件数（具体版→必要十分版・導出の宣言／必要十分版→具体版・導出の宣言／
 *   具体版→必要十分版・導出の import／必要十分版→具体版・導出の import）と同じ並び。
 * - 繋がり・一般論: 台帳の行の数（一般論は具体版の宣言と一般論の接頭辞の組）。
 * - 一対一: 具体版の無いブロック（NO_CONCRETE_DECLARATION）／欄 lean の無いブロック（台帳はこれを
 *   NO_CONCRETE_DECLARATION と区別しないので 0）／本文に無いラベル（UNKNOWN_LABEL_IN_DOCSTRING）／
 *   本文だけが引く組（CITED_ONLY_IN_TEXT）／具体版だけが使う組（USED_ONLY_IN_LEAN）。
 * - 迂回しない: 台帳の行の数（主張のラベル・mathlib の補題・その補題を直接使う宣言・型の組）。
 *
 * 使い方（リポジトリ直下から）: node structured-latex/tools/count-lean-audit-ledgers.ts
 *   数えるのは作業ツリーの台帳である。main の件数を数えるときは、origin/main に合わせてから打つ。
 */

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const leanDir = join(projectDir, "lean");

/** 台帳の行（注釈と空行を除き、重なりを一つにする。検査は台帳を sort -u で読むので同じ数え方になる）。 */
function ledgerLines(name: string): string[][] {
  const lines = readFileSync(join(leanDir, name), "utf8")
    .split("\n")
    .filter((line) => line.trim() !== "" && !line.startsWith("#"));
  return [...new Set(lines)].map((line) => line.split(/\s+/));
}

const fmt = (n: number) => n.toLocaleString("en-US");

const separation = ledgerLines("concrete-necsuf-separation-ledger.txt");
const separationParts = [
  separation.filter(([kind, side]) => kind === "DEP" && side === "concrete").length,
  separation.filter(([kind, side]) => kind === "DEP" && side === "necsuf").length,
  separation.filter(([kind, side]) => kind === "IMPORT" && side === "concrete").length,
  separation.filter(([kind, side]) => kind === "IMPORT" && side === "necsuf").length,
];
const unknownSeparation = separation.length - separationParts.reduce((a, b) => a + b, 0);
if (unknownSeparation !== 0) throw new Error(`分離の台帳に分類できない行が ${unknownSeparation} 行ある`);

const connection = ledgerLines("unconnected-concrete-declarations-ledger.txt").length;
const generalTheory = ledgerLines("concrete-general-theory-ledger.txt").length;

const oneToOne = ledgerLines("text-and-concrete-one-to-one-ledger.txt");
const oneToOneKinds = [
  "NO_CONCRETE_DECLARATION",
  null,
  "UNKNOWN_LABEL_IN_DOCSTRING",
  "CITED_ONLY_IN_TEXT",
  "USED_ONLY_IN_LEAN",
] as const;
const oneToOneParts = oneToOneKinds.map((kind) =>
  kind === null ? 0 : oneToOne.filter(([head]) => head === kind).length,
);
const unknownOneToOne = oneToOne.length - oneToOneParts.reduce((a, b) => a + b, 0);
if (unknownOneToOne !== 0) throw new Error(`一対一の台帳に分類できない行が ${unknownOneToOne} 行ある`);

const bypass = ledgerLines("mathlib-bypass-ledger.txt").length;

const separationTotal = separation.length;
const oneToOneTotal = oneToOne.length;
const total = separationTotal + connection + generalTheory + oneToOneTotal + bypass;
const commit = execFileSync("git", ["rev-parse", "--short=9", "HEAD"], { cwd: projectDir, encoding: "utf8" }).trim();

console.log(
  [
    `\`${commit}\``,
    `${fmt(separationTotal)}（${separationParts.map(fmt).join("／")}）`,
    fmt(connection),
    fmt(generalTheory),
    `${fmt(oneToOneTotal)}（${oneToOneParts.map(fmt).join("／")}）`,
    fmt(bypass),
    fmt(total),
  ].join(" | "),
);
