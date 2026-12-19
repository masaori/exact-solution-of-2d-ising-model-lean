import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const [pairsPath, noEquivalentPath, declarationsPath, usesPath, contentDir] = process.argv.slice(2);
if (!pairsPath || !noEquivalentPath || !declarationsPath || !usesPath || !contentDir) {
  console.error("使い方: node check.ts <主張と補題の表> <対応なしの査定> <lean.tsv> <external.tsv> <本文ディレクトリ>");
  process.exit(2);
}

const pairs = new Set<string>();
const labelsByLemma = new Map<string, Set<string>>();
const assessed = new Set<string>();
for (const raw of readFileSync(pairsPath, "utf8").split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const cols = line.split("\t");
  if (cols.length !== 2 || !cols[0] || !cols[1] || pairs.has(line)) {
    throw new Error(`主張と補題の表の行が不正または重複: ${line}`);
  }
  const [label, lemma] = cols;
  pairs.add(line);
  assessed.add(label);
  const labels = labelsByLemma.get(lemma) ?? new Set<string>();
  labels.add(label);
  labelsByLemma.set(lemma, labels);
}
for (const raw of readFileSync(noEquivalentPath, "utf8").split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const cols = line.split("\t");
  if (cols.length !== 2 || !cols[0] || !cols[1] || assessed.has(cols[0])) {
    throw new Error(`対応なしの査定が不正または重複: ${line}`);
  }
  assessed.add(cols[0]);
}

const proved = new Set<string>();
for (const file of readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort()) {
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
for (const label of assessed) {
  if (!proved.has(label)) throw new Error(`本文に証明のある主張が無い: ${label}`);
}
const unassessed = [...proved].filter((label) => !assessed.has(label)).sort();
for (const label of unassessed) console.error(`UNASSESSED\t${label}`);

const decls = new Map<string, boolean>();
const uses: Array<[string, string]> = [];
for (const line of readFileSync(declarationsPath, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols[0] === "DECL" && cols.length >= 6 && ["0", "1"].includes(cols[4])) {
    if (decls.has(cols[1])) throw new Error(`重複した Lean 宣言: ${cols[1]}`);
    decls.set(cols[1], cols[4] === "1");
  } else if (cols[0] === "USES" && cols.length === 3) {
    uses.push([cols[1], cols[2]]);
  } else {
    throw new Error(`Lean の依存の書き出しが不正: ${line}`);
  }
}
if (![...decls.values()].some(Boolean)) throw new Error("具体版の宣言が書き出されていない");

const reverse = new Map<string, Set<string>>();
for (const [source, target] of uses) {
  if (!decls.has(source) || !decls.has(target)) {
    throw new Error(`Lean の依存が宣言を指さない: ${source} → ${target}`);
  }
  const parents = reverse.get(target) ?? new Set<string>();
  parents.add(source);
  reverse.set(target, parents);
}

const directByLemma = new Map<string, Set<string>>();
for (const line of readFileSync(usesPath, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols.length !== 3 || cols[0] !== "USES" || !decls.has(cols[1])) {
    throw new Error(`mathlib の使用の書き出しが不正: ${line}`);
  }
  if (!labelsByLemma.has(cols[2])) continue;
  const users = directByLemma.get(cols[2]) ?? new Set<string>();
  users.add(cols[1]);
  directByLemma.set(cols[2], users);
}

const violations = new Set<string>();
for (const [lemma, labels] of labelsByLemma) {
  const next = new Map<string, string | null>();
  const queue = [...(directByLemma.get(lemma) ?? [])];
  for (const user of queue) next.set(user, null);
  for (let i = 0; i < queue.length; i++) {
    const target = queue[i];
    for (const parent of reverse.get(target) ?? []) {
      if (next.has(parent)) continue;
      next.set(parent, target);
      queue.push(parent);
    }
  }
  for (const source of queue) {
    if (!decls.get(source)) continue;
    const path = [source];
    let current = source;
    while (next.get(current) !== null) {
      const following = next.get(current);
      if (following === undefined) throw new Error(`依存経路が途切れた: ${current}`);
      path.push(following);
      current = following;
    }
    for (const label of labels) violations.add(`${label}\t${path.join(" → ")} → ${lemma}`);
  }
}
for (const line of [...violations].sort()) console.error(`BYPASS\t${line}`);
console.error(`査定済み ${assessed.size} 件、未査定 ${unassessed.length} 件、迂回 ${violations.size} 件`);
if (unassessed.length || violations.size) process.exit(1);
console.log("OK: 本文の証明付き主張を全て査定し、具体版から mathlib への迂回が無い");
