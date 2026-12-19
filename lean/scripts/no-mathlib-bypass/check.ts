import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const [pairsPath, noEquivalentPath, declarationsPath, usesPath, contentDir] = process.argv.slice(2);
if (!pairsPath || !noEquivalentPath || !declarationsPath || !usesPath || !contentDir) {
  console.error("使い方: node check.ts <主張と補題の表> <対応なしの査定> <lean.tsv> <external.tsv> <本文ディレクトリ>");
  process.exit(2);
}

const pairs = new Set<string>();
const guardPattern = /^\d+:(Int|Real|Complex|MatrixReal|MatrixComplex)(,\d+:(Int|Real|Complex|MatrixReal|MatrixComplex))*$/;
function validGuard(guard: string): boolean {
  if (guard === "-") return true;
  if (!guardPattern.test(guard)) return false;
  const positions = guard.split(",").map((part) => Number(part.split(":")[0]));
  return positions.every((position, index) => index === 0 || positions[index - 1] < position);
}
const labelsByLemma = new Map<string, Map<string, Set<string>>>();
const assessed = new Set<string>();
for (const raw of readFileSync(pairsPath, "utf8").split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const cols = line.split("\t");
  if (cols.length !== 3 || !cols[0] || !cols[1] ||
      !validGuard(cols[2]) || pairs.has(line)) {
    throw new Error(`主張と補題の表の行が不正または重複: ${line}`);
  }
  const [label, lemma, guard] = cols;
  const tag = guard === "-" ? "-" : guard.split(",").map((part) => part.split(":")[1]).join(",");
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
const claimRoots = new Map<string, string[]>();
const textBlockRoots = new Set<string>();
for (const file of readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort()) {
  const mod = await import(resolve(join(contentDir, file)));
  for (const value of Object.values(mod)) {
    if (!Array.isArray(value)) continue;
    for (const block of value) {
      if (block && ["claim", "theorem"].includes(block.kind) &&
          Array.isArray(block.proof) && block.proof.length > 0 &&
          Array.isArray(block.labels) && Array.isArray(block.lean)) {
        for (const declaration of block.lean) textBlockRoots.add(declaration);
      }
      if (!block || !["claim", "theorem"].includes(block.kind) ||
          !Array.isArray(block.labels) || !Array.isArray(block.proof) || !block.proof.length) continue;
      for (const label of block.labels) {
        proved.add(label);
        claimRoots.set(label, Array.isArray(block.lean) ? block.lean : []);
      }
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

const forward = new Map<string, Set<string>>();
for (const [source, target] of uses) {
  if (!decls.has(source) || !decls.has(target)) {
    throw new Error(`Lean の依存が宣言を指さない: ${source} → ${target}`);
  }
  const children = forward.get(source) ?? new Set<string>();
  children.add(target);
  forward.set(source, children);
}

const directByLemma = new Map<string, Map<string, Set<string>>>();
const unresolved = new Set<string>();
const unresolvedTags = new Set(["UNRESOLVED", "UNRESOLVED_BARE", "UNRESOLVED_PARTIAL", "UNRESOLVED_TYPE"]);
for (const line of readFileSync(usesPath, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols.length !== 4 || cols[0] !== "USES" || !decls.has(cols[1]) ||
      !(cols[3] === "-" || /^(Int|Real|Complex|MatrixReal|MatrixComplex|Other)(,(Int|Real|Complex|MatrixReal|MatrixComplex|Other))*$/.test(cols[3]) || unresolvedTags.has(cols[3]))) {
    throw new Error(`mathlib の使用の書き出しが不正: ${line}`);
  }
  const guards = labelsByLemma.get(cols[2]);
  if (!guards) continue;
  if (unresolvedTags.has(cols[3])) {
    unresolved.add(`${cols[1]}\t${cols[2]}\t${cols[3]}`);
    continue;
  }
  if (!guards.has(cols[3])) continue;
  const byGuard = directByLemma.get(cols[2]) ?? new Map<string, Set<string>>();
  const users = byGuard.get(cols[3]) ?? new Set<string>();
  users.add(cols[1]);
  byGuard.set(cols[3], users);
  directByLemma.set(cols[2], byGuard);
}

const reachable = new Map<string, Map<string, string[]>>();
function pathsFromClaim(label: string): Map<string, string[]> {
  if (reachable.has(label)) return reachable.get(label)!;
  const paths = new Map<string, string[]>();
  const queue = [...(claimRoots.get(label) ?? [])];
  for (const root of queue) {
    if (!decls.has(root)) throw new Error(`欄 lean の宣言が無い: ${label} → ${root}`);
    paths.set(root, [root]);
  }
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    for (const child of [...(forward.get(current) ?? [])].sort()) {
      // 別の本文ブロックに対応する宣言は引用済みの前提であり、その証明は当該ブロックとして検査する。
      if (textBlockRoots.has(child) && !(claimRoots.get(label) ?? []).includes(child)) continue;
      if (paths.has(child)) continue;
      paths.set(child, [...paths.get(current)!, child]);
      queue.push(child);
    }
  }
  reachable.set(label, paths);
  return paths;
}

const violations = new Set<string>();
const bypassDirect = new Set<string>();
for (const [lemma, byGuard] of labelsByLemma) for (const [tag, labels] of byGuard) {
  for (const label of labels) {
    const paths = pathsFromClaim(label);
    for (const direct of directByLemma.get(lemma)?.get(tag) ?? []) {
      const path = paths.get(direct);
      if (!path) continue;
      bypassDirect.add(`${direct}\t${lemma}\t${tag}`);
      violations.add(`${label}\t${lemma}\t${direct}\t${tag}\t${path.join(" → ")}`);
    }
  }
}
for (const line of [...violations].sort()) console.error(`BYPASS\t${line}`);
const reachableUnresolved = new Map<string, Set<string>>();
const bareDecls = new Set<string>();
const reachableBareDecls = new Set<string>();
for (const line of unresolved) {
  const [direct, lemma, reason] = line.split("\t");
  if (reason === "UNRESOLVED_BARE") bareDecls.add(direct);
  const guards = labelsByLemma.get(lemma);
  if (!guards) continue;
  for (const labels of guards.values()) for (const label of labels) {
    const path = pathsFromClaim(label).get(direct);
    if (!path) continue;
    if (reason === "UNRESOLVED_BARE") reachableBareDecls.add(direct);
    const key = `${label}\t${lemma}\t${direct}\t${path.join(" → ")}`;
    const reasons = reachableUnresolved.get(key) ?? new Set<string>();
    reasons.add(reason);
    reachableUnresolved.set(key, reasons);
  }
}
for (const [key, reasons] of [...reachableUnresolved].sort(([a], [b]) => a.localeCompare(b))) {
  console.error(`UNRESOLVED\t${key}\t${[...reasons].sort().join(",")}`);
}
console.error(`査定済み ${assessed.size} 件、未査定 ${unassessed.length} 件、迂回 ${violations.size} 組（直接使用 ${bypassDirect.size} 件）、型未判定 ${reachableUnresolved.size} 件（直接使用 ${reachableUnresolved.size} 件）、裸の多相補題 ${bareDecls.size} 宣言（具体版から到達 ${reachableBareDecls.size} 宣言）`);
if (unassessed.length || violations.size || reachableUnresolved.size) process.exit(1);
console.log("OK: 本文の証明付き主張を全て査定し、具体版から mathlib への迂回が無い");
