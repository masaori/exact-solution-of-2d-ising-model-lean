import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const [pairsPath, noEquivalentPath, declarationsPath, usesPath, contentDir, typeFlowPath, genericPath, ledgerPath] = process.argv.slice(2);
if (!pairsPath || !noEquivalentPath || !declarationsPath || !usesPath || !contentDir || !typeFlowPath || !genericPath) {
  console.error("使い方: node check.ts <主張と補題の表> <対応なしの査定> <lean.tsv> <external.tsv> <本文ディレクトリ> <type-flow.tsv> <generic.tsv> [台帳]");
  process.exit(2);
}

const pairs = new Set<string>();
const guardPattern = /^\d+:(Int|Real|Complex|MatrixReal|MatrixComplex|FinIndex|FinTwoIndex|BinaryWordIndex|OtherIndex|FiniteTypeParam)(,\d+:(Int|Real|Complex|MatrixReal|MatrixComplex|FinIndex|FinTwoIndex|BinaryWordIndex|OtherIndex|FiniteTypeParam))*$/;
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
const textConcrete = new Set<string>();
for (const file of readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort()) {
  const mod = await import(resolve(join(contentDir, file)));
  for (const value of Object.values(mod)) {
    if (!Array.isArray(value)) continue;
    for (const block of value) {
      if (block && Array.isArray(block.lean)) {
        for (const declaration of block.lean) textConcrete.add(declaration);
      }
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
if (!textConcrete.size) throw new Error("本文の対応欄に具体版の宣言が無い");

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
for (const declaration of textConcrete) {
  if (!decls.get(declaration)) throw new Error(`本文の対応欄が具体版の宣言を指さない: ${declaration}`);
}

const reverse = new Map<string, Set<string>>();
const edges = new Set(uses.map(([source, target]) => `${source}\t${target}`));
for (const [source, target] of uses) {
  if (!decls.has(source) || !decls.has(target)) {
    throw new Error(`Lean の依存が宣言を指さない: ${source} → ${target}`);
  }
  const parents = reverse.get(target) ?? new Set<string>();
  parents.add(source);
  reverse.set(target, parents);
}

const typedReverse = new Map<string, Array<[string, string]>>();
const indexFlows = new Map<string, Array<[string, string]>>();
const rootTypes = new Map<string, Set<string>>([
  ["Ising2D.matrix_exp_product", new Set<string>()],
  ["Ising2D.exp_converges", new Set<string>()],
  ["Ising2D.matrix_limit_unique", new Set<string>()],
  ["Ising2D.matrix_completeness_scalar", new Set<string>()],
  ["Ising2D.absolute_value_of_real_or_complex_basic_properties", new Set<string>()],
  ["Ising2D.matrix_completeness_abs_im_le_norm", new Set<string>()],
  ["Ising2D.matrix_completeness_abs_re_le_norm", new Set<string>()],
  ["Ising2D.matrix_completeness_series", new Set<string>()],
]);
for (const line of readFileSync(typeFlowPath, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols[0] === "ROOT") {
    const types = rootTypes.get(cols[1]);
    if (cols.length !== 3 || !types ||
        !decls.has(cols[1]) || !["Real", "Complex"].includes(cols[2]) ||
        types.has(cols[2])) {
      throw new Error(`根の型特殊化の書き出しが不正: ${line}`);
    }
    types.add(cols[2]);
    continue;
  }
  if (cols.length === 4 && cols[0] === "INDEX_FLOW") {
    if (!edges.has(`${cols[1]}\t${cols[2]}`) ||
        !/^(Real|Complex),(FinIndex|BinaryWordIndex|OtherIndex|FiniteTypeParam)$/.test(cols[3]) &&
        !["PARAM,FiniteTypeParam", "UNRESOLVED_TYPE"].includes(cols[3])) {
      throw new Error(`添字型特殊化の書き出しが不正: ${line}`);
    }
    const flows = indexFlows.get(cols[2]) ?? [];
    flows.push([cols[1], cols[3]]);
    indexFlows.set(cols[2], flows);
    continue;
  }
  if (cols.length !== 4 || cols[0] !== "FLOW" || !edges.has(`${cols[1]}\t${cols[2]}`) ||
      !["Real", "Complex", "MatrixReal", "MatrixComplex", "SAME", "UNKNOWN"].includes(cols[3])) {
    throw new Error(`型特殊化の書き出しが不正: ${line}`);
  }
  const parents = typedReverse.get(cols[2]) ?? [];
  parents.push([cols[1], cols[3]]);
  typedReverse.set(cols[2], parents);
}

const directByLemma = new Map<string, Map<string, Set<string>>>();
const unresolved = new Set<string>();
const unresolvedTags = new Set(["UNRESOLVED", "UNRESOLVED_BARE", "UNRESOLVED_PARTIAL", "UNRESOLVED_TYPE", "PARAM", "MATRIX_PARAM"]);
for (const line of readFileSync(usesPath, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols.length !== 4 || cols[0] !== "USES" || !decls.has(cols[1]) ||
      !(cols[3] === "-" || /^(Int|Real|Complex|MatrixReal|MatrixComplex|FinIndex|FinTwoIndex|BinaryWordIndex|OtherIndex|FiniteTypeParam|Other|PARAM|MATRIX_PARAM)(,(Int|Real|Complex|MatrixReal|MatrixComplex|FinIndex|FinTwoIndex|BinaryWordIndex|OtherIndex|FiniteTypeParam|Other|PARAM|MATRIX_PARAM))*$/.test(cols[3]) || unresolvedTags.has(cols[3]))) {
    throw new Error(`mathlib の使用の書き出しが不正: ${line}`);
  }
  const guards = labelsByLemma.get(cols[2]);
  if (!guards) continue;
  const hasUnresolvedPart = cols[3].split(",").some((tag) => tag === "PARAM" || tag === "MATRIX_PARAM");
  if (unresolvedTags.has(cols[3]) || hasUnresolvedPart) {
    const reason = hasUnresolvedPart && !["PARAM", "MATRIX_PARAM"].includes(cols[3])
      ? "UNRESOLVED_TYPE" : cols[3];
    unresolved.add(`${cols[1]}\t${cols[2]}\t${reason}`);
    continue;
  }
  if (!guards.has(cols[3])) continue;
  const byGuard = directByLemma.get(cols[2]) ?? new Map<string, Set<string>>();
  const users = byGuard.get(cols[3]) ?? new Set<string>();
  users.add(cols[1]);
  byGuard.set(cols[3], users);
  directByLemma.set(cols[2], byGuard);
}

const representative = new Map<string, string[] | null>();
function pathToConcrete(direct: string): string[] | null {
  if (representative.has(direct)) return representative.get(direct)!;
  const queue = [direct];
  const next = new Map<string, string | null>([[direct, null]]);
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    if (textConcrete.has(current)) {
      const path = [current];
      while (next.get(path.at(-1)!) !== null) {
        const following = next.get(path.at(-1)!);
        if (following === undefined) throw new Error(`依存経路が途切れた: ${path.at(-1)}`);
        path.push(following);
      }
      representative.set(direct, path);
      return path;
    }
    for (const parent of [...(reverse.get(current) ?? [])].sort()) {
      if (next.has(parent)) continue;
      next.set(parent, current);
      queue.push(parent);
    }
  }
  representative.set(direct, null);
  return null;
}

function pathToConcreteSpecialization(direct: string,
    desired: "Real" | "Complex" | "MatrixReal" | "MatrixComplex"): string[] | null {
  const queue: Array<{ current: string; fixed: boolean; path: string[] }> =
    [{ current: direct, fixed: false, path: [direct] }];
  const seen = new Set<string>();
  for (let i = 0; i < queue.length; i++) {
    const { current, fixed, path } = queue[i];
    const key = `${current}\t${fixed}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (textConcrete.has(current) &&
        (fixed || rootTypes.get(current)?.has(desired))) {
      return [...path].reverse();
    }
    for (const [parent, tag] of typedReverse.get(current) ?? []) {
      if (!fixed && (tag === "UNKNOWN" || (tag !== "SAME" && tag !== desired))) continue;
      queue.push({ current: parent, fixed: fixed || tag === desired, path: [...path, parent] });
    }
    if (fixed) for (const parent of reverse.get(current) ?? []) {
      if (!(typedReverse.get(current) ?? []).some(([source]) => source === parent))
        queue.push({ current: parent, fixed: true, path: [...path, parent] });
    }
  }
  return null;
}

function unknownPathToConcrete(direct: string): string[] | null {
  const queue: Array<{ path: string[]; clean: boolean }> = [{ path: [direct], clean: true }];
  const seen = new Set<string>();
  for (let i = 0; i < queue.length; i++) {
    const { path, clean } = queue[i];
    const current = path.at(-1)!;
    const key = `${current}\t${clean}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (textConcrete.has(current)) {
      const types = rootTypes.get(current);
      if (!types || !clean || !types.has("Real") || !types.has("Complex")) {
        return [...path].reverse();
      }
      continue;
    }
    for (const parent of reverse.get(current) ?? []) {
      const tags = (typedReverse.get(current) ?? [])
        .filter(([source]) => source === parent).map(([, tag]) => tag);
      if (!tags.length || tags.includes("UNKNOWN"))
        queue.push({ path: [...path, parent], clean: false });
      if (tags.includes("SAME"))
        queue.push({ path: [...path, parent], clean });
    }
  }
  return null;
}

function uncertainTypedPathToConcrete(direct: string): string[] | null {
  const queue: Array<{ path: string[]; uncertain: boolean }> =
    [{ path: [direct], uncertain: false }];
  const seen = new Set<string>();
  for (let i = 0; i < queue.length; i++) {
    const { path, uncertain } = queue[i];
    const current = path.at(-1)!;
    const key = `${current}\t${uncertain}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (textConcrete.has(current) && uncertain) return [...path].reverse();
    for (const parent of reverse.get(current) ?? []) {
      const tags = (typedReverse.get(current) ?? [])
        .filter(([source]) => source === parent).map(([, tag]) => tag);
      if (uncertain) {
        queue.push({ path: [...path, parent], uncertain: true });
      } else {
        if (!tags.length || tags.includes("UNKNOWN"))
          queue.push({ path: [...path, parent], uncertain: true });
        if (tags.includes("SAME"))
          queue.push({ path: [...path, parent], uncertain: false });
      }
    }
  }
  return null;
}

const violations = new Set<string>();
const bypassDirect = new Set<string>();
for (const [lemma, byGuard] of labelsByLemma) for (const [tag, labels] of byGuard) {
  for (const direct of directByLemma.get(lemma)?.get(tag) ?? []) {
    const path = pathToConcrete(direct);
    if (!path) continue;
    bypassDirect.add(`${direct}\t${lemma}\t${tag}`);
    for (const label of labels) violations.add(`${label}\t${lemma}\t${direct}\t${tag}\t${path.join(" → ")}`);
  }
}
// 多相補助宣言の型引数を、具体版からの実際の適用に沿って確定する。
for (const line of unresolved) {
  const [direct, lemma, shape] = line.split("\t");
  if (!["PARAM", "MATRIX_PARAM"].includes(shape)) continue;
  for (const desired of ["Real", "Complex", "MatrixReal", "MatrixComplex"] as const) {
    if (shape === "MATRIX_PARAM" && desired.startsWith("Matrix")) continue;
    const tag = shape === "PARAM" ? desired : `Matrix${desired}`;
    const labels = labelsByLemma.get(lemma)?.get(tag);
    if (!labels) continue;
    const path = pathToConcreteSpecialization(direct, desired);
    if (!path) continue;
    bypassDirect.add(`${direct}\t${lemma}\t${tag}`);
    for (const label of labels) violations.add(`${label}\t${lemma}\t${direct}\t${tag}\t${path.join(" → ")}`);
  }
}
// 一つの補助宣言を異なる添字型で使うときも、呼出しごとに照合する。
const resolvedIndexUses = new Set<string>();
function reportIndexFlows(direct: string, lemma: string): void {
  for (const [source, tag] of indexFlows.get(direct) ?? []) {
    const types = tag === "PARAM,FiniteTypeParam"
      ? (["Real,FiniteTypeParam", "Complex,FiniteTypeParam"] as const) : [tag];
    for (const type of types) {
      const path = tag === "PARAM,FiniteTypeParam"
        ? pathToConcreteSpecialization(source, type.startsWith("Real") ? "Real" : "Complex")
        : pathToConcrete(source);
      if (!path) continue;
      const labels = labelsByLemma.get(lemma)?.get(type);
      if (!labels) continue;
      bypassDirect.add(`${direct}\t${lemma}\t${type}`);
      for (const label of labels) violations.add(`${label}\t${lemma}\t${direct}\t${type}\t${[...path, direct].join(" → ")}`);
    }
  }
}
for (const direct of directByLemma.get("Matrix.sum_apply")?.get("Complex,FiniteTypeParam") ?? []) {
  reportIndexFlows(direct, "Matrix.sum_apply");
  const flows = indexFlows.get(direct) ?? [];
  const reachableParents = [...(reverse.get(direct) ?? [])].filter((parent) => pathToConcrete(parent));
  if (reachableParents.some((parent) => !flows.some(([source]) => source === parent)) ||
      flows.some(([source, tag]) => tag === "UNRESOLVED_TYPE" && pathToConcrete(source))) {
    unresolved.add(`${direct}\tMatrix.sum_apply\tUNRESOLVED_TYPE`);
  }
}
for (const line of unresolved) {
  const [direct, lemma, reason] = line.split("\t");
  if (lemma !== "Matrix.sum_apply" || reason !== "UNRESOLVED_TYPE") continue;
  const flows = indexFlows.get(direct) ?? [];
  const reachableParents = [...(reverse.get(direct) ?? [])].filter((parent) => pathToConcrete(parent));
  reportIndexFlows(direct, lemma);
  if (textConcrete.has(direct) || !reachableParents.length ||
      reachableParents.some((parent) => !flows.some(([source]) => source === parent)) ||
      flows.some(([source, tag]) => pathToConcrete(source) &&
        (tag === "UNRESOLVED_TYPE" || tag === "PARAM,FiniteTypeParam" &&
          !pathToConcreteSpecialization(source, "Real") &&
          !pathToConcreteSpecialization(source, "Complex")))) continue;
  resolvedIndexUses.add(line);
}
const genericUnresolved = new Set<string>();
for (const line of readFileSync(genericPath, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols.length !== 6 || cols[0] !== "GENERIC" || !decls.has(cols[1]) ||
      !assessed.has(cols[2]) || !cols[3] || !["Complex", "MatrixComplex"].includes(cols[4]) ||
      !["Any", "Matrix", "Unknown"].includes(cols[5])) {
    throw new Error(`多相のクラス射影の書き出しが不正: ${line}`);
  }
  const [, direct, label, projection, desired, shape] = cols;
  if (shape === "Unknown") {
    const path = pathToConcrete(direct);
    if (path) genericUnresolved.add(`${projection}\t${direct}\t${path.join(" → ")}\t${label},型別名`);
    continue;
  }
  const path = pathToConcreteSpecialization(direct, desired as "Complex" | "MatrixComplex");
  if (path) {
    // 型が決まっても、呼び出し側が渡したクラスの証明フィールドの出所は型だけでは決まらない。
    genericUnresolved.add(`${projection}\t${direct}\t${path.join(" → ")}\t${label},${desired}`);
  } else {
    const unknown = textConcrete.has(direct) ? [direct] : uncertainTypedPathToConcrete(direct);
    if (unknown) genericUnresolved.add(`${projection}\t${direct}\t${unknown.join(" → ")}`);
  }
}
// 台帳の行は 主張のラベル・補題・補題を直接使う宣言・型 の四列である。同じ使用へ至る経路は一つの行にまとめる
// （経路は、間の宣言を変えるだけで変わるため）。Lean が付けた生成名（`._f`・`._proof_1`・`._abel_1_1` など）は、
// 番号が証明の編集で変わるので、それを生んだ宣言の名前に戻す。
const ledger = new Set<string>();
if (ledgerPath) {
  for (const line of readFileSync(ledgerPath, "utf8").split("\n")) {
    if (!line || line.startsWith("#")) continue;
    if (line.split("\t").length !== 4 || ledger.has(line)) throw new Error(`台帳の行が不正または重複: ${line}`);
    ledger.add(line);
  }
}
const parentDeclaration = (name: string) => name.replace(/\.(_|(match|proof|eq)_\d+(\.|$)).*$/, "");
const ledgerKey = (violation: string) => {
  const [label, lemma, direct, tag] = violation.split("\t");
  return [label, lemma, parentDeclaration(direct), tag].join("\t");
};
const violationKeys = new Set([...violations].map(ledgerKey));
const staleLedger = [...ledger].filter((line) => !violationKeys.has(line)).sort();
const newViolations = [...violations].filter((line) => !ledger.has(ledgerKey(line))).sort();
for (const line of newViolations) console.error(`BYPASS\t${line}`);
for (const line of staleLedger) console.error(`STALE\t${line}`);
const reachableUnresolved = new Map<string, Set<string>>();
const bareDecls = new Set<string>();
const reachableBareDecls = new Set<string>();
for (const line of unresolved) {
  if (resolvedIndexUses.has(line)) continue;
  const [direct, lemma, reason] = line.split("\t");
  if (reason === "UNRESOLVED_BARE") bareDecls.add(direct);
  let path = ["PARAM", "MATRIX_PARAM"].includes(reason)
    ? unknownPathToConcrete(direct) : pathToConcrete(direct);
  if (!path && ["PARAM", "MATRIX_PARAM"].includes(reason)) {
    const relevantTags = reason === "PARAM"
      ? ["Real", "Complex", "MatrixReal", "MatrixComplex"]
      : ["MatrixReal", "MatrixComplex"];
    if (relevantTags.some((tag) => labelsByLemma.get(lemma)?.has(tag)))
      path = uncertainTypedPathToConcrete(direct);
  }
  if (!path) continue;
  if (reason === "UNRESOLVED_BARE") reachableBareDecls.add(direct);
  const key = `${lemma}\t${direct}\t${path.join(" → ")}`;
  const reasons = reachableUnresolved.get(key) ?? new Set<string>();
  reasons.add(reason);
  reachableUnresolved.set(key, reasons);
}
for (const [key, reasons] of [...reachableUnresolved].sort(([a], [b]) => a.localeCompare(b))) {
  console.error(`UNRESOLVED\t${key}\t${[...reasons].sort().join(",")}`);
}
for (const line of [...genericUnresolved].sort()) console.error(`UNRESOLVED\t${line}\t多相のクラス射影`);
console.error(`査定済み ${assessed.size} 件、未査定 ${unassessed.length} 件、迂回 ${violationKeys.size} 組（直接使用 ${bypassDirect.size} 件、台帳に無い ${new Set(newViolations.map(ledgerKey)).size} 組、直したのに台帳に残る ${staleLedger.length} 行）、型未判定 ${reachableUnresolved.size + genericUnresolved.size} 件（直接使用 ${reachableUnresolved.size + genericUnresolved.size} 件）、裸の多相補題 ${bareDecls.size} 宣言（具体版から到達 ${reachableBareDecls.size} 宣言）`);
if (unassessed.length || newViolations.length || staleLedger.length || reachableUnresolved.size || genericUnresolved.size) process.exit(1);
console.log(ledger.size
  ? `OK: 本文の証明付き主張を全て査定し、具体版から mathlib への迂回は台帳の ${ledger.size} 行と一致する`
  : "OK: 本文の証明付き主張を全て査定し、具体版から mathlib への迂回が無い");
