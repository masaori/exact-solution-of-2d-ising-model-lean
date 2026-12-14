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
  ])};\n`);
  const pairs = join(work, "pairs.tsv");
  writeFileSync(pairs, "mat_mult_associative\tMatrix.mul_assoc\n");
  const deps = join(work, "deps.tsv");
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.assoc",
    "CONCRETE\tIsing2D.other",
    "USES\tIsing2D.other\tIsing2D.assoc",
    "EXTERNAL\tIsing2D.assoc\tMatrix.mul_assoc",
  ].join("\n") + "\n");
  const result = spawnSync("node", [join(here, "check.ts"), pairs, deps, content], { encoding: "utf8" });
  if (result.status !== 1 || !result.stdout.includes("BYPASS\tmat_mult_associative\tMatrix.mul_assoc\tIsing2D.assoc\tIsing2D.assoc") ||
      result.stdout.includes("Ising2D.other")) throw new Error(`境界の負テストが失敗: ${result.stdout} ${result.stderr}`);
  writeFileSync(deps, [
    "CONCRETE\tIsing2D.assoc",
    "CONCRETE\tIsing2D.other",
    "USES\tIsing2D.other\tIsing2D.helper",
    "USES\tIsing2D.helper\tIsing2D.assoc",
    "EXTERNAL\tIsing2D.helper\tMatrix.mul_assoc",
  ].join("\n") + "\n");
  const indirect = spawnSync("node", [join(here, "check.ts"), pairs, deps, content], { encoding: "utf8" });
  if (indirect.status !== 1 || !indirect.stdout.includes("BYPASS\tmat_mult_associative\tMatrix.mul_assoc\tIsing2D.other\tIsing2D.helper")) {
    throw new Error(`補助宣言の負テストが失敗: ${indirect.stdout} ${indirect.stderr}`);
  }
  writeFileSync(deps, "CONCRETE\tIsing2D.other\nUSES\tIsing2D.other\tIsing2D.assoc\n");
  const clean = spawnSync("node", [join(here, "check.ts"), pairs, deps, content], { encoding: "utf8" });
  if (clean.status !== 0 || clean.stdout.trim() !== "") {
    throw new Error(`正のテストが失敗: ${clean.stdout} ${clean.stderr}`);
  }
  writeFileSync(pairs, "# INVENTORY_INCOMPLETE: semantic review pending\nmat_mult_associative\tMatrix.mul_assoc\n");
  const incomplete = spawnSync("node", [join(here, "check.ts"), pairs, deps, content], { encoding: "utf8" });
  if (incomplete.status !== 1 || !incomplete.stderr.includes("網羅性が未確認")) {
    throw new Error(`未完の表を通してしまった: ${incomplete.stdout} ${incomplete.stderr}`);
  }
  console.log("OK: mathlib 迂回の検査の境界・補助宣言・網羅性の未確認");
} finally {
  rmSync(work, { recursive: true, force: true });
}
