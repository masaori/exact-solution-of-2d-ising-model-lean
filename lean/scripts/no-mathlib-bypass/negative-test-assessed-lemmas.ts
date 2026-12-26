/** `check-assessed-lemmas.ts` が、落とすべき入力を落とし、通すべき入力を通すことを確かめる。 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const checker = join(dirname(new URL(import.meta.url).pathname), "check-assessed-lemmas.ts");
const temp = mkdtempSync(join(tmpdir(), "assessed-lemmas-"));

function run(name: string, table: string, uses: string, expectedExit: number, expectedText: string): void {
  const directory = join(temp, name);
  mkdirSync(join(directory, "content"), { recursive: true });
  writeFileSync(join(directory, "content", "claims.ts"), `export default [{ labels: ["imported_facts"] }];\n`);
  writeFileSync(join(directory, "table.tsv"), table);
  writeFileSync(join(directory, "uses.tsv"), uses);
  const result = spawnSync(process.execPath, [checker, join(directory, "table.tsv"), join(directory, "content"),
    join(directory, "uses.tsv")], { encoding: "utf8" });
  assert.equal(result.status, expectedExit, `${name}: ${result.stderr}${result.stdout}`);
  assert.ok((result.stderr + result.stdout).includes(expectedText), `${name}: ${result.stderr}${result.stdout}`);
}

try {
  const row = "mul_comm\tR\t実数の公理: 積の交換律\n";
  const use = "Ising2D.example\tmul_comm\tR\n";
  run("accepts-assessed", row, use, 0, "OK");
  run("rejects-lemma-not-in-table", row, `${use}Ising2D.example\tMatrix.mul_assoc\tC\n`, 1,
    "UNASSESSED\tIsing2D.example\tMatrix.mul_assoc\tC");
  run("rejects-same-lemma-at-other-type", row, `${use}Ising2D.example\tmul_comm\tC\n`, 1,
    "UNASSESSED\tIsing2D.example\tmul_comm\tC");
  run("rejects-undecided-type", row, `${use}Ising2D.example\tmul_comm\t?\n`, 1, "UNASSESSED\tIsing2D.example\tmul_comm\t?");
  run("rejects-undecided-type-in-table", `${row}mul_comm\t?\t実数の公理: 積の交換律\n`,
    `${use}Ising2D.example\tmul_comm\t?\n`, 1, "対象を決められない使用は許せない");
  run("rejects-real-axiom-for-complex", `${row}mul_comm\tC\t実数の公理: 積の交換律\n`,
    `${use}Ising2D.example\tmul_comm\tC\n`, 1, "実数の前提を、複素数か型変数の計算の理由にしている");
  run("rejects-real-axiom-for-scalar-variable", `${row}mul_comm\tK\t実数の公理: 積の交換律\n`,
    `${use}Ising2D.example\tmul_comm\tK\n`, 1, "実数の前提を、複素数か型変数の計算の理由にしている");
  run("rejects-kind-without-explanation", "mul_comm\tR\t実数の公理\n", use, 1, "理由が「<種類>: <説明>」の形でない");
  run("rejects-unknown-kind", "mul_comm\tR\t便利なので使う: 積の交換律\n", use, 1, "理由が「<種類>: <説明>」の形でない");
  run("rejects-unknown-label", "mul_comm\tR\t本文が証明せずに使う性質: `missing_block`\n", use, 1, "本文のラベルが無い");
  run("rejects-imported-fact-without-label", "mul_comm\tR\t本文が証明せずに使う性質: 積の交換律\n", use, 1,
    "本文のどの断りに当たるかを書いていない");
  run("accepts-imported-fact-with-label", "mul_comm\tR\t本文が証明せずに使う性質: `imported_facts` の積の交換律\n", use, 0, "OK");
  run("rejects-unused-row", `${row}mul_assoc\tR\t実数の公理: 積の結合律\n`, use, 1, "STALE\tmul_assoc\tR");
  run("rejects-duplicate-row", row + row, use, 1, "同じ補題と対象の行が二つある");
  run("rejects-empty-uses", row, "", 1, "使用の書き出しが空である");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
console.log("査定の突き合わせの負テスト: OK");
