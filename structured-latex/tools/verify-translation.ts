#!/usr/bin/env node
/**
 * 本文の英語版（`content-en/`）が日本語版（`content/`）と対応していることを検査する。
 * 規則は `tools/translation-correspondence.ts`、何を求めるかの正本は english-translation-runbook の「ゴールライン」。
 *
 * 英語版のあるファイルだけを比べる。英語版の無いファイルは落とさずに数えて出す
 * （ゴールラインの「全ブロックの英語版がある」の残り）。英語版が一つも無いうちも通る。
 *
 * 使い方:
 *   node tools/verify-translation.ts                     content-en/ を検査する
 *   node tools/verify-translation.ts --content-en <dir>   別のディレクトリを英語版として検査する（検査の試験に使う）
 *   node tools/verify-translation.ts --require-all        英語版の無いファイルが残っていれば落とす（英語版の PDF を組む前に使う）
 */

import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { contentEnDir, loadContentFiles, loadTranslatedContentFiles } from "./content-modules.ts";
import { checkTranslationCorrespondence } from "./translation-correspondence.ts";

const argumentIndex = process.argv.indexOf("--content-en");
const directory = argumentIndex >= 0 ? resolve(process.argv[argumentIndex + 1] ?? "") : contentEnDir;
const requireAll = process.argv.includes("--require-all");
// 既定の content-en/ が無いのは、英語版がまだ一つも無いということである。指定したディレクトリが無いのは打ち間違いである。
if (argumentIndex >= 0 && !existsSync(directory)) {
  console.error(`--content-en に指定したディレクトリが無い: ${directory}`);
  process.exit(1);
}

const sourceFiles = await loadContentFiles();
const { files, unmatched } = await loadTranslatedContentFiles(directory);
const report = checkTranslationCorrespondence(sourceFiles, files, unmatched);

if (report.problems.length > 0) {
  const shown = report.problems.slice(0, 50).map((problem) => `  ${problem.file} ${problem.where}: ${problem.message}`);
  console.error(
    `英語版が日本語版と対応していない箇所が ${report.problems.length} 件ある:\n${shown.join("\n")}` +
      (report.problems.length > 50 ? `\n  ほか ${report.problems.length - 50} 件` : ""),
  );
  process.exit(1);
}

console.log(
  `translation correspondence: 英語版のあるファイル ${report.translatedFiles.length} / ${report.sourceFileCount}` +
    `、比べたブロック ${report.comparedBlockCount} 件、食い違い 0 件`,
);
if (report.untranslatedFiles.length > 0) {
  console.log(`  英語版の無いファイル ${report.untranslatedFiles.length} 件（対応の検査の対象外）`);
  if (requireAll) {
    console.error(`--require-all: 英語版の無いファイルが残っている:\n  ${report.untranslatedFiles.join("\n  ")}`);
    process.exit(1);
  }
}
