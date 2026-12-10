/**
 * 本文の英語版（`content-en/`）と日本語版（`content/`）の対応の検査。
 * 検査することの正本は english-translation-runbook の「ゴールライン」の対応の検査の項である。
 *
 * 二段で確かめる。
 *
 *   1. システムの翻訳検証 `validateLocalizedRevision`（I8: 訳は原文と同じ構造を持つ）。
 *      ブロックの id・種類・ラベル・並び・見出しの深さ・主張の身分・意味メタデータ（`lean` の欄など）の一致と、
 *      ブロックの欠落・訳にしか無いブロックを、システムの規則のまま確かめる。
 *      渡すのは英語版のあるファイルだけである。システムの検証は原文の全ファイルに訳があることを求めるが、
 *      この段では英語版を一ファイルずつ足していくので、英語版の無いファイルは数えて出すだけにする。
 *   2. このプロジェクトが認める差の規則（下の `compareField`）。システムは数式の文字列を完全一致で比べ、
 *      段落の中の数式と参照の並びも比べる。英語版では、数式の中の `\text{…}`（式変形の根拠の日本語）を訳し、
 *      段落の中の語順を英語に合わせて変える。そこで、ノードの骨格の差（`node_structure`）は、
 *      次の規則で一致したフィールドに限って allowance として説明する。それ以外の差は説明しない。
 *      - フィールド（`statement`・`proof`・`content`・`caption`）の段落・箇条・別行立て数式・図式の数と並びが一致する
 *        （地の文だけの段落も数える。段落に包まれずに並ぶ行中のノードの連なりは、最上位では段落と区別する）。
 *      - 段落ごとに、数式・ブロックへの参照・TODO の重複を込めた集まりと、地の文があるかどうかが一致する
 *        （地の文を訳し落として空にした段落を通さない）。箇条は項目の数が一致し、項目の中を同じ規則で比べる。
 *        別行立て数式は、それ自体が一致する。図式は箱・枠・矢印・位置・題の数式が一致する。
 *      - 数式は、`\text` 系の命令の中身を伏せ、和文の約物を欧文の約物に置き換え、空白の並びを一つにしたものを比べる。
 *        伏せた中身の中の行中数式（`$…$`）の集まりは、数式ごとに一致する。
 *
 * 加えて、英語版の地の文（テキスト・TODO・参照の表示・題・図式の題・数式の `\text` の中身を含む数式全体）に、
 * かな・漢字・和文の約物が無いことを確かめる。英語版の PDF は和文のフォントを読まないので、残れば無言で消える。
 */

import {
  validateLocalizedRevision,
  type LocalizationAllowance,
  type TranslationDivergence,
} from "../../structured-latex-system/domain-model/index.ts";
import type { ConvertedBlock, Node } from "../schema.ts";
import type { LoadedBlockFile } from "./content-modules.ts";

/** かな・漢字・和文の約物と全角形。 */
const JAPANESE_CHARACTER =
  /[　-〿぀-ゟ゠-ヿ㐀-䶿一-鿿豈-﫿！-｠ｦ-ﾟ]/;

/** 数式の中で、中身が地の文として組まれる命令。中身は訳してよい。 */
const TEXT_COMMANDS = ["text", "textbf", "textit", "textrm", "textsf", "texttt", "textup", "textnormal", "mbox", "intertext"];
const TEXT_COMMAND_PATTERN = new RegExp(`^\\\\(${TEXT_COMMANDS.join("|")})\\s*\\{`);

/** 数式の外へ出ている和文の約物と、それに当たる欧文の約物。 */
const PUNCTUATION: Record<string, string> = {
  "。": ".",
  "、": ",",
  "，": ",",
  "．": ".",
  "：": ":",
  "；": ";",
  "（": "(",
  "）": ")",
};

export type CorrespondenceProblem = { file: string; where: string; message: string };

export type CorrespondenceReport = {
  /** 日本語版のファイルの数。 */
  sourceFileCount: number;
  /** 英語版のあるファイル（日本語版の文書順）。 */
  translatedFiles: string[];
  /** 英語版の無いファイル（日本語版の文書順）。ゴールラインの「全ブロックの英語版がある」の残り。 */
  untranslatedFiles: string[];
  /** 比べたブロックの数。 */
  comparedBlockCount: number;
  problems: CorrespondenceProblem[];
};

/**
 * 数式の比べる形。`\text` 系の中身を伏せた骨組みと、伏せた中身にあった行中数式（`$…$` と `\(…\)`）の集まりの組を
 * 一つの文字列にする。波括弧の対応と行中数式の区切りは、`\` に続く一文字を飛ばして読む（`\{`・`\$` を数えない）。
 */
export function mathKey(tex: string): string {
  let skeleton = "";
  const innerMath: string[] = [];
  let index = 0;
  while (index < tex.length) {
    const match = TEXT_COMMAND_PATTERN.exec(tex.slice(index));
    if (match !== null) {
      let depth = 1;
      let cursor = index + match[0].length;
      while (cursor < tex.length && depth > 0) {
        const character = tex[cursor];
        if (character === "\\") {
          cursor += 2;
          continue;
        }
        if (character === "{") depth += 1;
        if (character === "}") depth -= 1;
        cursor += 1;
      }
      innerMath.push(...inlineMathIn(tex.slice(index + match[0].length, cursor - 1)));
      skeleton += `\\${match[1]}{…}`;
      index = cursor;
      continue;
    }
    const character = tex[index] ?? "";
    if (character === "\\") {
      skeleton += tex.slice(index, index + 2);
      index += 2;
      continue;
    }
    skeleton += PUNCTUATION[character] ?? character;
    index += 1;
  }
  return `${normalizeMath(skeleton)}⟨${innerMath.sort().join("⟩⟨")}⟩`;
}

/** `\text` の中身にある行中数式。`$…$` と `\(…\)` を拾い、`\$` は区切りとして読まない。 */
function inlineMathIn(inner: string): string[] {
  const found: string[] = [];
  let start: { at: number; close: "$" | "\\)" } | null = null;
  let index = 0;
  while (index < inner.length) {
    const pair = inner.slice(index, index + 2);
    if (start === null) {
      if (pair === "\\(") start = { at: index + 2, close: "\\)" };
      else if (inner[index] === "$") start = { at: index + 1, close: "$" };
    } else if ((start.close === "\\)" && pair === "\\)") || (start.close === "$" && inner[index] === "$")) {
      found.push(normalizeMath(inner.slice(start.at, index)));
      start = null;
    }
    index += inner[index] === "\\" ? 2 : 1;
  }
  return found;
}

function normalizeMath(tex: string): string {
  return tex.replace(/\s+/g, " ").trim();
}

const INLINE_TYPES: ReadonlySet<Node["type"]> = new Set(["text", "todo", "math", "ref", "cite", "image"]);

/**
 * 比べる単位の並び。段落・箇条・別行立て数式・図式はそれぞれ一つの単位である。
 * 段落に包まれずに並ぶ行中のノード（地の文・行中数式・参照など）の連なりは、フィールドの最上位では
 * 段落と別の種類（`inline`）にする。最上位のノードは空行でつながれて組まれ、包まれない連なりは
 * ノードごとに別の段落に割れるので、日本語版の段落を英語版で包まずに置くと段落の数が変わる。
 * 箇条の項目の中では、どちらも同じ一続きに組まれるので、段落として扱う。
 */
type Unit =
  | { kind: "paragraph" | "inline"; nodes: readonly Node[] }
  | { kind: "list"; items: readonly (readonly Node[])[] }
  | { kind: "displayMath"; tex: string }
  | { kind: "diagram"; node: Extract<Node, { type: "diagram" }> };

function unitsOf(nodes: readonly Node[], inItem: boolean): Unit[] {
  const units: Unit[] = [];
  let inline: Node[] = [];
  const flush = (): void => {
    if (inline.length > 0) units.push({ kind: inItem ? "paragraph" : "inline", nodes: inline });
    inline = [];
  };
  for (const node of nodes) {
    if (INLINE_TYPES.has(node.type)) {
      inline.push(node);
      continue;
    }
    flush();
    if (node.type === "paragraph") units.push({ kind: "paragraph", nodes: node.children });
    else if (node.type === "list") units.push({ kind: "list", items: node.items });
    else if (node.type === "displayMath") units.push({ kind: "displayMath", tex: node.tex });
    else if (node.type === "diagram") units.push({ kind: "diagram", node });
  }
  flush();
  return units;
}

/**
 * 段落の中の、数式・ブロックへの参照・TODO の重複を込めた集まり（並びは問わない）と、地の文があるかどうか。
 * 段落の中に箇条が入っていれば、項目の数を積み、項目の中身も同じ集まりへ積む。
 */
function bagOf(nodes: readonly Node[]): string[] {
  const bag: string[] = [];
  const walk = (list: readonly Node[]): void => {
    if (list.some((node) => node.type === "text" && node.value.trim() !== "")) bag.push("地の文");
    for (const node of list) {
      switch (node.type) {
        case "math":
          bag.push(`math:${mathKey(node.tex)}`);
          break;
        case "displayMath":
          bag.push(`displayMath:${mathKey(node.tex)}`);
          break;
        case "ref":
          bag.push(`ref:${node.target}`);
          break;
        case "cite":
          bag.push(`cite:${[...node.keys].join(",")}`);
          break;
        case "image":
          bag.push(`image:${node.assetKey}`);
          break;
        case "todo":
          bag.push("todo");
          break;
        case "paragraph":
          bag.push("paragraph");
          walk(node.children);
          break;
        case "list":
          bag.push(`list(${node.items.length})`);
          node.items.forEach(walk);
          break;
        case "diagram":
          bag.push(`diagram:${diagramKey(node)}`);
          break;
        case "text":
          break;
      }
    }
  };
  walk(nodes);
  return bag.sort();
}

function diagramKey(node: Extract<Node, { type: "diagram" }>): string {
  const mathOf = (title: readonly { type: string; tex?: string }[]): string[] =>
    title.flatMap((part) => (part.type === "math" && part.tex !== undefined ? [mathKey(part.tex)] : [])).sort();
  return JSON.stringify({
    groups: node.groups.map((group) => [group.id, mathOf(group.title)]),
    boxes: node.boxes.map((box) => [box.id, box.group ?? null, box.column, box.row, mathOf(box.title)]),
    edges: node.edges.map((edge) => [edge.from, edge.to]),
  });
}

const sameBag = (left: readonly string[], right: readonly string[]): boolean =>
  left.length === right.length && left.every((value, index) => value === right[index]);

/**
 * フィールド（または箇条の項目）の単位の並びを、このプロジェクトが認める差の規則で比べる。
 * 食い違いの説明を返す（一致なら空）。箇条の項目の中は、同じ規則で再帰して比べる。
 */
export function compareField(source: readonly Node[], translation: readonly Node[], where = ""): string[] {
  const inItem = where !== "";
  const sourceUnits = unitsOf(source, inItem);
  const translatedUnits = unitsOf(translation, inItem);
  const shape = (units: readonly Unit[]): string => units.map((unit) => unit.kind).join(" ");
  if (shape(sourceUnits) !== shape(translatedUnits)) {
    return [`${where}段落・箇条・別行立て数式の並びが違う: 日本語版 [${shape(sourceUnits)}] / 英語版 [${shape(translatedUnits)}]`];
  }
  const differences: string[] = [];
  sourceUnits.forEach((sourceUnit, index) => {
    const translatedUnit = translatedUnits[index];
    const position = `${where}${index + 1} 番目の ${sourceUnit.kind}`;
    if (sourceUnit.kind === "list" && translatedUnit?.kind === "list") {
      if (sourceUnit.items.length !== translatedUnit.items.length) {
        differences.push(`${position}: 項目の数が違う（${sourceUnit.items.length} / ${translatedUnit.items.length}）`);
        return;
      }
      sourceUnit.items.forEach((item, itemIndex) => {
        differences.push(...compareField(item, translatedUnit.items[itemIndex] ?? [], `${position}の ${itemIndex + 1} 番目の項目の `));
      });
      return;
    }
    const keyOf = (unit: Unit | undefined): string[] => {
      if (unit === undefined) return [];
      if (unit.kind === "paragraph" || unit.kind === "inline") return bagOf(unit.nodes);
      if (unit.kind === "displayMath") return [`displayMath:${mathKey(unit.tex)}`];
      if (unit.kind === "diagram") return [`diagram:${diagramKey(unit.node)}`];
      return [];
    };
    const missing = bagDifference(keyOf(sourceUnit), keyOf(translatedUnit));
    if (missing !== null) differences.push(`${position}: ${missing}`);
  });
  return differences;
}

function bagDifference(source: readonly string[], translation: readonly string[]): string | null {
  if (sameBag(source, translation)) return null;
  const remaining = [...translation];
  const onlySource: string[] = [];
  for (const item of source) {
    const at = remaining.indexOf(item);
    if (at >= 0) remaining.splice(at, 1);
    else onlySource.push(item);
  }
  const clip = (items: readonly string[]): string =>
    items.slice(0, 3).map((item) => `「${item.slice(0, 120)}」`).join("、") + (items.length > 3 ? ` ほか ${items.length - 3} 件` : "");
  return [
    onlySource.length > 0 ? `日本語版にだけある ${clip(onlySource)}` : "",
    remaining.length > 0 ? `英語版にだけある ${clip(remaining)}` : "",
  ]
    .filter((part) => part !== "")
    .join("。");
}

/** 英語版のブロックの地の文に残った、かな・漢字・和文の約物の箇所。 */
function japaneseIn(block: ConvertedBlock): string[] {
  const found: string[] = [];
  const check = (where: string, value: string | undefined): void => {
    if (value === undefined) return;
    const match = JAPANESE_CHARACTER.exec(value);
    if (match !== null) {
      const at = match.index;
      found.push(`${where}: 「${value.slice(Math.max(0, at - 20), at + 20).replace(/\s+/g, " ")}」`);
    }
  };
  const title = titleOf(block);
  if (title !== null && title !== undefined) {
    check("題", title.text);
    check("題の数式", title.tex);
  }
  const walk = (field: string, nodes: readonly Node[]): void => {
    for (const node of nodes) {
      switch (node.type) {
        case "text":
        case "todo":
          check(field, node.value);
          break;
        case "math":
        case "displayMath":
          check(`${field}の数式`, node.tex);
          break;
        case "ref":
          check(`${field}の参照の表示`, node.label);
          break;
        case "cite":
          check(`${field}の引用の箇所`, node.note);
          break;
        case "image":
          check(`${field}の画像の代替文`, node.alt);
          break;
        case "paragraph":
          walk(field, node.children);
          break;
        case "list":
          node.items.forEach((item) => walk(field, item));
          break;
        case "diagram":
          for (const part of [...node.groups, ...node.boxes].flatMap((element) => element.title)) {
            check(`${field}の図式の題`, part.type === "text" ? part.value : part.tex);
          }
          break;
      }
    }
  };
  for (const [field, nodes] of fieldsOf(block)) walk(field, nodes);
  return found;
}

/** 題。図表のブロックは題を持たない（キャプションは `caption` のフィールドで比べる）。 */
export function titleOf(block: ConvertedBlock): { text?: string; tex?: string } | null | undefined {
  return block.kind === "figure" ? undefined : block.title;
}

function fieldsOf(block: ConvertedBlock): [string, readonly Node[]][] {
  if (block.kind === "heading") return [];
  if (block.kind === "figure") return [["content", block.content], ["caption", block.caption ?? []]];
  return [["statement", block.statement], ["proof", block.proof ?? []]];
}

/** 題の比べる形。見出しの題も定理型の題も、有無と数式の骨組みを比べる（文言は訳す）。 */
function titleDifference(source: ConvertedBlock, translation: ConvertedBlock): string | null {
  const describe = (block: ConvertedBlock): string => {
    const title = titleOf(block);
    if (title === null || title === undefined) return "題なし";
    return [
      title.text === undefined ? "" : "text",
      title.tex === undefined ? "" : `tex:${mathKey(title.tex)}`,
    ]
      .filter((part) => part !== "")
      .join(" ");
  };
  const left = describe(source);
  const right = describe(translation);
  return left === right ? null : `題の形が違う: 日本語版 ${left} / 英語版 ${right}`;
}

/**
 * 日本語版の全ファイルと英語版のあるファイルを受け取り、対応を確かめる。
 * `unmatched` は、日本語版に同じ名前の無い英語版のファイル。
 */
export function checkTranslationCorrespondence(
  sourceFiles: readonly LoadedBlockFile[],
  translatedFiles: readonly LoadedBlockFile[],
  unmatched: readonly string[],
): CorrespondenceReport {
  const problems: CorrespondenceProblem[] = unmatched.map((file) => ({
    file,
    where: "ファイル",
    message: "日本語版の content/ に同じ名前のファイルが無い",
  }));
  const translatedNames = new Set(translatedFiles.map(({ file }) => file));
  const pairedSources = sourceFiles.filter(({ file }) => translatedNames.has(file));

  // このプロジェクトの規則で一致したフィールド。システムの骨格の差のうち、これに当たるものだけを説明する。
  const acceptedFields = new Set<string>();
  const fieldKey = (file: string, blockId: string, field: string): string => `${file}\u0000${blockId}\u0000${field}`;
  let comparedBlockCount = 0;
  for (const translated of translatedFiles) {
    const source = pairedSources.find(({ file }) => file === translated.file);
    if (source === undefined) continue;
    const sourceById = new Map(source.blocks.map((block) => [block.id, block]));
    for (const block of translated.blocks) {
      for (const found of japaneseIn(block)) {
        problems.push({ file: translated.file, where: block.id, message: `かな・漢字・和文の約物がある（${found}）` });
      }
      const sourceBlock = sourceById.get(block.id);
      if (sourceBlock === undefined || sourceBlock.kind !== block.kind) continue;
      comparedBlockCount += 1;
      const title = titleDifference(sourceBlock, block);
      if (title !== null) problems.push({ file: translated.file, where: block.id, message: title });
      const translatedFields = new Map(fieldsOf(block));
      for (const [field, nodes] of fieldsOf(sourceBlock)) {
        const differences = compareField(nodes, translatedFields.get(field) ?? []);
        if (differences.length === 0) {
          acceptedFields.add(fieldKey(translated.file, block.id, field));
          continue;
        }
        for (const message of differences) {
          problems.push({ file: translated.file, where: `${block.id}.${field}`, message });
        }
      }
    }
  }

  const allowance: LocalizationAllowance = {
    explain: (divergence: TranslationDivergence) => {
      if (
        divergence.kind === "node_structure" &&
        acceptedFields.has(fieldKey(divergence.segmentKey, divergence.blockId, divergence.field))
      ) {
        return {
          explained: true,
          reason:
            "数式の \\text の中身の訳と段落の中の語順の違いだけで、段落ごとの数式と参照の集まりは一致する（tools/translation-correspondence.ts）",
        };
      }
      return { explained: false };
    },
  };
  const segment = ({ file, blocks }: LoadedBlockFile) => ({ key: file, blocks, notes: [] });
  const validated = validateLocalizedRevision(
    {
      documentId: "complex-matrix-ising",
      sourceLocale: "ja",
      localizations: [
        {
          locale: "ja",
          translatedFrom: null,
          translatedFromRevision: null,
          revision: { documentId: "complex-matrix-ising", revision: 1, segments: pairedSources.map(segment) },
        },
        {
          locale: "en",
          translatedFrom: "ja",
          translatedFromRevision: 1,
          revision: {
            documentId: "complex-matrix-ising",
            revision: 1,
            segments: translatedFiles.filter(({ file }) => !unmatched.includes(file)).map(segment),
          },
        },
      ],
    },
    { en: allowance },
  );
  if (!validated.success) {
    const error = validated.error;
    for (const issue of error.issues) {
      // 構造の食い違いは、ファイル名の代わりに、比べたファイルの並びの中の位置（`segments[<位置>]`）で場所を示す。
      const path = "path" in issue && typeof issue.path === "string" ? issue.path : "";
      const position = /^segments\[(\d+)\]/.exec(path);
      const file =
        "segmentKey" in issue && typeof issue.segmentKey === "string"
          ? issue.segmentKey
          : (pairedSources[Number(position?.[1])]?.file ?? "（システムの翻訳検証）");
      problems.push({ file, where: "code" in issue ? issue.code : "形の検証", message: JSON.stringify(issue) });
    }
  }

  return {
    sourceFileCount: sourceFiles.length,
    translatedFiles: translatedFiles.map(({ file }) => file),
    untranslatedFiles: sourceFiles.map(({ file }) => file).filter((file) => !translatedNames.has(file)),
    comparedBlockCount,
    problems,
  };
}
