// 本文の主張と同内容の外部補題を、具体版の証明が直接・補助宣言経由で使わないことを調べる。
// 別の本文の主張に対応した具体版へ達したら止める。その具体版の中身はその主張を起点として別に調べる。
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const [pairsPath, reviewedPath, dumpPath, contentDir] = process.argv.slice(2);
if (!pairsPath || !reviewedPath || !dumpPath || !contentDir) {
  console.error("使い方: node check.ts <主張と補題の表> <前提・別内容の分類> <Lean の依存> <本文のディレクトリ>");
  process.exit(2);
}

type Block = { name: string; kind: string; lean: string[]; hasProof: boolean };
function hasStatementProof(value: unknown): boolean {
  if (Array.isArray(value)) return value.some(hasStatementProof);
  if (!value || typeof value !== "object") return false;
  const node = value as Record<string, unknown>;
  if (node.type === "displayMath" && typeof node.tex === "string" && node.tex.includes("\\because")) return true;
  return Object.values(node).some(hasStatementProof);
}
const blocks = new Map<string, Block>();
const byDeclaration = new Map<string, Block>();
const seenIds = new Set<string>();
for (const file of readdirSync(contentDir).filter((x) => x.endsWith(".ts")).sort()) {
  const mod = await import(resolve(join(contentDir, file)));
  for (const value of Object.values(mod)) {
    if (!Array.isArray(value)) continue;
    for (const raw of value) {
      if (!raw || typeof raw !== "object" || !Array.isArray(raw.labels) || raw.labels.length === 0 ||
          !["definition", "claim", "theorem"].includes(raw.kind)) continue;
      if (seenIds.has(raw.id)) continue;
      seenIds.add(raw.id);
      const block: Block = { name: raw.labels[0], kind: raw.kind, lean: raw.lean ?? [],
        hasProof: (Array.isArray(raw.proof) && raw.proof.length > 0) || hasStatementProof(raw.statement) };
      for (const label of raw.labels) {
        if (blocks.has(label)) throw new Error(`本文のラベルが重複: ${label}`);
        blocks.set(label, block);
      }
      for (const declaration of block.lean) {
        const previous = byDeclaration.get(declaration);
        if (previous && previous !== block) throw new Error(`具体版の宣言が二つの主張に対応: ${declaration}`);
        byDeclaration.set(declaration, block);
      }
    }
  }
}

const pairs = new Map<string, Set<string>>();
const pairTypes = new Map<string, Map<string, string>>();
const pairLines = readFileSync(pairsPath, "utf8").split("\n");
const incompleteInventory = pairLines.some((line) => line.startsWith("# INVENTORY_INCOMPLETE:"));
for (const [index, line] of pairLines.entries()) {
  if (!line || line.startsWith("#")) continue;
  const parts = line.split("\t");
  if (![2, 3].includes(parts.length) || !parts.every(Boolean) ||
      !/^[A-Za-z0-9_.]+$/.test(parts[1]) ||
      (parts[2] && !["Complex", "Real", "Matrix.Complex", "Matrix.Fin2.Complex", "Matrix.Real", "Matrix.Other", "Int", "Nat"].includes(parts[2]))) {
    throw new Error(`主張と補題の表の形式が違う: ${index + 1} 行目`);
  }
  const [label, theorem, type] = parts;
  const block = blocks.get(label);
  if (!block || !block.hasProof) {
    throw new Error(`証明を持つ本文の主張ではない: ${label}`);
  }
  const set = pairs.get(label) ?? new Set<string>();
  if (set.has(theorem)) throw new Error(`主張と補題の組が重複: ${label} ${theorem}`);
  set.add(theorem);
  pairs.set(label, set);
  if (type) {
    const types = pairTypes.get(label) ?? new Map<string, string>();
    types.set(theorem, type);
    pairTypes.set(label, types);
  }
}
if (pairs.size === 0) throw new Error("主張と補題の表が空");
const labelsByTheorem = new Map<string, Set<string>>();
for (const [label, targets] of pairs) {
  for (const theorem of targets) {
    const labels = labelsByTheorem.get(theorem) ?? new Set<string>();
    labels.add(label);
    labelsByTheorem.set(theorem, labels);
  }
}

const reviewed = new Map<string, { category: string; paper: string; reason: string; type?: string }[]>();
for (const [index, line] of readFileSync(reviewedPath, "utf8").split("\n").entries()) {
  if (!line || line.startsWith("#")) continue;
  const parts = line.split("\t");
  if (![4, 5].includes(parts.length) || !parts.every(Boolean) || !/^[A-Za-z0-9_.]+$/.test(parts[0]) ||
      !["PREMISE", "DIFFERENT"].includes(parts[1]) || parts[3].trim().length < 8) {
    throw new Error(`前提・別内容の分類の形式が違う: ${index + 1} 行目`);
  }
  const [theorem, category, paper, reason, type] = parts;
  const entries = reviewed.get(theorem) ?? [];
  if (labelsByTheorem.has(theorem) || entries.some((entry) => !entry.type || entry.type === type) ||
      (entries.length > 0 && !type)) {
    throw new Error(`同じ mathlib 定理を重複分類: ${theorem}`);
  }
  const block = blocks.get(paper);
  if (category === "PREMISE" && (!block || (block.kind !== "definition" && block.hasProof))) {
    throw new Error(`本文の無証明の前提ではない: ${paper}`);
  }
  if (category === "DIFFERENT" && paper !== "-") {
    throw new Error(`別内容の分類の本文欄は - とする: ${theorem}`);
  }
  if (type && (category !== "PREMISE" || !["Complex", "Real", "Matrix.Complex", "Matrix.Fin2.Complex", "Matrix.Real", "Matrix.Other", "Int", "Nat"].includes(type))) {
    throw new Error(`型付きの前提の分類が違う: ${theorem}`);
  }
  reviewed.set(theorem, [...entries, { category, paper, reason, type }]);
}

const concrete = new Set<string>();
const modules = new Map<string, string>();
const uses = new Map<string, Set<string>>();
const external = new Map<string, Set<string>>();
const typeUses = new Map<string, Map<string, Set<string>>>();
const mathlibTheorems = new Set<string>();
for (const [index, line] of readFileSync(dumpPath, "utf8").split("\n").entries()) {
  if (!line) continue;
  const parts = line.split("\t");
  if (parts.length < 2 || parts.length > 4 || !parts.every(Boolean)) {
    throw new Error(`Lean の依存の形式が違う: ${index + 1} 行目`);
  }
  const [kind, from, to] = parts;
  if (kind === "CONCRETE" && parts.length === 2) concrete.add(from);
  else if (kind === "MATHLIB_THEOREM" && parts.length === 2) mathlibTheorems.add(from);
  else if (kind === "MODULE" && parts.length === 3) modules.set(from, to!);
  else if (kind === "USES" && parts.length === 3) {
    const set = uses.get(from) ?? new Set<string>(); set.add(to!); uses.set(from, set);
  } else if (kind === "EXTERNAL" && parts.length === 3) {
    const set = external.get(from) ?? new Set<string>(); set.add(to!); external.set(from, set);
  } else if (kind === "TYPE_USE" && parts.length === 4) {
    const byTheorem = typeUses.get(from) ?? new Map<string, Set<string>>();
    const set = byTheorem.get(to!) ?? new Set<string>(); set.add(parts[3]); byTheorem.set(to!, set);
    typeUses.set(from, byTheorem);
  } else throw new Error(`Lean の依存の種類が違う: ${index + 1} 行目`);
}
if (concrete.size === 0) throw new Error("Lean の具体版の宣言がない");
if (mathlibTheorems.size === 0) throw new Error("mathlib の定理名が依存一覧にない");

const violations = new Set<string>();
const unreviewedUses = new Set<string>();
const usedMathlibTheorems = new Set<string>();
for (const start of concrete) {
  const owner = byDeclaration.get(start);
  const seen = new Set<string>();
  const stack = [start];
  while (stack.length) {
    const current = stack.pop()!;
    if (seen.has(current)) continue;
    seen.add(current);
    const boundary = byDeclaration.get(current);
    if (current !== start && boundary && boundary !== owner) continue;
    for (const theorem of external.get(current) ?? []) {
      if (mathlibTheorems.has(theorem)) usedMathlibTheorems.add(theorem);
      const classifications = reviewed.get(theorem) ?? [];
      if (classifications.some((entry) => entry.type)) {
        const actualTypes = typeUses.get(current)?.get(theorem);
        if (!actualTypes?.size) unreviewedUses.add([theorem, start, current, "?"].join("\t"));
        else for (const actual of actualTypes) {
          if (!classifications.some((entry) => entry.type === actual))
            unreviewedUses.add([theorem, start, current, actual].join("\t"));
        }
      }
      for (const label of labelsByTheorem.get(theorem) ?? []) {
        const requiredType = pairTypes.get(label)?.get(theorem);
        if (requiredType) {
          const actualTypes = typeUses.get(current)?.get(theorem);
          if (!actualTypes?.size) {
            unreviewedUses.add([theorem, start, current, "?"].join("\t"));
            continue;
          }
          for (const actual of actualTypes) {
            if (actual !== requiredType &&
                ![...(labelsByTheorem.get(theorem) ?? [])].some((candidate) =>
                  pairTypes.get(candidate)?.get(theorem) === actual))
              unreviewedUses.add([theorem, start, current, actual].join("\t"));
          }
          if (!actualTypes.has(requiredType)) continue;
        }
        violations.add([label, theorem, start, current,
          modules.get(start) ?? "?", modules.get(current) ?? "?"].join("\t"));
      }
    }
    for (const next of uses.get(current) ?? []) stack.push(next);
  }
}
for (const row of [...violations].sort()) console.log(`BYPASS\t${row}`);
for (const row of [...unreviewedUses].sort()) console.log(`UNREVIEWED_USE\t${row}`);
const unreviewed = [...usedMathlibTheorems].filter((name) =>
  !labelsByTheorem.has(name) && !reviewed.has(name)).sort();
for (const name of unreviewed) console.log(`UNREVIEWED\t${name}`);
const violatingDeclarations = new Set([...violations].map((row) => row.split("\t")[2]));
console.error(`具体版 ${concrete.size} 宣言、表 ${[...pairs.values()].reduce((n, s) => n + s.size, 0)} 組、迂回する具体版 ${violatingDeclarations.size} 宣言（組 ${violations.size}）、型が表の分類と合わない利用 ${unreviewedUses.size} 件、未分類の mathlib 定理 ${unreviewed.length} 件`);
if (violations.size || unreviewedUses.size || unreviewed.length) process.exit(1);
if (incompleteInventory) {
  console.error("NG: 本文の主張と mathlib 補題の対応表の網羅性が未確認");
  process.exit(1);
}
