import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const table = resolve("scripts/no-mathlib-bypass/proved-claim-mathlib-lemmas.tsv");
const noEquivalentTable = resolve("scripts/no-mathlib-bypass/no-mathlib-equivalent.tsv");
const contentDir = resolve("../structured-latex/content");
const proved = new Set<string>();
for (const file of readdirSync(contentDir).filter((name) => name.endsWith(".ts"))) {
  const mod = await import(resolve(join(contentDir, file)));
  for (const value of Object.values(mod)) {
    if (!Array.isArray(value)) continue;
    for (const block of value) {
      if (!block || !["claim", "theorem"].includes(block.kind) ||
          !Array.isArray(block.labels) || !Array.isArray(block.proof) || !block.proof.length) continue;
      for (const label of block.labels) proved.add(label);
    }
  }
}

const seen = new Set<string>();
const assessed = new Set<string>();
function validGuard(guard: string): boolean {
  if (guard === "-") return true;
  if (!/^\d+:(Int|Real|Complex|MatrixReal|MatrixComplex|FinIndex|FinTwoIndex|BinaryWordIndex|OtherIndex|FiniteTypeParam)(,\d+:(Int|Real|Complex|MatrixReal|MatrixComplex|FinIndex|FinTwoIndex|BinaryWordIndex|OtherIndex|FiniteTypeParam))*$/.test(guard)) return false;
  const positions = guard.split(",").map((part) => Number(part.split(":")[0]));
  return positions.every((position, index) => index === 0 || positions[index - 1] < position);
}
for (const raw of readFileSync(table, "utf8").split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const columns = line.split("\t");
  if (columns.length !== 3 || !proved.has(columns[0]) || !columns[1] ||
      !validGuard(columns[2]) ||
      seen.has(line)) {
    throw new Error(`対応表の行が不正: ${line}`);
  }
  seen.add(line);
  assessed.add(columns[0]);
}
if (seen.size === 0) throw new Error("対応表が空です");
for (const raw of readFileSync(noEquivalentTable, "utf8").split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const columns = line.split("\t");
  if (columns.length !== 2 || !proved.has(columns[0]) || !columns[1] ||
      assessed.has(columns[0])) {
    throw new Error(`対応なしの査定が不正または重複: ${line}`);
  }
  assessed.add(columns[0]);
}
const unassessed = [...proved].filter((label) => !assessed.has(label)).sort();
if (unassessed.length) throw new Error(`未査定の主張: ${unassessed.join(", ")}`);
console.log(`OK: 本文の証明付き主張 ${assessed.size} 件を査定し、mathlib の補題候補 ${seen.size} 組を確認`);
