import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { spawnSync } from "node:child_process";

const checker = join(dirname(new URL(import.meta.url).pathname), "check.ts");
const table = join(dirname(new URL(import.meta.url).pathname), "proved-claim-mathlib-lemmas.tsv");
const temp = mkdtempSync(join(tmpdir(), "no-mathlib-bypass-"));

function runCase(name: string, input: {
  labels: string[];
  leanByLabel?: Record<string, string[]>;
  definitions?: Array<{ label: string; lean: string }>;
  pairs: string;
  noEquivalent?: string;
  declarations: string;
  external: string;
}, expectedExit: number, expectedText: string,
expectedLines?: { bypass?: number; unresolved?: number }): void {
  const directory = join(temp, name);
  const content = join(directory, "content");
  mkdirSync(content, { recursive: true });
  writeFileSync(join(content, "claims.ts"),
    `export default ${JSON.stringify([
      ...input.labels.map((label) => ({ kind: "claim", labels: [label], lean: input.leanByLabel?.[label] ?? ["Ising2D.example"], proof: [{}] })),
      ...(input.definitions ?? []).map(({ label, lean }) => ({ kind: "definition", labels: [label], lean: [lean] })),
    ])};\n`);
  const pairs = join(directory, "pairs.tsv");
  const noEquivalent = join(directory, "no-equivalent.tsv");
  const declarations = join(directory, "lean.tsv");
  const external = join(directory, "external.tsv");
  writeFileSync(pairs, input.pairs);
  writeFileSync(noEquivalent, input.noEquivalent ?? "");
  writeFileSync(declarations, input.declarations);
  writeFileSync(external, input.external);

  const result = spawnSync(process.execPath,
    [checker, pairs, noEquivalent, declarations, external, content],
    { encoding: "utf8" });
  assert.equal(result.status, expectedExit, `${name}: ${result.stderr}\n${result.stdout}`);
  assert.match(result.stderr + result.stdout, new RegExp(expectedText), name);
  if (expectedLines?.bypass !== undefined) {
    assert.equal((result.stderr.match(/^BYPASS\t/gm) ?? []).length, expectedLines.bypass, name);
  }
  if (expectedLines?.unresolved !== undefined) {
    assert.equal((result.stderr.match(/^UNRESOLVED\t/gm) ?? []).length, expectedLines.unresolved, name);
  }
}

try {
  const declaration = "DECL\tIsing2D.example\tIsing2D.Test\ttheorem\t1\t\n";
  runCase("direct", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tMatrix.mul_assoc\t4:Complex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.mul_assoc\tComplex\n",
  }, 1, "BYPASS.*Matrix\\.mul_assoc");

  runCase("through-helper", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration +
      "DECL\tIsing2D.helper\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.helper\n",
    external: "USES\tIsing2D.helper\tmul_assoc\tMatrixComplex\n",
  }, 1, "BYPASS.*Ising2D\\.example → Ising2D\\.helper");

  runCase("unrelated-claim-does-not-inherit-bypass", {
    labels: ["mat_mult_associative", "another_proved_claim"],
    leanByLabel: { mat_mult_associative: ["Ising2D.example"], another_proved_claim: ["Ising2D.other"] },
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    noEquivalent: "another_proved_claim\tno matching mathlib lemma\n",
    declarations: declaration + "DECL\tIsing2D.other\tIsing2D.Test\ttheorem\t1\t\n",
    external: "USES\tIsing2D.other\tmul_assoc\tMatrixComplex\n",
  }, 0, "OK: 本文の証明付き主張を全て査定");

  runCase("cited-claim-is-a-proof-boundary", {
    labels: ["mat_mult_associative", "another_proved_claim"],
    leanByLabel: { mat_mult_associative: ["Ising2D.example"], another_proved_claim: ["Ising2D.other"] },
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    noEquivalent: "another_proved_claim\tits separate proof has no matching lemma\n",
    declarations: declaration + "DECL\tIsing2D.other\tIsing2D.Test\ttheorem\t1\t\n" +
      "USES\tIsing2D.example\tIsing2D.other\n",
    external: "USES\tIsing2D.other\tmul_assoc\tMatrixComplex\n",
  }, 0, "OK: 本文の証明付き主張を全て査定");

  runCase("definition-body-is-not-a-proof-boundary", {
    labels: ["mat_mult_associative"],
    definitions: [{ label: "auxiliary_definition", lean: "Ising2D.defined" }],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration + "DECL\tIsing2D.defined\tIsing2D.Test\tother\t1\t\n" +
      "USES\tIsing2D.example\tIsing2D.defined\n",
    external: "USES\tIsing2D.defined\tmul_assoc\tMatrixComplex\n",
  }, 1, "BYPASS.*Ising2D\\.example → Ising2D\\.defined");

  runCase("shared-direct-use-has-one-path", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration +
      "DECL\tIsing2D.second\tIsing2D.Test\ttheorem\t1\t\n" +
      "DECL\tIsing2D.helper\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.helper\n" +
      "USES\tIsing2D.second\tIsing2D.helper\n",
    external: "USES\tIsing2D.helper\tmul_assoc\tMatrixComplex\n",
  }, 1, "直接使用 1 件", { bypass: 1 });

  runCase("shared-unresolved-use-has-one-path", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration +
      "DECL\tIsing2D.second\tIsing2D.Test\ttheorem\t1\t\n" +
      "DECL\tIsing2D.helper\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.helper\n" +
      "USES\tIsing2D.second\tIsing2D.helper\n",
    external: "USES\tIsing2D.helper\tmul_assoc\tUNRESOLVED_BARE\n" +
      "USES\tIsing2D.helper\tmul_assoc\tUNRESOLVED_TYPE\n",
  }, 1, "裸の多相補題 1 宣言", { unresolved: 1 });

  runCase("unassessed", {
    labels: ["mat_mult_associative", "another_proved_claim"],
    pairs: "mat_mult_associative\tMatrix.mul_assoc\t4:Complex\n",
    declarations: declaration,
    external: "",
  }, 1, "UNASSESSED.*another_proved_claim");

  runCase("permitted-premise", {
    labels: ["mat_mult_associative", "another_proved_claim"],
    pairs: "mat_mult_associative\tMatrix.mul_assoc\t4:Complex\n",
    noEquivalent: "another_proved_claim\tno matching mathlib lemma\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tReal.cos_zero\t-\n",
  }, 0, "OK: 本文の証明付き主張を全て査定");

  for (const [index, line] of readFileSync(table, "utf8").split("\n")
    .filter((row) => row && !row.startsWith("#")).entries()) {
    const [label, lemma, guard] = line.split("\t");
    const tag = guard === "-" ? "-" : guard.split(",").map((part) => part.split(":")[1]).join(",");
    runCase(`table-pair-${index}`, {
      labels: [label], pairs: `${line}\n`, declarations: declaration,
      external: `USES\tIsing2D.example\t${lemma}\t${tag}\n`,
    }, 1, `BYPASS.*${lemma.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
  }

  runCase("scalar-associativity-does-not-match-matrix", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tmul_assoc\tReal\n",
  }, 0, "OK: 本文の証明付き主張を全て査定");

  runCase("integer-power-bound-matches-integer", {
    labels: ["power_of_two_in_integers_is_at_least_one"],
    pairs: "power_of_two_in_integers_is_at_least_one\tone_le_pow₀\t0:Int\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tone_le_pow₀\tInt\n",
  }, 1, "BYPASS.*one_le_pow₀");

  for (const type of ["Real", "Complex"]) {
    runCase(`integer-power-bound-rejects-${type}`, {
      labels: ["power_of_two_in_integers_is_at_least_one"],
      pairs: "power_of_two_in_integers_is_at_least_one\tone_le_pow₀\t0:Int\n",
      declarations: declaration,
      external: `USES\tIsing2D.example\tone_le_pow₀\t${type}\n`,
    }, 0, "OK: 本文の証明付き主張を全て査定");
  }

  runCase("inductive-type-associativity-does-not-match-matrix", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tmul_assoc\tOther\n",
  }, 0, "OK: 本文の証明付き主張を全て査定");

  runCase("matrix-sum-does-not-match-real-sum", {
    labels: ["finite_sum_of_negated_real_numbers"],
    pairs: "finite_sum_of_negated_real_numbers\tFinset.sum_neg_distrib\t1:Real\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tFinset.sum_neg_distrib\tMatrixComplex\n",
  }, 0, "OK: 本文の証明付き主張を全て査定");

  runCase("multiple-type-guards-match", {
    labels: ["transpose_of_matrix_scalar_multiple"],
    pairs: "transpose_of_matrix_scalar_multiple\tMatrix.transpose_smul\t2:Complex,3:Complex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.transpose_smul\tComplex,Complex\n",
  }, 1, "BYPASS.*Matrix\\.transpose_smul");

  runCase("multiple-type-guards-reject-other-coefficient", {
    labels: ["transpose_of_matrix_scalar_multiple"],
    pairs: "transpose_of_matrix_scalar_multiple\tMatrix.transpose_smul\t2:Complex,3:Complex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.transpose_smul\tOther,Complex\n",
  }, 0, "OK: 本文の証明付き主張を全て査定");

  runCase("multiple-type-guards-reject-duplicate-position", {
    labels: ["transpose_of_matrix_scalar_multiple"],
    pairs: "transpose_of_matrix_scalar_multiple\tMatrix.transpose_smul\t2:Complex,2:Complex\n",
    declarations: declaration,
    external: "",
  }, 1, "主張と補題の表の行が不正");

  runCase("unknown-type-fails", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tmul_assoc\tUNRESOLVED\n",
  }, 1, "UNRESOLVED.*mul_assoc");

  runCase("invalid-type-tag-fails", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tmul_assoc\tUnknownTag\n",
  }, 1, "mathlib の使用の書き出しが不正");
} finally {
  rmSync(temp, { recursive: true, force: true });
}

console.log("OK: 迂回・未査定・正当な前提の合成入力");
