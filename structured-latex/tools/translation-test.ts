#!/usr/bin/env node
/**
 * 対応の検査（`tools/translation-correspondence.ts`）の試験。
 *
 * 日本語版の全ファイルから、地の文と数式の `\text` の中身を英字に置き換えた擬似の英語版を機械的に作り、
 *   - そのままのもの、段落の中の並びを逆にしたものが通ること
 *   - 対応を崩す改変（数式・参照・ラベル・並び・`lean` の欄・題の数式・段落の数を変える、日本語を残す）が落ちること
 * を確かめる。検査が何でも通す・何でも落とす状態になっていないことを見る。
 *
 * 使い方:
 *   node tools/translation-test.ts                 試験する
 *   node tools/translation-test.ts --write <dir>   擬似の英語版を <dir> に書き出して終える
 *                                                  （英語版の PDF の組み方を、訳の前に試すのに使う）
 */

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

import type { ConvertedBlock, Node } from "../schema.ts";
import { loadContentFiles, structuredLatexDir, type LoadedBlockFile } from "./content-modules.ts";
import { checkTranslationCorrespondence, compareField, mathKey, titleOf } from "./translation-correspondence.ts";

const JAPANESE_RUN = /[　-〿぀-ゟ゠-ヿ㐀-䶿一-鿿豈-﫿！-｠ｦ-ﾟ]+/g;
const PUNCTUATION: Record<string, string> = { "。": ".", "、": ",", "，": ",", "．": ".", "：": ":", "；": ";", "（": "(", "）": ")" };

/** 地の文の擬似の訳。和文の文字の並びを英字に置き換える（欧文の文字・数字・記号は残す）。 */
const pseudoText = (value: string): string =>
  value
    .replace(/[、。，．：；（）]/g, (character) => `${PUNCTUATION[character] ?? ""} `)
    .replace(JAPANESE_RUN, " word ");

/** 数式の擬似の訳。数式の外の和文の約物は欧文の約物へ、それ以外の和文（`\text` の中身）は英字へ置き換える。 */
const pseudoMath = (tex: string): string =>
  tex.replace(JAPANESE_RUN, (run) => (/^[^\u3001\u3002\uff0c\uff0e\uff1a\uff1b\uff08\uff09]+$/.test(run) ? "w" : [...run].map((character) => PUNCTUATION[character] ?? "w").join("")));

function pseudoNodes(nodes: readonly Node[]): Node[] {
  return nodes.map((node): Node => {
    switch (node.type) {
      case "text":
        return { type: "text", value: pseudoText(node.value) };
      case "todo":
        return { type: "todo", value: pseudoText(node.value) };
      case "math":
        return { type: "math", tex: pseudoMath(node.tex) };
      case "displayMath":
        return { type: "displayMath", tex: pseudoMath(node.tex) };
      case "ref":
        return node.label === undefined ? node : { ...node, label: pseudoText(node.label) };
      case "paragraph":
        return { type: "paragraph", children: pseudoNodes(node.children) };
      case "list":
        return { type: "list", items: node.items.map(pseudoNodes) };
      case "diagram":
        return {
          ...node,
          groups: node.groups.map((group) => ({ ...group, title: pseudoNodes(group.title) as typeof group.title })),
          boxes: node.boxes.map((box) => ({ ...box, title: pseudoNodes(box.title) as typeof box.title })),
        };
      default:
        return node;
    }
  });
}

function pseudoBlock(block: ConvertedBlock): ConvertedBlock {
  const original = titleOf(block);
  const title =
    original === null || original === undefined
      ? original
      : {
          ...(original.text === undefined ? {} : { text: pseudoText(original.text) }),
          ...(original.tex === undefined ? {} : { tex: pseudoMath(original.tex) }),
        };
  if (block.kind === "heading") return { ...block, title: title as typeof block.title };
  if (block.kind === "figure") {
    return { ...block, content: pseudoNodes(block.content), ...(block.caption === undefined ? {} : { caption: pseudoNodes(block.caption) }) };
  }
  return {
    ...block,
    ...(title === undefined ? {} : { title }),
    statement: pseudoNodes(block.statement),
    ...(block.proof === undefined ? {} : { proof: pseudoNodes(block.proof) }),
  } as ConvertedBlock;
}

const clone = <T>(value: T): T => structuredClone(value);
const sourceFiles = await loadContentFiles();
const pseudo: LoadedBlockFile[] = sourceFiles.map(({ file, blocks }) => ({ file, blocks: blocks.map(pseudoBlock) }));

const writeIndex = process.argv.indexOf("--write");
if (writeIndex >= 0) {
  const directory = resolve(process.argv[writeIndex + 1] ?? "");
  mkdirSync(directory, { recursive: true });
  for (const { file, blocks } of pseudo) {
    writeFileSync(join(directory, file), `export default ${JSON.stringify(blocks, null, 1)};\n`, "utf8");
  }
  console.log(`擬似の英語版 ${pseudo.length} ファイルを ${directory} に書いた`);
  process.exit(0);
}

const failures: string[] = [];
const expectPass = (name: string, files: LoadedBlockFile[], unmatched: string[] = []): void => {
  const report = checkTranslationCorrespondence(sourceFiles, files, unmatched);
  if (report.problems.length > 0) {
    failures.push(`通るはずが落ちた: ${name}\n    ${report.problems.slice(0, 3).map((p) => `${p.file} ${p.where}: ${p.message}`).join("\n    ")}`);
  }
};
/** 落ちること。`file` を渡したら、そのファイルの食い違いとして落ちたこと（別の理由で落ちて通るのを防ぐ）。 */
const expectFail = (name: string, files: LoadedBlockFile[], unmatched: string[] = [], file?: string): void => {
  const report = checkTranslationCorrespondence(sourceFiles, files, unmatched);
  if (report.problems.length === 0) failures.push(`落ちるはずが通った: ${name}`);
  else if (file !== undefined && !report.problems.some((problem) => problem.file === file)) {
    failures.push(`改変した ${file} ではない所で落ちた: ${name}`);
  }
};

/** 一つのファイルだけを改変した擬似の英語版。`edit` が改変できる箇所を見つけられなければ試験を落とす。 */
const mutated = (
  name: string,
  edit: (blocks: ConvertedBlock[]) => boolean,
): { files: LoadedBlockFile[]; file: string } | null => {
  for (const target of pseudo) {
    const blocks = clone(target.blocks);
    if (edit(blocks)) {
      return { files: pseudo.map((entry) => (entry.file === target.file ? { file: entry.file, blocks } : entry)), file: target.file };
    }
  }
  failures.push(`改変できる箇所が無い: ${name}`);
  return null;
};
const theoremLike = (blocks: ConvertedBlock[]) =>
  blocks.filter((block): block is Extract<ConvertedBlock, { statement: unknown }> => block.kind !== "heading" && block.kind !== "figure");
const firstParagraphWith = (blocks: ConvertedBlock[], type: Node["type"]) => {
  for (const block of theoremLike(blocks)) {
    for (const node of [...block.statement, ...(block.proof ?? [])]) {
      if (node.type === "paragraph" && node.children.some((child) => child.type === type)) return node;
    }
  }
  return undefined;
};

// 通るもの。
expectPass("英語版が一つも無い", []);
expectPass("擬似の英語版の全ファイル", pseudo);
expectPass("一部のファイルだけ", pseudo.slice(0, 3));
const reversed = pseudo.map(({ file, blocks }) => ({
  file,
  blocks: blocks.map((block) => {
    if (block.kind === "heading" || block.kind === "figure") return block;
    const reverse = (nodes: readonly Node[]): Node[] =>
      nodes.map((node) => (node.type === "paragraph" ? { type: "paragraph", children: [...node.children].reverse() } : node));
    return { ...block, statement: reverse(block.statement), ...(block.proof === undefined ? {} : { proof: reverse(block.proof) }) } as ConvertedBlock;
  }),
}));
expectPass("段落の中の並びを逆にした", reversed);

// 落ちるもの。
const cases: [string, (blocks: ConvertedBlock[]) => boolean][] = [
  ["段落から行中数式を一つ消した", (blocks) => {
    const paragraph = firstParagraphWith(blocks, "math");
    if (paragraph === undefined) return false;
    const at = paragraph.children.findIndex((child) => child.type === "math");
    (paragraph.children as Node[]).splice(at, 1);
    return true;
  }],
  ["数式の \\text の外を変えた", (blocks) => {
    const paragraph = firstParagraphWith(blocks, "math");
    const math = paragraph?.children.find((child) => child.type === "math");
    if (math === undefined || math.type !== "math") return false;
    (math as { tex: string }).tex += "+1";
    return true;
  }],
  ["参照の宛先を変えた", (blocks) => {
    const paragraph = firstParagraphWith(blocks, "ref");
    const ref = paragraph?.children.find((child) => child.type === "ref");
    const other = blocks.flatMap((block) => block.labels).find((label) => label !== (ref as { target?: string } | undefined)?.target);
    if (ref === undefined || other === undefined) return false;
    (ref as { target: string }).target = other;
    return true;
  }],
  ["参照を消した", (blocks) => {
    const paragraph = firstParagraphWith(blocks, "ref");
    if (paragraph === undefined) return false;
    (paragraph.children as Node[]).splice(paragraph.children.findIndex((child) => child.type === "ref"), 1);
    return true;
  }],
  ["地の文に日本語を残した", (blocks) => {
    const paragraph = firstParagraphWith(blocks, "text");
    const text = paragraph?.children.find((child) => child.type === "text");
    if (text === undefined) return false;
    (text as { value: string }).value += "である";
    return true;
  }],
  ["数式の \\text に日本語を残した", (blocks) => {
    const paragraph = firstParagraphWith(blocks, "math");
    const math = paragraph?.children.find((child) => child.type === "math");
    if (math === undefined) return false;
    (math as { tex: string }).tex += "\\text{とする}";
    return true;
  }],
  ["ラベルを変えた", (blocks) => {
    const block = blocks.find((candidate) => candidate.labels.length > 0);
    if (block === undefined) return false;
    (block as unknown as { labels: string[] }).labels = [...block.labels.slice(1), `${block.labels[0]}_renamed`];
    return true;
  }],
  ["ブロックの並びを入れ替えた", (blocks) => {
    if (blocks.length < 2) return false;
    [blocks[0], blocks[1]] = [blocks[1] as ConvertedBlock, blocks[0] as ConvertedBlock];
    return true;
  }],
  ["ブロックを消した", (blocks) => blocks.pop() !== undefined],
  ["lean の欄を変えた", (blocks) => {
    const block = theoremLike(blocks).find((candidate) => candidate.lean !== undefined && candidate.lean.length > 0);
    if (block === undefined) return false;
    (block as unknown as { lean: string[] }).lean = [...(block.lean ?? []), "Ising2D.not_a_declaration"];
    return true;
  }],
  ["証明を消した", (blocks) => {
    const block = theoremLike(blocks).find((candidate) => candidate.proof !== undefined && candidate.proof.length > 0);
    if (block === undefined) return false;
    delete (block as { proof?: unknown }).proof;
    return true;
  }],
  ["段落を二つ一つにまとめた", (blocks) => {
    for (const block of theoremLike(blocks)) {
      const statement = block.statement as Node[];
      const at = statement.findIndex((node, index) => node.type === "paragraph" && statement[index + 1]?.type === "paragraph");
      if (at < 0) continue;
      const [first, second] = [statement[at], statement[at + 1]] as [Extract<Node, { type: "paragraph" }>, Extract<Node, { type: "paragraph" }>];
      statement.splice(at, 2, { type: "paragraph", children: [...first.children, ...second.children] });
      return true;
    }
    return false;
  }],
  ["題の数式を変えた", (blocks) => {
    const block = blocks.find((candidate) => titleOf(candidate)?.tex !== undefined);
    const title = block === undefined ? undefined : titleOf(block);
    if (title === null || title === undefined) return false;
    (title as { tex: string }).tex += "'";
    return true;
  }],
  ["題を消した", (blocks) => {
    const block = theoremLike(blocks).find((candidate) => candidate.title !== null && candidate.title !== undefined);
    if (block === undefined) return false;
    delete (block as { title?: unknown }).title;
    return true;
  }],
  ["箇条の項目の中の数式を変えた", (blocks) => {
    for (const block of theoremLike(blocks)) {
      for (const node of [...block.statement, ...(block.proof ?? [])]) {
        if (node.type !== "list") continue;
        for (const item of node.items) {
          const found = item.flatMap((child) => (child.type === "paragraph" ? child.children : [child])).find((child) => child.type === "math");
          if (found === undefined) continue;
          (found as { tex: string }).tex += "+1";
          return true;
        }
      }
    }
    return false;
  }],
  ["最上位の別行立て数式を変えた", (blocks) => {
    const display = theoremLike(blocks).flatMap((block) => [...(block.proof ?? [])]).find((node) => node.type === "displayMath");
    if (display === undefined) return false;
    (display as { tex: string }).tex += "+1";
    return true;
  }],
  ["地の文だけの段落を空にした", (blocks) => {
    for (const block of theoremLike(blocks)) {
      const found = block.statement.find((node) => node.type === "paragraph" && node.children.every((child) => child.type === "text"));
      if (found === undefined) continue;
      (found as unknown as { children: Node[] }).children = [];
      return true;
    }
    return false;
  }],
  ["見出しの深さを変えた", (blocks) => {
    const heading = blocks.find((block) => block.kind === "heading");
    if (heading === undefined || heading.kind !== "heading") return false;
    (heading as { level: number }).level = heading.level === 1 ? 2 : 1;
    return true;
  }],
  ["ブロックの種類を変えた", (blocks) => {
    const block = theoremLike(blocks).find((candidate) => candidate.kind === "remark");
    if (block === undefined) return false;
    (block as { kind: string }).kind = "note";
    return true;
  }],
  ["図式の箱の位置を変えた", (blocks) => {
    for (const block of theoremLike(blocks)) {
      const found = block.statement.find((node) => node.type === "diagram");
      if (found === undefined || found.type !== "diagram" || found.boxes[0] === undefined) continue;
      (found.boxes[0] as { column: number }).column += 7;
      return true;
    }
    return false;
  }],
  ["主張の身分を変えた", (blocks) => {
    const block = theoremLike(blocks).find((candidate) => candidate.kind === "theorem" || candidate.kind === "claim");
    if (block === undefined) return false;
    (block as { standing?: string }).standing = block.standing === "mainTheorem" ? "subTheorem" : "mainTheorem";
    return true;
  }],
];
for (const [name, edit] of cases) {
  const result = mutated(name, edit);
  if (result !== null) expectFail(name, result.files, [], result.file);
}

// 規則の単体の試験（本文に例の少ない形）。
const paragraph = (...children: Node[]): Node => ({ type: "paragraph", children });
const text = (value: string): Node => ({ type: "text", value });
const math = (tex: string): Node => ({ type: "math", tex });
const listOf = (...items: Node[][]): Node => ({ type: "list", items });
const unitCases: [string, boolean, readonly Node[], readonly Node[]][] = [
  ["地の文だけの段落を空にした", false, [paragraph(text("これは注意である。"))], [paragraph()]],
  ["地の文だけの項目を空にした", false, [listOf([text("条件 A")])], [listOf([text("")])]],
  ["項目の中の二つの段落の間で数式を入れ替えた", false, [listOf([paragraph(math("a=1")), paragraph(math("b=2"))])], [listOf([paragraph(math("b=2")), paragraph(math("a=1"))])]],
  ["TODO を消した", false, [paragraph(text("x"), { type: "todo", value: "あとで書く" })], [paragraph(text("x"))]],
  ["日本語版の段落を英語版で段落に包まずに置いた", false, [paragraph(text("A"), math("x"), text("B"))], [text("A"), math("x"), text("B")]],
  ["項目の中の段落を包まずに置いた", true, [listOf([paragraph(text("A"), math("x"))])], [listOf([math("x"), text(" A")])]],
  ["項目の中の並びを変えた", true, [listOf([text("ここで"), math("a"), text("は")])], [listOf([math("a"), text(" is here")])]],
];
for (const [name, pass, source, translation] of unitCases) {
  if ((compareField(source, translation).length === 0) !== pass) failures.push(`${pass ? "通るはずが落ちた" : "落ちるはずが通った"}: ${name}`);
}
const mathKeyCases: [string, boolean, string, string][] = [
  ["\\text の中身を訳した", true, "a\\text{（仮定）}+b", "a\\text{ (assumption) }+b"],
  ["\\text の中の $…$ を変えた", false, "a\\text{ただし $n$ は整数}", "a\\text{where $n+1$ is an integer}"],
  ["\\text の中の \\(…\\) を足した", false, "a\\text{ただし $n$}", "a\\text{where $n$ and \\(m\\)}"],
  ["\\text の中の \\$ を区切りと読まない", true, "a\\text{\\$ 1 で $b$}", "a\\text{\\$1 for $b$}"],
  ["\\text の外の和文の約物", true, "x \\to y。", "x \\to y."],
  ["\\text の外を変えた", false, "x \\to y", "x \\to z"],
];
for (const [name, same, left, right] of mathKeyCases) {
  if ((mathKey(left) === mathKey(right)) !== same) failures.push(`数式の比べる形: ${same ? "同じはずが違った" : "違うはずが同じだった"}: ${name}`);
}
expectFail("日本語版に無い名前のファイルがある", pseudo, ["not_in_content.ts"]);

// ファイルから読む経路（`loadTranslatedContentFiles`）と、実行の形を通す。
const directory = mkdtempSync(join(tmpdir(), "translation-test-"));
try {
  for (const { file, blocks } of pseudo.slice(0, 2)) {
    writeFileSync(join(directory, file), `export default ${JSON.stringify(blocks)};\n`, "utf8");
  }
  const run = (extra: string[]) =>
    spawnSync(process.execPath, [join(structuredLatexDir, "tools", "verify-translation.ts"), "--content-en", directory, ...extra], {
      encoding: "utf8",
    });
  if (run([]).status !== 0) failures.push(`ファイルから読んだ擬似の英語版 2 ファイルが落ちた:\n${run([]).stderr}`);
  if (run(["--require-all"]).status === 0) failures.push("--require-all が、英語版の無いファイルが残るのに通った");
  writeFileSync(join(directory, "not_in_content.ts"), "export default [];\n", "utf8");
  if (run([]).status === 0) failures.push("日本語版に無い名前のファイルを置いても通った");
  const missingDirectory = spawnSync(
    process.execPath,
    [join(structuredLatexDir, "tools", "verify-translation.ts"), "--content-en", join(directory, "not-a-directory")],
    { encoding: "utf8" },
  );
  if (missingDirectory.status === 0) failures.push("--content-en に無いディレクトリを渡しても通った");
} finally {
  rmSync(directory, { recursive: true, force: true });
}

if (failures.length > 0) {
  console.error(`対応の検査の試験が ${failures.length} 件落ちた:\n  ${failures.join("\n  ")}`);
  process.exit(1);
}
console.log(
  `translation test: 擬似の英語版で通るもの 4 件と落ちるもの ${cases.length + 1} 件、規則の単体 ${unitCases.length + mathKeyCases.length} 件、` +
    "ファイルから読む経路 4 件の試験がすべて期待どおり",
);
