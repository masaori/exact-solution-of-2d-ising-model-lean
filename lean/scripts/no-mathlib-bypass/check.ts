import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const [pairsPath, noEquivalentPath, declarationsPath, usesPath, contentDir] = process.argv.slice(2);
if (!pairsPath || !noEquivalentPath || !declarationsPath || !usesPath || !contentDir) {
  console.error("使い方: node check.ts <主張と補題の表> <対応なしの査定> <lean.tsv> <external.tsv> <本文ディレクトリ>");
  process.exit(2);
}

const pairs = new Set<string>();
const labelsByLemma = new Map<string, Map<string, Set<string>>>();
const assessed = new Set<string>();
for (const raw of readFileSync(pairsPath, "utf8").split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const cols = line.split("\t");
  if (cols.length !== 3 || !cols[0] || !cols[1] ||
      !(/^\d+:(Real|Complex|MatrixReal|MatrixComplex)$/.test(cols[2]) || cols[2] === "-") || pairs.has(line)) {
    throw new Error(`主張と補題の表の行が不正または重複: ${line}`);
  }
  const [label, lemma, guard] = cols;
  const tag = guard === "-" ? "-" : guard.split(":")[1];
  pairs.add(line);
  assessed.add(label);
  const byGuard = labelsByLemma.get(lemma) ?? new Map<string, Set<string>>();
  const labels = byGuard.get(tag) ?? new Set<string>();
  labels.add(label);
  byGuard.set(tag, labels);
  labelsByLemma.set(lemma, byGuard);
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

const directByLemma = new Map<string, Map<string, Set<string>>>();
const unresolved = new Set<string>();
for (const line of readFileSync(usesPath, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols.length !== 4 || cols[0] !== "USES" || !decls.has(cols[1]) ||
      !["-", "Real", "Complex", "MatrixReal", "MatrixComplex", "Other", "UNRESOLVED"].includes(cols[3])) {
    throw new Error(`mathlib の使用の書き出しが不正: ${line}`);
  }
  const guards = labelsByLemma.get(cols[2]);
  if (!guards) continue;
  if (cols[3] === "UNRESOLVED") {
    unresolved.add(`${cols[1]}\t${cols[2]}`);
    continue;
  }
  if (!guards.has(cols[3])) continue;
  const byGuard = directByLemma.get(cols[2]) ?? new Map<string, Set<string>>();
  const users = byGuard.get(cols[3]) ?? new Set<string>();
  users.add(cols[1]);
  byGuard.set(cols[3], users);
  directByLemma.set(cols[2], byGuard);
}

const violations = new Set<string>();
for (const [lemma, byGuard] of labelsByLemma) for (const [guard, labels] of byGuard) {
  const next = new Map<string, string | null>();
  const queue = [...(directByLemma.get(lemma)?.get(guard) ?? [])];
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
const reachableUnresolved = new Set<string>();
for (const line of unresolved) {
  const [source, lemma] = line.split("\t");
  const queue = [source];
  const seen = new Set(queue);
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    if (decls.get(current)) reachableUnresolved.add(`${current}\t${lemma}`);
    for (const parent of reverse.get(current) ?? []) {
      if (seen.has(parent)) continue;
      seen.add(parent);
      queue.push(parent);
    }
  }
}
for (const line of [...reachableUnresolved].sort()) console.error(`UNRESOLVED\t${line}`);
console.error(`査定済み ${assessed.size} 件、未査定 ${unassessed.length} 件、迂回 ${violations.size} 件、型未判定 ${reachableUnresolved.size} 件`);
if (unassessed.length || violations.size || reachableUnresolved.size) process.exit(1);
console.log("OK: 本文の証明付き主張を全て査定し、具体版から mathlib への迂回が無い");
