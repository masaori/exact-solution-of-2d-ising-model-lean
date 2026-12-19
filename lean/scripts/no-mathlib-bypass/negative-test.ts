import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { spawnSync } from "node:child_process";

const checker = join(dirname(new URL(import.meta.url).pathname), "check.ts");
const temp = mkdtempSync(join(tmpdir(), "no-mathlib-bypass-"));

function runCase(name: string, input: {
  labels: string[];
  pairs: string;
  noEquivalent?: string;
  declarations: string;
  external: string;
}, expectedExit: number, expectedText: string): void {
  const directory = join(temp, name);
  const content = join(directory, "content");
  mkdirSync(content, { recursive: true });
  writeFileSync(join(content, "claims.ts"),
    `export default ${JSON.stringify(input.labels.map((label) => ({ kind: "claim", labels: [label], proof: [{}] })))};\n`);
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
}

try {
  const declaration = "DECL\tIsing2D.example\tIsing2D.Test\ttheorem\t1\t\n";
  runCase("direct", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tMatrix.mul_assoc\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tMatrix.mul_assoc\n",
  }, 1, "BYPASS.*Matrix\\.mul_assoc");

  runCase("through-helper", {
    labels: ["mat_mult_associative"],
    pairs: "mat_mult_associative\tmul_assoc\n",
    declarations: declaration +
      "DECL\tIsing2D.helper\tIsing2D.Test\ttheorem\t0\t\n" +
      "USES\tIsing2D.example\tIsing2D.helper\n",
    external: "USES\tIsing2D.helper\tmul_assoc\n",
  }, 1, "BYPASS.*Ising2D\\.example → Ising2D\\.helper → mul_assoc");

  runCase("unassessed", {
    labels: ["mat_mult_associative", "another_proved_claim"],
    pairs: "mat_mult_associative\tMatrix.mul_assoc\n",
    declarations: declaration,
    external: "",
  }, 1, "UNASSESSED.*another_proved_claim");

  runCase("permitted-premise", {
    labels: ["mat_mult_associative", "another_proved_claim"],
    pairs: "mat_mult_associative\tMatrix.mul_assoc\n",
    noEquivalent: "another_proved_claim\tno matching mathlib lemma\n",
    declarations: declaration,
    external: "USES\tIsing2D.example\tReal.cos_zero\n",
  }, 0, "OK: 本文の証明付き主張を全て査定");
} finally {
  rmSync(temp, { recursive: true, force: true });
}

console.log("OK: 迂回・未査定・正当な前提の合成入力");
