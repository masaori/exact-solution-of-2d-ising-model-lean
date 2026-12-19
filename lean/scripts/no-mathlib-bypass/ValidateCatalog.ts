import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const table = resolve("scripts/no-mathlib-bypass/proved-claim-mathlib-lemmas.tsv");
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
function validGuard(guard: string): boolean {
  if (guard === "-") return true;
  if (!/^\d+:(Int|Real|Complex|MatrixReal|MatrixComplex)(,\d+:(Int|Real|Complex|MatrixReal|MatrixComplex))*$/.test(guard)) return false;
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
}
if (seen.size === 0) throw new Error("対応表が空です");
console.log(`OK: 本文に証明のある主張と mathlib の補題候補 ${seen.size} 組の形式を確認`);
