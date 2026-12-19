import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const [contentDir, outputPath] = process.argv.slice(2);
if (!contentDir || !outputPath) throw new Error("本文のディレクトリと出力先が必要");

const target = "Ising2D.complex_numbers_form_a_field";
const boundaries = new Set<string>();
let targetCount = 0;
for (const file of readdirSync(contentDir).filter((name) => name.endsWith(".ts")).sort()) {
  const mod = await import(resolve(join(contentDir, file)));
  for (const value of Object.values(mod)) {
    if (!Array.isArray(value)) continue;
    for (const block of value) {
      if (!block || !["claim", "theorem"].includes(block.kind) ||
          !Array.isArray(block.proof) || block.proof.length === 0 ||
          !Array.isArray(block.lean)) continue;
      const isTarget = block.lean.includes(target);
      if (isTarget) targetCount++;
      for (const name of block.lean) {
        if (typeof name !== "string") throw new Error("欄 lean の宣言名が文字列でない");
        if (!isTarget) boundaries.add(name);
      }
    }
  }
}
if (targetCount !== 1 || boundaries.has(target)) throw new Error("複素数の体の主張の対応が一意でない");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, [target, ...[...boundaries].sort()].join("\n") + "\n");
