import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { spawn } from "node:child_process";
import { availableParallelism } from "node:os";

const checker = join(dirname(new URL(import.meta.url).pathname), "check.ts");
const table = join(dirname(new URL(import.meta.url).pathname), "proved-claim-mathlib-lemmas.tsv");
const temp = mkdtempSync(join(tmpdir(), "no-mathlib-bypass-"));

/** 合成入力ごとに別のディレクトリを使うので、互いに影響しない。溜めておき、最後に並べて走らせる。 */
const caseNames: string[] = [];
const cases: (() => Promise<void>)[] = [];

function runChecker(args: string[]): Promise<{ status: number | null; stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, args, { stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.setEncoding("utf8").on("data", (chunk: string) => { stdout += chunk; });
    child.stderr.setEncoding("utf8").on("data", (chunk: string) => { stderr += chunk; });
    child.on("error", reject);
    child.on("close", (status) => resolve({ status, stdout, stderr }));
  });
}

function runCase(name: string, input: {
  labels: string[];
  pairs: string;
  noEquivalent?: string;
  declarations: string;
  external: string;
  typeFlow?: string;
  generic?: string;
  lean?: string[];
  ledger?: string;
}, expectedExit: number, expectedText: string,
expectedLines?: { bypass?: number; unresolved?: number }): void {
  caseNames.push(name);
  const directory = join(temp, name);
  const content = join(directory, "content");
  mkdirSync(content, { recursive: true });
  writeFileSync(join(content, "claims.ts"),
    `export default ${JSON.stringify(input.labels.map((label) => ({ kind: "claim", labels: [label], proof: [{}], lean: input.lean ?? ["Ising2D.example"] })))};\n`);
  const pairs = join(directory, "pairs.tsv");
  const noEquivalent = join(directory, "no-equivalent.tsv");
  const declarations = join(directory, "lean.tsv");
  const external = join(directory, "external.tsv");
  const typeFlow = join(directory, "type-flow.tsv");
  const generic = join(directory, "generic.tsv");
  writeFileSync(pairs, input.pairs);
  writeFileSync(noEquivalent, input.noEquivalent ?? "");
  writeFileSync(declarations, input.declarations);
  writeFileSync(external, input.external);
  writeFileSync(typeFlow, input.typeFlow ?? "");
  writeFileSync(generic, input.generic ?? "");
  const ledger = join(directory, "ledger.txt");
  if (input.ledger !== undefined) writeFileSync(ledger, input.ledger);

  cases.push(async () => {
    const result = await runChecker([checker, pairs, noEquivalent, declarations, external, content, typeFlow, generic,
        ...(input.ledger === undefined ? [] : [ledger])]);
    assert.equal(result.status, expectedExit, `${name}: ${result.stderr}\n${result.stdout}`);
    assert.match(result.stderr + result.stdout, new RegExp(expectedText), name);
    if (expectedLines?.bypass !== undefined) {
      assert.equal((result.stderr.match(/^BYPASS\t/gm) ?? []).length, expectedLines.bypass, name);
    }
    if (expectedLines?.unresolved !== undefined) {
      assert.equal((result.stderr.match(/^UNRESOLVED\t/gm) ?? []).length, expectedLines.unresolved, name);
    }
  });
}

try {
  const declaration = "DECL\tIsing2D.example\tIsing2D.Test\ttheorem\t1\t\n";
  for (const [label, lemma] of [
    ["conjugate_transpose_of_identity_matrix_of_order_two", "Matrix.conjTranspose_one"],
    ["transpose_of_identity_matrix_of_order_two", "Matrix.transpose_one"],
  ] as const) {
    const pairs = `${label}\t${lemma}\t0:FinTwoIndex,1:Complex\n`;
    for (const [index, expectedExit, expectedText] of [
      ["FinTwoIndex", 1, `BYPASS\\t${label}\\t${lemma.replaceAll(".", "\\.")}`],
      ["BinaryWordIndex", 0, "査定済み"],
      ["OtherIndex", 0, "査定済み"],
      ["UNRESOLVED_TYPE", 1, `UNRESOLVED.*${lemma.replaceAll(".", "\\.")}`],
    ] as const) {
      runCase(`${lemma}-${index}`, {
        labels: [label], pairs, declarations: declaration,
        external: `USES\tIsing2D.example\t${lemma}\t${index === "UNRESOLVED_TYPE" ? index : `${index},Complex`}\n`,
      }, expectedExit, expectedText,
      { bypass: index === "FinTwoIndex" ? 1 : 0, unresolved: index === "UNRESOLVED_TYPE" ? 1 : 0 });
    }
  }
  const genericProjectionDeclarations = declaration +
    "DECL\tIsing2D.genericHelper\tIsing2D.Test\ttheorem\t0\t\n" +
    "USES\tIsing2D.example\tIsing2D.genericHelper\n";
  const genericProjection =
    "GENERIC\tIsing2D.genericHelper\tmat_mult_associative\tSemigroup.mul_assoc\tMatrixComplex\tAny\n";
  for (const [name, flow, exit, message] of [
    ["generic-projection-complex-matrix", "MatrixComplex", 1, "UNRESOLVED\\tSemigroup\\.mul_assoc"],
    ["generic-projection-real", "MatrixReal", 0, "OK: 本文の証明付き主張"],
    ["generic-projection-unknown", "UNKNOWN", 1, "UNRESOLVED\\tSemigroup\\.mul_assoc"],
  ] as const) {
    runCase(name, {
      labels: ["mat_mult_associative"],
      pairs: "mat_mult_associative\tMatrix.mul_assoc\t4:Complex\n",
      declarations: genericProjectionDeclarations,
      external: "",
      typeFlow: `FLOW\tIsing2D.example\tIsing2D.genericHelper\t${flow}\n`,
      generic: genericProjection,
    }, exit, message);
  }
  for (const [name, desired, shape, flow, exit, message] of [
    ["generic-matrix-addition-complex", "MatrixComplex", "Any", "MatrixComplex", 1,
      "UNRESOLVED\\tAddCommMagma\\.add_comm"],
    ["generic-matrix-addition-real", "MatrixComplex", "Any", "MatrixReal", 0,
      "OK: 本文の証明付き主張"],
    ["generic-coefficient-addition-complex", "Complex", "Matrix", "Complex", 1,
      "UNRESOLVED\\tAddCommMagma\\.add_comm"],
    ["generic-coefficient-addition-real", "Complex", "Matrix", "Real", 0,
      "OK: 本文の証明付き主張"],
    ["generic-alias-ignores-real-parameter", "Complex", "Unknown", "Real", 1,
      "UNRESOLVED\\tAddCommMagma\\.add_comm"],
  ] as const) {
    runCase(name, {
      labels: ["matrix_sum_is_commutative"],
      pairs: "matrix_sum_is_commutative\tadd_comm\t0:MatrixComplex\n",
      declarations: genericProjectionDeclarations,
      external: "",
      typeFlow: `FLOW\tIsing2D.example\tIsing2D.genericHelper\t${flow}\n`,
      generic: `GENERIC\tIsing2D.genericHelper\tmatrix_sum_is_commutative\tAddCommMagma.add_comm\t${desired}\t${shape}\n`,
    }, exit, message);
  }
  const sqrtPairs = readFileSync(table, "utf8").split("\n").filter((line) =>
    line.endsWith("\tReal.sqrt_pos\t-") && !line.startsWith("#"));
  assert.deepEqual(sqrtPairs, ["sqrt_of_positive_real_is_positive\tReal.sqrt_pos\t-"]);
  assert.match(readFileSync(join(dirname(table), "no-mathlib-equivalent.tsv"), "utf8"),
    /^sqrt_of_square_plus_one_is_positive\t.+$/m);
  const sqrtClaims = ["sqrt_of_square_plus_one_is_positive", "sqrt_of_positive_real_is_positive"];
  const sqrtNoEquivalent = "sqrt_of_square_plus_one_is_positive\tno single equivalent lemma\n";
  for (const [name, direct] of [
    ["sqrt-of-matrix-width", "Ising2D.hatFermi_two_sqrt_ne_zero"],
    ["sqrt-of-square-plus-one", "Ising2D.sqrt_of_square_plus_one_is_positive"],
  ]) {
    runCase(name, {
      labels: sqrtClaims,
      pairs: `${sqrtPairs[0]}\n`,
      noEquivalent: sqrtNoEquivalent,
      declarations: `DECL\t${direct}\tIsing2D.Test\ttheorem\t1\t\n`,
      external: `USES\t${direct}\tReal.sqrt_pos\t-\n`,
      lean: [direct],
    }, 1, "BYPASS\\tsqrt_of_positive_real_is_positive\\tReal\\.sqrt_pos", { bypass: 1 });
  }
  const hyperbolicLemmas = ["Real.cosh_pos", "Real.sinh_lt_cosh", "Real.sinh_pos_iff"];
  const hyperbolicRows = readFileSync(table, "utf8").split("\n")
    .filter((line) => hyperbolicLemmas.some((lemma) => line.includes(`\t${lemma}\t-`)));
  assert.deepEqual(hyperbolicRows,
    hyperbolicLemmas.map((lemma) => `cosh_sinh_basic_properties\t${lemma}\t-`));
  assert.match(readFileSync(join(dirname(table), "no-mathlib-equivalent.tsv"), "utf8"),
    /^indexed_hyperbolic_abbreviations_positive\t.+$/m);
  for (const lemma of hyperbolicLemmas) {
    const direct = lemma === "Real.sinh_lt_cosh"
      ? "Ising2D.positive_coupling_tanh_lt_one" : "Ising2D.example";
    runCase(`indexed-hyperbolic-abbreviations-${lemma}`, {
      labels: ["indexed_hyperbolic_abbreviations_positive", "cosh_sinh_basic_properties"],
      pairs: hyperbolicRows.join("\n") + "\n",
      noEquivalent: "indexed_hyperbolic_abbreviations_positive\tno single equivalent lemma\n",
      declarations: `DECL\t${direct}\tIsing2D.Test\ttheorem\t1\t\n`,
      external: `USES\t${direct}\t${lemma}\t-\n`,
      lean: [direct],
    }, 1, `BYPASS\\tcosh_sinh_basic_properties\\t${lemma.replaceAll(".", "\\.")}`,
      { bypass: 1 });
  }
  runCase("matrix-sum-finite-index", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:FinIndex\n" +
      "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n" +
      "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:OtherIndex\n" +
      "sum_over_binary_words_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.sum_apply\tComplex,FinIndex\n",
  }, 1, "BYPASS.*finite_sum_of_matrices_entrywise", { bypass: 1 });
  runCase("matrix-sum-binary-word-index", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:FinIndex\n" +
      "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n" +
      "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:OtherIndex\n" +
      "sum_over_binary_words_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.sum_apply\tComplex,BinaryWordIndex\n",
  }, 1, "BYPASS.*sum_over_binary_words_entrywise", { bypass: 2 });
  runCase("matrix-sum-other-index-still-needs-concrete-proof", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:FinIndex\n" +
      "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n" +
      "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:OtherIndex\n" +
      "sum_over_binary_words_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.sum_apply\tComplex,OtherIndex\n",
  }, 1, "BYPASS.*finite_sum_of_matrices_entrywise", { bypass: 1 });
  runCase("matrix-sum-unknown-index-is-unresolved", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:FinIndex\n" +
      "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n" +
      "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:OtherIndex\n" +
      "sum_over_binary_words_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.sum_apply\tUNRESOLVED_TYPE\n",
  }, 1, "UNRESOLVED.*Matrix\\.sum_apply", { bypass: 0, unresolved: 1 });
  const indexPairs =
    "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:FinIndex\n" +
    "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n" +
    "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:OtherIndex\n" +
    "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:FiniteTypeParam\n" +
    "sum_over_binary_words_entrywise\tMatrix.sum_apply\t2:Complex,3:BinaryWordIndex\n";
  const indexDeclarations =
    "DECL\tIsing2D.example\tIsing2D.Test\ttheorem\t1\t\n" +
    "DECL\tIsing2D.helper\tIsing2D.Test\ttheorem\t1\t\n" +
    "USES\tIsing2D.example\tIsing2D.helper\n";
  runCase("matrix-sum-two-index-specializations", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: indexPairs,
    declarations: indexDeclarations,
    external: "USES\tIsing2D.helper\tMatrix.sum_apply\tUNRESOLVED_TYPE\n",
    typeFlow: "INDEX_FLOW\tIsing2D.example\tIsing2D.helper\tComplex,FinIndex\n" +
      "INDEX_FLOW\tIsing2D.example\tIsing2D.helper\tComplex,OtherIndex\n",
  }, 1, "BYPASS.*finite_sum_of_matrices_entrywise", { bypass: 2, unresolved: 0 });
  runCase("matrix-sum-unknown-call-remains-unresolved", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: indexPairs,
    declarations: indexDeclarations,
    external: "USES\tIsing2D.helper\tMatrix.sum_apply\tUNRESOLVED_TYPE\n",
    typeFlow: "INDEX_FLOW\tIsing2D.example\tIsing2D.helper\tComplex,FinIndex\n" +
      "INDEX_FLOW\tIsing2D.example\tIsing2D.helper\tUNRESOLVED_TYPE\n",
  }, 1, "UNRESOLVED.*Matrix\\.sum_apply", { bypass: 1, unresolved: 1 });
  runCase("matrix-sum-finite-helper-specialized-to-binary-words", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: indexPairs,
    declarations: indexDeclarations,
    external: "USES\tIsing2D.helper\tMatrix.sum_apply\tComplex,FiniteTypeParam\n",
    typeFlow: "INDEX_FLOW\tIsing2D.example\tIsing2D.helper\tComplex,BinaryWordIndex\n",
  }, 1, "BYPASS.*sum_over_binary_words_entrywise", { bypass: 3, unresolved: 0 });
  runCase("matrix-sum-finite-helper-with-unknown-index-call", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: indexPairs,
    declarations: indexDeclarations,
    external: "USES\tIsing2D.helper\tMatrix.sum_apply\tComplex,FiniteTypeParam\n",
    typeFlow: "INDEX_FLOW\tIsing2D.example\tIsing2D.helper\tUNRESOLVED_TYPE\n",
  }, 1, "UNRESOLVED.*Matrix\\.sum_apply", { bypass: 1, unresolved: 1 });
  runCase("matrix-sum-finite-helper-with-missing-index-flow", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: indexPairs,
    declarations: indexDeclarations,
    external: "USES\tIsing2D.helper\tMatrix.sum_apply\tComplex,FiniteTypeParam\n",
  }, 1, "UNRESOLVED.*Matrix\\.sum_apply", { bypass: 1, unresolved: 1 });
  runCase("matrix-sum-finite-helper-with-binary-and-unknown-calls", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: indexPairs,
    declarations: indexDeclarations,
    external: "USES\tIsing2D.helper\tMatrix.sum_apply\tComplex,FiniteTypeParam\n",
    typeFlow: "INDEX_FLOW\tIsing2D.example\tIsing2D.helper\tComplex,BinaryWordIndex\n" +
      "INDEX_FLOW\tIsing2D.example\tIsing2D.helper\tUNRESOLVED_TYPE\n",
  }, 1, "UNRESOLVED.*Matrix\\.sum_apply", { bypass: 3, unresolved: 1 });
  runCase("matrix-sum-finite-type-parameter", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: indexPairs,
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.sum_apply\tComplex,FiniteTypeParam\n",
  }, 1, "BYPASS.*finite_sum_of_matrices_entrywise", { bypass: 1, unresolved: 0 });
  runCase("matrix-sum-real-finite-type-is-not-complex", {
    labels: ["finite_sum_of_matrices_entrywise", "sum_over_binary_words_entrywise"],
    pairs: indexPairs,
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.sum_apply\tReal,FiniteTypeParam\n",
  }, 0, "査定済み", { bypass: 0, unresolved: 0 });
  const genericIndexDeclarations =
    "DECL\tIsing2D.exp_converges\tIsing2D.Test\ttheorem\t1\t\n" +
    "DECL\tIsing2D.genericCaller\tIsing2D.Test\ttheorem\t0\t\n" +
    "DECL\tIsing2D.genericFiniteSum\tIsing2D.Test\ttheorem\t0\t\n" +
    "USES\tIsing2D.exp_converges\tIsing2D.genericCaller\n" +
    "USES\tIsing2D.genericCaller\tIsing2D.genericFiniteSum\n";
  const genericIndexFlow =
    "FLOW\tIsing2D.exp_converges\tIsing2D.genericCaller\tSAME\n" +
    "INDEX_FLOW\tIsing2D.genericCaller\tIsing2D.genericFiniteSum\tPARAM,FiniteTypeParam\n";
  runCase("matrix-sum-generic-finite-type-from-real-and-complex-roots", {
    labels: ["finite_sum_of_matrices_entrywise"],
    pairs: "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:FiniteTypeParam\n",
    declarations: genericIndexDeclarations,
    lean: ["Ising2D.exp_converges"],
    external: "USES\tIsing2D.genericFiniteSum\tMatrix.sum_apply\tUNRESOLVED_TYPE\n",
    typeFlow: "ROOT\tIsing2D.exp_converges\tReal\n" +
      "ROOT\tIsing2D.exp_converges\tComplex\n" + genericIndexFlow,
  }, 1, "BYPASS.*finite_sum_of_matrices_entrywise", { bypass: 1, unresolved: 0 });
  runCase("matrix-sum-generic-finite-type-without-specialized-root", {
    labels: ["finite_sum_of_matrices_entrywise"],
    pairs: "finite_sum_of_matrices_entrywise\tMatrix.sum_apply\t2:Complex,3:FiniteTypeParam\n",
    declarations: genericIndexDeclarations,
    lean: ["Ising2D.exp_converges"],
    external: "USES\tIsing2D.genericFiniteSum\tMatrix.sum_apply\tUNRESOLVED_TYPE\n",
    typeFlow: genericIndexFlow,
  }, 1, "UNRESOLVED.*Matrix\\.sum_apply", { bypass: 0, unresolved: 1 });
  const genericMatrix = "Ising2D.matrix_add_pow_of_mul_comm";
  const matrixDeclarations =
    "DECL\tIsing2D.realProof\tIsing2D.Test\ttheorem\t1\t\n" +
    "DECL\tIsing2D.complexProof\tIsing2D.Test\ttheorem\t1\t\n" +
    `DECL\t${genericMatrix}\tIsing2D.Test\ttheorem\t0\t\n` +
    `USES\tIsing2D.realProof\t${genericMatrix}\n` +
    `USES\tIsing2D.complexProof\t${genericMatrix}\n`;
  runCase("generic-matrix-real-and-complex-specializations", {
    labels: ["matrix_scalar_assoc_real", "matrix_scalar_assoc_complex",
      "matrix_add_assoc_real", "matrix_add_assoc_complex"],
    pairs: "matrix_scalar_assoc_real\tMatrix.mul_assoc\t4:Real\n" +
      "matrix_scalar_assoc_complex\tMatrix.mul_assoc\t4:Complex\n" +
      "matrix_add_assoc_real\tadd_assoc\t0:MatrixReal\n" +
      "matrix_add_assoc_complex\tadd_assoc\t0:MatrixComplex\n",
    declarations: matrixDeclarations,
    lean: ["Ising2D.realProof", "Ising2D.complexProof"],
    external: `USES\t${genericMatrix}\tMatrix.mul_assoc\tPARAM\n` +
      `USES\t${genericMatrix}\tadd_assoc\tMATRIX_PARAM\n`,
    typeFlow: `FLOW\tIsing2D.realProof\t${genericMatrix}\tReal\n` +
      `FLOW\tIsing2D.complexProof\t${genericMatrix}\tComplex\n`,
  }, 1, "MatrixComplex.*Ising2D.complexProof", { bypass: 4, unresolved: 0 });

  const expRoot = "Ising2D.matrix_exp_product";
  const expHelper = "Ising2D.matrix_add_pow_of_mul_comm";
  const expRootDeclarations =
    `DECL\t${expRoot}\tIsing2D.Test\ttheorem\t1\t\n` +
    `DECL\t${expHelper}\tIsing2D.Test\ttheorem\t0\t\n` +
    `USES\t${expRoot}\t${expHelper}\n`;
  const expRootExternal = `USES\t${expHelper}\tadd_assoc\tMATRIX_PARAM\n`;
  const expRootPairs = "matrix_sum_is_associative\tadd_assoc\t0:MatrixComplex\n";
  const expRootTypes = `ROOT\t${expRoot}\tReal\nROOT\t${expRoot}\tComplex\n`;
  runCase("matrix-exp-root-specializes-same-type-flow", {
    labels: ["matrix_sum_is_associative"],
    pairs: expRootPairs,
    lean: [expRoot],
    declarations: expRootDeclarations,
    external: expRootExternal,
    typeFlow: expRootTypes + `FLOW\t${expRoot}\t${expHelper}\tSAME\n`,
  }, 1, "BYPASS.*matrix_sum_is_associative", { bypass: 1, unresolved: 0 });
  runCase("matrix-exp-root-rejects-unknown-type-flow", {
    labels: ["matrix_sum_is_associative"],
    pairs: expRootPairs,
    lean: [expRoot],
    declarations: expRootDeclarations,
    external: expRootExternal,
    typeFlow: expRootTypes + `FLOW\t${expRoot}\t${expHelper}\tUNKNOWN\n`,
  }, 1, "UNRESOLVED.*add_assoc", { bypass: 0, unresolved: 1 });
  runCase("matrix-exp-root-keeps-known-and-unknown-flows", {
    labels: ["matrix_sum_is_associative"],
    pairs: expRootPairs,
    lean: [expRoot],
    declarations: expRootDeclarations,
    external: expRootExternal,
    typeFlow: expRootTypes + `FLOW\t${expRoot}\t${expHelper}\tSAME\n` +
      `FLOW\t${expRoot}\t${expHelper}\tUNKNOWN\n`,
  }, 1, "UNRESOLVED.*add_assoc", { bypass: 1, unresolved: 1 });
  runCase("matrix-exp-root-keeps-missing-type-flow-unresolved", {
    labels: ["matrix_sum_is_associative"],
    pairs: expRootPairs,
    lean: [expRoot],
    declarations: expRootDeclarations,
    external: expRootExternal,
    typeFlow: expRootTypes,
  }, 1, "UNRESOLVED.*add_assoc", { bypass: 0, unresolved: 1 });
  const expMiddle = "Ising2D.genericCaller";
  const twoEdgeDeclarations = expRootDeclarations.replace(
    `USES\t${expRoot}\t${expHelper}\n`,
    `DECL\t${expMiddle}\tIsing2D.Test\ttheorem\t0\t\n` +
      `USES\t${expRoot}\t${expMiddle}\nUSES\t${expMiddle}\t${expHelper}\n`);
  for (const [inner, outer, bypass, unresolved] of [
    ["Complex", "UNKNOWN", 1, 0],
    ["Complex", "", 1, 0],
    ["Complex", "Real", 1, 0],
    ["UNKNOWN", "Complex", 0, 1],
    ["", "Complex", 0, 1],
    ["UNKNOWN", "Real", 0, 1],
    ["", "Real", 0, 1],
  ] as const) {
    runCase(`matrix-exp-root-two-edges-${inner || "missing"}-${outer || "missing"}`, {
      labels: ["matrix_sum_is_associative"],
      pairs: expRootPairs,
      lean: [expRoot],
      declarations: twoEdgeDeclarations,
      external: expRootExternal,
      typeFlow: expRootTypes +
        (inner ? `FLOW\t${expMiddle}\t${expHelper}\t${inner}\n` : "") +
        (outer ? `FLOW\t${expRoot}\t${expMiddle}\t${outer}\n` : ""),
    }, 1, bypass ? "BYPASS.*matrix_sum_is_associative" : "UNRESOLVED.*add_assoc",
      { bypass, unresolved });
  }
  runCase("matrix-exp-root-real-then-complex-keeps-real-only", {
    labels: ["matrix_sum_is_associative", "matrix_sum_is_associative_real"],
    pairs: expRootPairs + "matrix_sum_is_associative_real\tadd_assoc\t0:MatrixReal\n",
    lean: [expRoot],
    declarations: twoEdgeDeclarations,
    external: expRootExternal,
    typeFlow: expRootTypes + `FLOW\t${expMiddle}\t${expHelper}\tReal\n` +
      `FLOW\t${expRoot}\t${expMiddle}\tComplex\n`,
  }, 1, "BYPASS.*matrix_sum_is_associative_real", { bypass: 1, unresolved: 0 });
  runCase("matrix-exp-root-does-not-confuse-real-with-complex", {
    labels: ["matrix_sum_is_associative"],
    pairs: expRootPairs,
    lean: [expRoot],
    declarations: expRootDeclarations,
    external: expRootExternal,
    typeFlow: expRootTypes + `FLOW\t${expRoot}\t${expHelper}\tReal\n`,
  }, 0, "査定済み", { bypass: 0, unresolved: 0 });
  runCase("unregistered-root-does-not-specialize", {
    labels: ["matrix_sum_is_associative"],
    pairs: expRootPairs,
    lean: ["Ising2D.other"],
    declarations: expRootDeclarations.replaceAll(expRoot, "Ising2D.other"),
    external: expRootExternal,
    typeFlow: `FLOW\tIsing2D.other\t${expHelper}\tSAME\n`,
  }, 1, "UNRESOLVED.*add_assoc", { bypass: 0, unresolved: 1 });
  runCase("invalid-root-specialization-is-rejected", {
    labels: ["matrix_sum_is_associative"],
    pairs: expRootPairs,
    lean: ["Ising2D.other"],
    declarations: expRootDeclarations.replaceAll(expRoot, "Ising2D.other"),
    external: expRootExternal,
    typeFlow: `ROOT\tIsing2D.other\tComplex\n`,
  }, 1, "根の型特殊化の書き出しが不正");

  const convergenceRoot = "Ising2D.exp_converges";
  const convergenceHelper = "Ising2D.exp_converges_linear_map_series_add";
  const convergenceDeclarations =
    `DECL\t${convergenceRoot}\tIsing2D.Test\ttheorem\t1\t\n` +
    `DECL\t${convergenceHelper}\tIsing2D.Test\ttheorem\t0\t\n` +
    `USES\t${convergenceRoot}\t${convergenceHelper}\n`;
  const convergencePairs =
    "complex_numbers_form_a_field\tmul_one\t0:Complex\n" +
    "real_multiplication_identity\tmul_one\t0:Real\n" +
    "matrix_plus_zero_matrix\tadd_zero\t0:MatrixComplex\n" +
    "real_matrix_plus_zero_matrix\tadd_zero\t0:MatrixReal\n";
  const convergenceExternal =
    `USES\t${convergenceHelper}\tmul_one\tPARAM\n` +
    `USES\t${convergenceHelper}\tadd_zero\tMATRIX_PARAM\n`;
  const convergenceTypes = `ROOT\t${convergenceRoot}\tReal\nROOT\t${convergenceRoot}\tComplex\n`;
  for (const [name, flow, bypass, unresolved] of [
    ["same", "SAME", 4, 0],
    ["complex", "Complex", 2, 0],
    ["unknown", "UNKNOWN", 0, 2],
    ["missing", "", 0, 2],
  ] as const) {
    runCase(`exp-converges-root-${name}-type-flow`, {
      labels: ["complex_numbers_form_a_field", "real_multiplication_identity",
        "matrix_plus_zero_matrix", "real_matrix_plus_zero_matrix"],
      pairs: convergencePairs,
      lean: [convergenceRoot],
      declarations: convergenceDeclarations,
      external: convergenceExternal,
      typeFlow: convergenceTypes + (flow ?
        `FLOW\t${convergenceRoot}\t${convergenceHelper}\t${flow}\n` : ""),
    }, bypass || unresolved ? 1 : 0,
      bypass ? "BYPASS.*" : "UNRESOLVED.*",
      { bypass, unresolved });
  }
  runCase("exp-converges-root-keeps-known-and-unknown-flows", {
    labels: ["complex_numbers_form_a_field", "real_multiplication_identity",
      "matrix_plus_zero_matrix", "real_matrix_plus_zero_matrix"],
    pairs: convergencePairs,
    lean: [convergenceRoot],
    declarations: convergenceDeclarations,
    external: convergenceExternal,
    typeFlow: convergenceTypes +
      `FLOW\t${convergenceRoot}\t${convergenceHelper}\tSAME\n` +
      `FLOW\t${convergenceRoot}\t${convergenceHelper}\tUNKNOWN\n`,
  }, 1, "UNRESOLVED.*", { bypass: 4, unresolved: 2 });
  for (const root of ["Ising2D.matrix_limit_unique", "Ising2D.matrix_completeness_scalar",
      "Ising2D.absolute_value_of_real_or_complex_basic_properties",
      "Ising2D.matrix_completeness_abs_im_le_norm",
      "Ising2D.matrix_completeness_abs_re_le_norm", "Ising2D.matrix_completeness_series"]) {
    const helper = `${root}.helper`;
    const declarations =
      `DECL\t${root}\tIsing2D.Test\ttheorem\t1\t\n` +
      `DECL\t${helper}\tIsing2D.Test\ttheorem\t0\t\n` +
      `USES\t${root}\t${helper}\n`;
    const external = `USES\t${helper}\tmul_one\tPARAM\n` +
      `USES\t${helper}\tadd_zero\tMATRIX_PARAM\n`;
    const roots = `ROOT\t${root}\tReal\nROOT\t${root}\tComplex\n`;
    for (const [name, flow, bypass, unresolved] of [
      ["same", "SAME", 4, 0],
      ["unknown", "UNKNOWN", 0, 2],
      ["missing", "", 0, 2],
      ["mixed", "SAME\nUNKNOWN", 4, 2],
    ] as const) {
      const flows = flow.split("\n").filter(Boolean)
        .map((tag) => `FLOW\t${root}\t${helper}\t${tag}\n`).join("");
      runCase(`additional-root-${root}-${name}`, {
        labels: ["complex_numbers_form_a_field", "real_multiplication_identity",
          "matrix_plus_zero_matrix", "real_matrix_plus_zero_matrix"],
        pairs: convergencePairs,
        lean: [root],
        declarations,
        external,
        typeFlow: roots + flows,
      }, 1, unresolved ? "UNRESOLVED.*" : "BYPASS.*", { bypass, unresolved });
    }
  }
  const absReRoot = "Ising2D.matrix_completeness_abs_re_le_norm";
  const absReHelper = "Ising2D.real_or_complex_norm_sq_components";
  const absReDeclarations =
    `DECL\t${absReRoot}\tIsing2D.Test\ttheorem\t1\t\n` +
    `DECL\t${absReHelper}\tIsing2D.Test\ttheorem\t0\t\n` +
    `USES\t${absReRoot}\t${absReHelper}\n`;
  const absReExternal = `USES\t${absReHelper}\tadd_zero\tPARAM\n` +
    `USES\t${absReHelper}\tMulZeroClass.mul_zero\tPARAM\n`;
  const absRePairs = "complex_numbers_form_a_field\tadd_zero\t0:Complex\n" +
    "complex_times_zero_is_zero\tMulZeroClass.mul_zero\t0:Complex\n" +
    "real_times_zero_is_zero\tMulZeroClass.mul_zero\t0:Real\n";
  const absReRoots = `ROOT\t${absReRoot}\tReal\nROOT\t${absReRoot}\tComplex\n`;
  for (const [name, flow, bypass, unresolved] of [
    ["same", "SAME", 3, 0],
    ["unknown", "UNKNOWN", 0, 2],
    ["missing", "", 0, 2],
    ["mixed", "SAME\nUNKNOWN", 3, 2],
  ] as const) {
    const flows = flow.split("\n").filter(Boolean)
      .map((tag) => `FLOW\t${absReRoot}\t${absReHelper}\t${tag}\n`).join("");
    runCase(`matrix-completeness-real-part-${name}`, {
      labels: ["complex_numbers_form_a_field", "complex_times_zero_is_zero",
        "real_times_zero_is_zero"],
      pairs: absRePairs,
      lean: [absReRoot],
      declarations: absReDeclarations,
      external: absReExternal,
      typeFlow: absReRoots + flows,
    }, 1, unresolved ? "UNRESOLVED.*" : "BYPASS.*", { bypass, unresolved });
  }
  runCase("absolute-value-root-direct-polymorphic-use", {
    labels: ["complex_numbers_form_a_field", "real_multiplication_identity"],
    pairs: "complex_numbers_form_a_field\tmul_one\t0:Complex\n" +
      "real_multiplication_identity\tmul_one\t0:Real\n",
    lean: ["Ising2D.absolute_value_of_real_or_complex_basic_properties"],
    declarations: "DECL\tIsing2D.absolute_value_of_real_or_complex_basic_properties\tIsing2D.Test\ttheorem\t1\t\n",
    external: "USES\tIsing2D.absolute_value_of_real_or_complex_basic_properties\tmul_one\tPARAM\n",
    typeFlow: "ROOT\tIsing2D.absolute_value_of_real_or_complex_basic_properties\tReal\n" +
      "ROOT\tIsing2D.absolute_value_of_real_or_complex_basic_properties\tComplex\n",
  }, 1, "BYPASS.*", { bypass: 2, unresolved: 0 });

  runCase("polymorphic-ring-specialized-to-complex-matrices", {
    labels: ["matrix_sum_is_commutative", "complex_numbers_form_a_field"],
    pairs: "matrix_sum_is_commutative\tadd_comm\t0:MatrixComplex\n" +
      "complex_numbers_form_a_field\tadd_comm\t0:Complex\n",
    declarations: declaration +
      "DECL\tIsing2D.acomm_comm\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.acomm_comm\n",
    external: "USES\tIsing2D.acomm_comm\tadd_comm\tPARAM\n",
    typeFlow: "FLOW\tIsing2D.example\tIsing2D.acomm_comm\tMatrixComplex\n",
  }, 1, "BYPASS.*matrix_sum_is_commutative", { bypass: 1, unresolved: 0 });

  runCase("polymorphic-ring-with-unknown-type-remains-unresolved", {
    labels: ["matrix_sum_is_commutative"],
    pairs: "matrix_sum_is_commutative\tadd_comm\t0:MatrixComplex\n",
    declarations: declaration +
      "DECL\tIsing2D.acomm_comm\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.acomm_comm\n",
    external: "USES\tIsing2D.acomm_comm\tadd_comm\tPARAM\n",
    typeFlow: "FLOW\tIsing2D.example\tIsing2D.acomm_comm\tUNKNOWN\n",
  }, 1, "UNRESOLVED.*Ising2D.acomm_comm", { bypass: 0, unresolved: 1 });

  runCase("arbitrary-generic-helper-specializes-through-its-callers", {
    labels: ["matrix_scalar_assoc_complex"],
    pairs: "matrix_scalar_assoc_complex\tMatrix.mul_assoc\t4:Complex\n",
    declarations: declaration +
      "DECL\tIsing2D.genericHelper\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.genericHelper\n",
    external: "USES\tIsing2D.genericHelper\tMatrix.mul_assoc\tPARAM\n",
    typeFlow: "FLOW\tIsing2D.example\tIsing2D.genericHelper\tComplex\n",
  }, 1, "BYPASS.*Ising2D.example → Ising2D.genericHelper", { bypass: 1, unresolved: 0 });

  runCase("specialized-helper-keeps-its-type-through-an-untyped-caller-edge", {
    labels: ["matrix_scalar_assoc_complex"],
    pairs: "matrix_scalar_assoc_complex\tMatrix.mul_assoc\t4:Complex\n",
    declarations: declaration +
      "DECL\tIsing2D.specializedHelper\tIsing2D.Test\ttheorem\t0\t\n" +
      "DECL\tIsing2D.genericHelper\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.specializedHelper\n" +
      "USES\tIsing2D.specializedHelper\tIsing2D.genericHelper\n",
    external: "USES\tIsing2D.genericHelper\tMatrix.mul_assoc\tPARAM\n",
    typeFlow: "FLOW\tIsing2D.example\tIsing2D.specializedHelper\tUNKNOWN\n" +
      "FLOW\tIsing2D.specializedHelper\tIsing2D.genericHelper\tComplex\n",
  }, 1, "BYPASS.*Ising2D.example → Ising2D.specializedHelper → Ising2D.genericHelper",
    { bypass: 1, unresolved: 0 });

  runCase("generic-matrix-itself-concrete-stays-unresolved", {
    labels: ["matrix_scalar_assoc_real", "matrix_scalar_assoc_complex",
      "matrix_add_assoc_real", "matrix_add_assoc_complex"],
    pairs: "matrix_scalar_assoc_real\tMatrix.mul_assoc\t4:Real\n" +
      "matrix_scalar_assoc_complex\tMatrix.mul_assoc\t4:Complex\n" +
      "matrix_add_assoc_real\tadd_assoc\t0:MatrixReal\n" +
      "matrix_add_assoc_complex\tadd_assoc\t0:MatrixComplex\n",
    declarations: matrixDeclarations.replace(`theorem\t0\t\nUSES`, `theorem\t1\t\nUSES`),
    lean: ["Ising2D.realProof", "Ising2D.complexProof", genericMatrix],
    external: `USES\t${genericMatrix}\tMatrix.mul_assoc\tPARAM\n` +
      `USES\t${genericMatrix}\tadd_assoc\tMATRIX_PARAM\n`,
    typeFlow: `FLOW\tIsing2D.realProof\t${genericMatrix}\tReal\n` +
      `FLOW\tIsing2D.complexProof\t${genericMatrix}\tComplex\n`,
  }, 1, "UNRESOLVED.*Matrix.mul_assoc", { bypass: 4, unresolved: 2 });

  runCase("concrete-helper-without-text-correspondence-uses-caller-types", {
    labels: ["matrix_scalar_assoc_complex"],
    pairs: "matrix_scalar_assoc_complex\tMatrix.mul_assoc\t4:Complex\n",
    declarations: declaration +
      "DECL\tIsing2D.genericHelper\tIsing2D.Test\ttheorem\t1\t\n" +
      "USES\tIsing2D.example\tIsing2D.genericHelper\n",
    external: "USES\tIsing2D.genericHelper\tMatrix.mul_assoc\tPARAM\n",
    typeFlow: "FLOW\tIsing2D.example\tIsing2D.genericHelper\tComplex\n",
  }, 1, "BYPASS.*Ising2D.example → Ising2D.genericHelper", { bypass: 1, unresolved: 0 });

  runCase("generic-matrix-uninstantiated-stays-unresolved", {
    labels: ["matrix_scalar_assoc_complex"],
    pairs: "matrix_scalar_assoc_complex\tMatrix.mul_assoc\t4:Complex\n",
    declarations: declaration +
      `DECL\t${genericMatrix}\tIsing2D.Test\ttheorem\t0\t\n` +
      `USES\tIsing2D.example\t${genericMatrix}\n`,
    external: `USES\t${genericMatrix}\tMatrix.mul_assoc\tPARAM\n`,
    typeFlow: `FLOW\tIsing2D.example\t${genericMatrix}\tUNKNOWN\n`,
  }, 1, "UNRESOLVED.*Matrix.mul_assoc", { bypass: 0, unresolved: 1 });

  runCase("generic-matrix-specialized-and-unknown-stays-unresolved", {
    labels: ["matrix_scalar_assoc_complex"],
    pairs: "matrix_scalar_assoc_complex\tMatrix.mul_assoc\t4:Complex\n",
    declarations: matrixDeclarations +
      "DECL\tIsing2D.unknownProof\tIsing2D.Test\ttheorem\t1\t\n" +
      `USES\tIsing2D.unknownProof\t${genericMatrix}\n`,
    lean: ["Ising2D.realProof", "Ising2D.complexProof", "Ising2D.unknownProof"],
    external: `USES\t${genericMatrix}\tMatrix.mul_assoc\tPARAM\n`,
    typeFlow: `FLOW\tIsing2D.realProof\t${genericMatrix}\tReal\n` +
      `FLOW\tIsing2D.complexProof\t${genericMatrix}\tComplex\n` +
      `FLOW\tIsing2D.unknownProof\t${genericMatrix}\tUNKNOWN\n`,
  }, 1, "UNRESOLVED.*Matrix.mul_assoc", { bypass: 1, unresolved: 1 });
  runCase("multiple-polymorphic-type-arguments-stay-unresolved", {
    labels: ["matrix_scalar_assoc_complex"],
    pairs: "matrix_scalar_assoc_complex\tMatrix.mulVec_smul\t2:Complex,3:Complex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.mulVec_smul\tPARAM,PARAM\n",
  }, 1, "UNRESOLVED.*Matrix.mulVec_smul", { bypass: 0, unresolved: 1 });
  runCase("direct", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tMatrix.mul_assoc\t4:Complex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.mul_assoc\tComplex\n",
  }, 1, "BYPASS.*Matrix\\.mul_assoc");

  runCase("complex-field-zero-ne-one", {
    labels: ["complex_numbers_form_a_field"],
    pairs: "complex_numbers_form_a_field\tzero_ne_one\t0:Complex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tzero_ne_one\tComplex\n",
  }, 1, "BYPASS.*zero_ne_one");

  runCase("complex-field-group-with-zero-inverse", {
    labels: ["complex_numbers_form_a_field"],
    pairs: "complex_numbers_form_a_field\tGroupWithZero.mul_inv_cancel\t0:Complex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tGroupWithZero.mul_inv_cancel\tComplex\n",
  }, 1, "BYPASS.*GroupWithZero\\.mul_inv_cancel");

  runCase("through-helper", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration +
      "DECL\tIsing2D.helper\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.helper\n",
    external: "USES\tIsing2D.helper\tmul_assoc\tMatrixComplex\n",
  }, 1, "BYPASS.*Ising2D\\.example → Ising2D\\.helper");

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

  const ledgerRow = "mat_mult_associative\tmul_assoc\tIsing2D.example\tMatrixComplex\n";
  for (const [name, ledger, uses, exit, message, bypass] of [
    ["ledger-row-allows-known-bypass", `# 注釈\n${ledgerRow}`, true, 0, "台帳の 1 行と一致する", 0],
    ["empty-ledger-rejects-bypass", "# 注釈\n", true, 1, "BYPASS\\tmat_mult_associative\\tmul_assoc", 1],
    ["ledger-row-of-other-declaration-rejects-bypass",
      ledgerRow.replace("Ising2D.example", "Ising2D.other"), true, 1, "BYPASS\\tmat_mult_associative", 1],
    ["stale-ledger-row-fails", ledgerRow, false, 1, "STALE\\tmat_mult_associative\\tmul_assoc", 0],
    ["empty-ledger-without-bypass", "", false, 0, "への迂回が無い", 0],
    ["malformed-ledger-row-fails", "mat_mult_associative\tmul_assoc\n", true, 1, "台帳の行が不正", 0],
    ["duplicate-ledger-row-fails", ledgerRow + ledgerRow, true, 1, "台帳の行が不正", 0],
  ] as const) {
    runCase(name, {
      labels: ["mat_mult_associative"],
      pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
      declarations: declaration,
      external: uses ? "USES\tIsing2D.example\tmul_assoc\tMatrixComplex\n" : "",
      ledger,
    }, exit, message, { bypass });
  }
  // 生成名の補助での使用は、それを生んだ宣言の行で読む。生成名のままの行は受け付けない。
  for (const [name, ledger, exit, message] of [
    ["ledger-row-of-parent-covers-generated-declaration", ledgerRow, 0, "台帳の 1 行と一致する"],
    ["ledger-row-of-generated-name-is-stale", ledgerRow.replace("example", "example._proof_1"), 1, "STALE\\tmat_mult_associative"],
  ] as const) {
    runCase(name, {
      labels: ["mat_mult_associative"],
      pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
      declarations: declaration + "DECL\tIsing2D.example._proof_1\tIsing2D.Test\ttheorem\t0\t\n" +
        "USES\tIsing2D.example\tIsing2D.example._proof_1\n",
      external: "USES\tIsing2D.example._proof_1\tmul_assoc\tMatrixComplex\n",
      ledger,
    }, exit, message);
  }
  // 台帳は迂回だけを許す。未査定の主張は、台帳が在っても落ちる。
  runCase("ledger-does-not-allow-unassessed-claim", {
    labels: ["mat_mult_associative", "unassessed_claim"],
    pairs: "mat_mult_associative\tmul_assoc\t0:MatrixComplex\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tmul_assoc\tMatrixComplex\n",
    ledger: ledgerRow,
  }, 1, "未査定 1 件", { bypass: 0 });

  assert.equal(new Set(caseNames).size, caseNames.length, "合成入力の名前が重なっている");
  const queue = [...cases];
  // 一つの失敗で止めず全て走らせてから、最初の失敗を投げる（走っている途中の入力を消さないため）。
  const failures: unknown[] = [];
  await Promise.all(Array.from({ length: Math.min(8, availableParallelism()) }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) await next().catch((error) => failures.push(error));
  }));
  if (failures.length) throw failures[0];
} finally {
  rmSync(temp, { recursive: true, force: true });
}

console.log("OK: 迂回・未査定・正当な前提の合成入力");
