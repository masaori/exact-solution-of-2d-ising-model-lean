// 基準の版の本文のブロックのハッシュを text-base-block-hashes.tsv へ書く。
//
// 使い方: node tools/write-text-base-block-hashes.ts [commit]（既定は c22c2e2d。git の履歴が要る）
//
// 基準の版の本文を git から一時ディレクトリへ出し、いまの schema.ts で読み込む。いまの schema.ts で読むので、
// 構造化テキストのシステムを進めてノードの形が変わったら、このスクリプトを打ち直し、判定表のハッシュも打ち直す。
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readBlockHashes } from "./text-block-hashes.ts";

const commit = process.argv[2] ?? "c22c2e2d";
const here = import.meta.dirname;
const root = execFileSync("git", ["rev-parse", "--show-toplevel"], { cwd: here, encoding: "utf8" }).trim();
const work = mkdtempSync(join(tmpdir(), "text-base-"));
try {
  const tar = execFileSync("git", ["archive", commit, "structured-latex/content"], { cwd: root, maxBuffer: 1 << 30 });
  execFileSync("tar", ["-x", "-C", work], { input: tar });
  writeFileSync(join(work, "structured-latex", "schema.ts"), `export * from ${JSON.stringify(join(here, "..", "schema.ts"))};\n`);
  const rows = await readBlockHashes(join(work, "structured-latex", "content"));
  const lines = [
    `# 基準の版（commit ${commit} の structured-latex/content/）の本文のブロックの中身のハッシュ。`,
    "# 一行に「ブロック<TAB>種類<TAB>ハッシュ」。tools/write-text-base-block-hashes.ts が書く。手で直さない。",
    ...rows.map((r) => [r.key, r.kind, r.hash].join("\t")),
  ];
  writeFileSync(join(here, "..", "text-base-block-hashes.tsv"), lines.join("\n") + "\n");
  console.log(`${rows.length} ブロックを書いた`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
