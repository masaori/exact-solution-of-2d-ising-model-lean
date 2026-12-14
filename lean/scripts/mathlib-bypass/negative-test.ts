// 別の本文主張の具体版を正しく引用した後続を誤検出せず、補助宣言経由の代用は検出する。
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const work = mkdtempSync(join(tmpdir(), "mathlib-bypass-"));
try {
  const content = join(work, "content");
  mkdirSync(content);
  writeFileSync(join(content, "blocks.ts"), `export const blocks = ${JSON.stringify([
    { id: "assoc", kind: "claim", labels: ["mat_mult_associative"], lean: ["Ising2D.assoc"], proof: ["step"] },
    { id: "other", kind: "claim", labels: ["other_claim"], lean: ["Ising2D.other"], proof: ["step"] },
    { id: "premise", kind: "theorem", labels: ["trigonometric_premise"], lean: [], statement: ["step"] },
    { id: "embedded", kind: "definition", labels: ["complex_absolute_value"], lean: ["Ising2D.abs"],
      statement: [{ type: "displayMath", tex: "x²+y² ≥ 0 \\because squares are nonnegative" }] },
    { id: "plain", kind: "definition", labels: ["plain_definition"], lean: [],
      statement: [{ type: "displayMath", tex: "x := 0" }] },
  ])};\n`);
  const pairs = join(work, "pairs.tsv");
  writeFileSync(pairs, "mat_mult_associative\tMatrix.mul_assoc\n");
  const reviewed = join(work, "reviewed.tsv");
  writeFileSync(reviewed, "");
  const deps = join(work, "deps.tsv");
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.assoc",
    "CONCRETE\tIsing2D.other",
    "USES\tIsing2D.other\tIsing2D.assoc",
    "EXTERNAL\tIsing2D.assoc\tMatrix.mul_assoc",
    "MATHLIB_THEOREM\tMatrix.mul_assoc",
  ].join("\n") + "\n");
  const result = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (result.status !== 1 || !result.stdout.includes("BYPASS\tmat_mult_associative\tMatrix.mul_assoc\tIsing2D.assoc\tIsing2D.assoc") ||
      result.stdout.includes("Ising2D.other")) throw new Error(`境界の負テストが失敗: ${result.stdout} ${result.stderr}`);
  writeFileSync(pairs, "complex_absolute_value\tComplex.normSq_nonneg\n");
  writeFileSync(deps, "CONCRETE\tIsing2D.abs\nEXTERNAL\tIsing2D.abs\tComplex.normSq_nonneg\nMATHLIB_THEOREM\tComplex.normSq_nonneg\n");
  const embedded = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (embedded.status !== 1 || !embedded.stdout.includes("BYPASS\tcomplex_absolute_value\tComplex.normSq_nonneg\tIsing2D.abs\tIsing2D.abs")) {
    throw new Error(`定義の記述内の証明を見落とした: ${embedded.stdout} ${embedded.stderr}`);
  }
  writeFileSync(pairs, "plain_definition\tComplex.normSq_nonneg\n");
  const plain = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (plain.status !== 1 || !plain.stderr.includes("証明を持つ本文の主張ではない")) {
    throw new Error(`証明のない定義を証明として扱った: ${plain.stdout} ${plain.stderr}`);
  }
  writeFileSync(pairs, "mat_mult_associative\tMatrix.mul_assoc\n");
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.assoc",
    "CONCRETE\tIsing2D.other",
    "USES\tIsing2D.other\tIsing2D.helper",
    "USES\tIsing2D.helper\tIsing2D.assoc",
    "EXTERNAL\tIsing2D.helper\tMatrix.mul_assoc",
    "MATHLIB_THEOREM\tMatrix.mul_assoc",
  ].join("\n") + "\n");
  const indirect = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (indirect.status !== 1 || !indirect.stdout.includes("BYPASS\tmat_mult_associative\tMatrix.mul_assoc\tIsing2D.other\tIsing2D.helper")) {
    throw new Error(`補助宣言の負テストが失敗: ${indirect.stdout} ${indirect.stderr}`);
  }
  writeFileSync(deps, "CONCRETE\tIsing2D.other\nUSES\tIsing2D.other\tIsing2D.assoc\nMATHLIB_THEOREM\tMatrix.mul_assoc\n");
  const clean = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (clean.status !== 0 || clean.stdout.trim() !== "") {
    throw new Error(`正のテストが失敗: ${clean.stdout} ${clean.stderr}`);
  }
  writeFileSync(pairs, "# INVENTORY_INCOMPLETE: semantic review pending\nmat_mult_associative\tMatrix.mul_assoc\n");
  const incomplete = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (incomplete.status !== 1 || !incomplete.stderr.includes("網羅性が未確認")) {
    throw new Error(`未完の表を通してしまった: ${incomplete.stdout} ${incomplete.stderr}`);
  }
  writeFileSync(pairs, "mat_mult_associative\tMatrix.mul_assoc\n");
  writeFileSync(deps, "CONCRETE\tIsing2D.other\nEXTERNAL\tIsing2D.other\tReal.cos_neg\nMATHLIB_THEOREM\tReal.cos_neg\n");
  const unknown = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (unknown.status !== 1 || !unknown.stdout.includes("UNREVIEWED\tReal.cos_neg")) {
    throw new Error(`未分類の定理を通してしまった: ${unknown.stdout} ${unknown.stderr}`);
  }
  writeFileSync(reviewed, "Real.cos_neg\tPREMISE\ttrigonometric_premise\t本文が証明せずに使う余弦の偶性\n");
  const premise = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (premise.status !== 0 || premise.stdout.trim() !== "") {
    throw new Error(`確認済みの前提を拒んだ: ${premise.stdout} ${premise.stderr}`);
  }
  writeFileSync(reviewed, "Finset.sum_range_succ\tPREMISE\ttrigonometric_premise\t複素数有限和の終端を分ける式\tComplex\n");
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tFinset.sum_range_succ",
    "MATHLIB_THEOREM\tFinset.sum_range_succ",
    "TYPE_USE\tIsing2D.other\tFinset.sum_range_succ\tComplex",
  ].join("\n") + "\n");
  const complexSum = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (complexSum.status !== 0) throw new Error(`複素数有限和の定義を拒んだ: ${complexSum.stdout} ${complexSum.stderr}`);
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tFinset.sum_range_succ",
    "MATHLIB_THEOREM\tFinset.sum_range_succ",
    "TYPE_USE\tIsing2D.other\tFinset.sum_range_succ\tComplex",
    "TYPE_USE\tIsing2D.other\tFinset.sum_range_succ\tReal",
  ].join("\n") + "\n");
  const realSum = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (realSum.status !== 1 || !realSum.stdout.includes("UNREVIEWED_USE\tFinset.sum_range_succ\tIsing2D.other\tIsing2D.other\tReal")) {
    throw new Error(`実数有限和を複素数の定義で許した: ${realSum.stdout} ${realSum.stderr}`);
  }
  writeFileSync(reviewed,
    "Finset.sum_range_succ\tPREMISE\ttrigonometric_premise\t複素数有限和の終端を分ける式\tComplex\n" +
    "Finset.sum_range_succ\tPREMISE\ttrigonometric_premise\t実数有限和の終端を分ける式\tReal\n");
  const bothTypes = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (bothTypes.status !== 0 || bothTypes.stdout.trim() !== "") {
    throw new Error(`別の型を個別に分類した有限和を拒んだ: ${bothTypes.stdout} ${bothTypes.stderr}`);
  }
  writeFileSync(reviewed,
    "Finset.sum_range_succ\tPREMISE\ttrigonometric_premise\t複素数有限和の終端を分ける式\tComplex\n" +
    "Finset.sum_range_succ\tPREMISE\ttrigonometric_premise\t複素数有限和の終端を分ける式\tComplex\n");
  const duplicateType = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (duplicateType.status === 0 || !duplicateType.stderr.includes("重複分類")) {
    throw new Error(`同じ型の重複分類を許した: ${duplicateType.stdout} ${duplicateType.stderr}`);
  }
  writeFileSync(reviewed, "Finset.sum_range_succ\tPREMISE\ttrigonometric_premise\t複素数有限和の終端を分ける式\tComplex\n");
  writeFileSync(deps, "CONCRETE\tIsing2D.other\nEXTERNAL\tIsing2D.other\tFinset.sum_range_succ\nMATHLIB_THEOREM\tFinset.sum_range_succ\n");
  const missingType = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (missingType.status !== 1 || !missingType.stdout.includes("UNREVIEWED_USE\tFinset.sum_range_succ\tIsing2D.other\tIsing2D.other\t?")) {
    throw new Error(`型の記録がない利用を許した: ${missingType.stdout} ${missingType.stderr}`);
  }
  writeFileSync(join(content, "typed.ts"), `export const typed = ${JSON.stringify([
    { id: "real_sum", kind: "claim", labels: ["finite_sum_of_real_sums"], lean: [], proof: ["step"] },
    { id: "complex_sum", kind: "claim", labels: ["finite_sum_of_complex_sums"], lean: [], proof: ["step"] },
  ])};\n`);
  writeFileSync(pairs,
    "finite_sum_of_real_sums\tFinset.sum_add_distrib\tReal\n" +
    "finite_sum_of_complex_sums\tFinset.sum_add_distrib\tComplex\n");
  writeFileSync(reviewed, "");
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tFinset.sum_add_distrib",
    "MATHLIB_THEOREM\tFinset.sum_add_distrib",
    "TYPE_USE\tIsing2D.other\tFinset.sum_add_distrib\tReal",
  ].join("\n") + "\n");
  const realPair = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (realPair.status !== 1 || !realPair.stdout.includes("BYPASS\tfinite_sum_of_real_sums") ||
      realPair.stdout.includes("BYPASS\tfinite_sum_of_complex_sums")) {
    throw new Error(`実数の和を複素数の主張へ誤って対応させた: ${realPair.stdout} ${realPair.stderr}`);
  }
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tFinset.sum_add_distrib",
    "MATHLIB_THEOREM\tFinset.sum_add_distrib",
    "TYPE_USE\tIsing2D.other\tFinset.sum_add_distrib\tMatrix.Complex",
  ].join("\n") + "\n");
  const otherPair = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (otherPair.status !== 1 || !otherPair.stdout.includes("UNREVIEWED_USE\tFinset.sum_add_distrib\tIsing2D.other\tIsing2D.other\tMatrix.Complex") ||
      otherPair.stdout.includes("BYPASS\t")) {
    throw new Error(`表にない型の有限和を許した: ${otherPair.stdout} ${otherPair.stderr}`);
  }
  writeFileSync(pairs, "other_claim\tMatrix.conjTranspose_one\tMatrix.Fin2.Complex\n");
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tMatrix.conjTranspose_one",
    "MATHLIB_THEOREM\tMatrix.conjTranspose_one",
    "TYPE_USE\tIsing2D.other\tMatrix.conjTranspose_one\tMatrix.Other",
  ].join("\n") + "\n");
  const otherDimension = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (otherDimension.status !== 1 || !otherDimension.stdout.includes("UNREVIEWED_USE\tMatrix.conjTranspose_one") ||
      otherDimension.stdout.includes("BYPASS\t")) {
    throw new Error(`2 次でない行列を本文の 2 次行列の主張に対応させた: ${otherDimension.stdout} ${otherDimension.stderr}`);
  }
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tMatrix.conjTranspose_one",
    "MATHLIB_THEOREM\tMatrix.conjTranspose_one",
    "TYPE_USE\tIsing2D.other\tMatrix.conjTranspose_one\tMatrix.Fin2.Complex",
  ].join("\n") + "\n");
  const exactDimension = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (exactDimension.status !== 1 || !exactDimension.stdout.includes("BYPASS\tother_claim\tMatrix.conjTranspose_one")) {
    throw new Error(`2 次の複素行列を検出しなかった: ${exactDimension.stdout} ${exactDimension.stderr}`);
  }
  writeFileSync(pairs, "other_claim\tMatrix.mulVec_zero\tMatrix.Complex\n");
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tMatrix.mulVec_zero",
    "MATHLIB_THEOREM\tMatrix.mulVec_zero",
    "TYPE_USE\tIsing2D.other\tMatrix.mulVec_zero\tMatrix.Real",
  ].join("\n") + "\n");
  const realZeroColumn = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (realZeroColumn.status !== 1 || !realZeroColumn.stdout.includes("UNREVIEWED_USE\tMatrix.mulVec_zero") ||
      realZeroColumn.stdout.includes("BYPASS\t")) {
    throw new Error(`実行列の零列を複素行列の主張で許した: ${realZeroColumn.stdout} ${realZeroColumn.stderr}`);
  }
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tMatrix.mulVec_zero",
    "MATHLIB_THEOREM\tMatrix.mulVec_zero",
    "TYPE_USE\tIsing2D.other\tMatrix.mulVec_zero\tMatrix.Complex",
  ].join("\n") + "\n");
  const complexZeroColumn = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (complexZeroColumn.status !== 1 || !complexZeroColumn.stdout.includes("BYPASS\tother_claim\tMatrix.mulVec_zero")) {
    throw new Error(`複素行列の零列への作用を検出しなかった: ${complexZeroColumn.stdout} ${complexZeroColumn.stderr}`);
  }
  writeFileSync(pairs, "mat_mult_associative\tMatrix.mul_assoc\n");
  writeFileSync(reviewed,
    "Matrix.det_fin_two\tPREMISE\ttrigonometric_premise\t2 次複素行列の行列式の定義\tMatrix.Fin2.Complex\n");
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tMatrix.det_fin_two",
    "MATHLIB_THEOREM\tMatrix.det_fin_two",
    "TYPE_USE\tIsing2D.other\tMatrix.det_fin_two\tMatrix.Other",
  ].join("\n") + "\n");
  const otherDet = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (otherDet.status !== 1 || !otherDet.stdout.includes("UNREVIEWED_USE\tMatrix.det_fin_two")) {
    throw new Error(`複素数以外の 2 次行列式を許した: ${otherDet.stdout} ${otherDet.stderr}`);
  }
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.other",
    "EXTERNAL\tIsing2D.other\tMatrix.det_fin_two",
    "MATHLIB_THEOREM\tMatrix.det_fin_two",
    "TYPE_USE\tIsing2D.other\tMatrix.det_fin_two\tMatrix.Fin2.Complex",
  ].join("\n") + "\n");
  const exactDet = spawnSync("node", [join(here, "check.ts"), pairs, reviewed, deps, content], { encoding: "utf8" });
  if (exactDet.status !== 0 || exactDet.stdout.trim() !== "") {
    throw new Error(`2 次複素行列式の定義を拒んだ: ${exactDet.stdout} ${exactDet.stderr}`);
  }
  console.log("OK: mathlib 迂回の検査の境界・補助宣言・未分類の定理・網羅性の未確認");
} finally {
  rmSync(work, { recursive: true, force: true });
}
