#!/usr/bin/env node
/**
 * 最終成果物（論文・書籍）の生成器。**入力は `content/` だけ**。
 *
 * README 7 節「証明の正本は content/。ここだけから最終成果物を生成する」を実装する。
 * `notes/` は文書本体ではないので、このファイルは `loadNoteFiles` を**呼ばない**
 * （混入していないことは `tools/verify-no-notes-in-output.ts` が機械的に検査する）。
 *
 * 変換規則:
 *   - 文書順 = content のファイル名昇順 × 各ファイルの配列順（＝正準表現をそのまま使う）
 *   - 見出し `level` 1..6 → `\section` / `\subsection` / ... の節構造
 *   - 定理型ブロック → amsthm の環境（definition / claim / theorem / remark / note）
 *   - `proof` → `proof` 環境
 *   - ブロックの `labels` → `\label{lab:<ラベル>}`、`ref()` → `\cref{lab:<ラベル>}`
 *   - `math` → `$...$`、`displayMath` → `\[...\]`（KaTeX 向けの LaTeX 文字列をそのまま渡す）
 *   - `list` → `itemize`、`todo` → 目立つ未完マーカー
 *
 *   - 図表ブロック `figure` → `figure` 環境（位置を固定する `[H]`）。番号は章ごとに振り直す（「図 1.1」）
 *   - 図式ノード `diagram` → TikZ の絵（座標はシステムの共有の幾何が決める。HTML 側と同じ座標）
 *
 * **入力言語のうち、この出力器がまだ対応していない語彙**（画像ノード `image`、引用ノード `cite`。
 * いずれもこのプロジェクトの content には 1 件も無い）は、黙って落とさず**明示的に
 * エラーにする**。網羅性の穴を無音にすると、後から書いたときに出力から消えるため。
 *
 * 使い方:
 *   node tools/build-latex.ts            .tex を生成する
 *   node tools/build-latex.ts --pdf      .tex を生成し tectonic で PDF まで作る
 *   node tools/build-latex.ts --lang en [--pdf] [--content-en <dir>]
 *                                        英語版（content-en/）から build/document-en.tex（と .pdf）を作る。
 *                                        和文のフォントを読まず、定理型の名前と見出し語を英語にする。
 *                                        日本語版の全ファイルに英語版が無ければ落とす（参照先が欠けるため）
 */

import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

import {
  describeDiagramLayoutError,
  layoutDiagram,
} from "../../structured-latex-system/renderers/diagram/layout.ts";
import {
  DIAGRAM_TIKZ_PREAMBLE,
  renderDiagramTikz,
} from "../../structured-latex-system/renderers/latex/diagram.ts";
import type {
  FigureBlock,
  HeadingBlock,
  Node,
  TheoremLikeBlock,
  TheoremLikeKind,
} from "../schema.ts";
import { latexChapterCounterSetup } from "../../structured-latex-system/renderers/chapter-numbering.ts";
import { CHAPTER_NUMBERING } from "./chapter-numbering.ts";
import {
  contentEnDir,
  listContentFilesInDocumentOrder,
  loadContentFiles,
  loadTranslatedContentFiles,
  structuredLatexDir,
} from "./content-modules.ts";
import { escapeText, inlineMathForLatex, mathForLatex } from "./latex-escape.ts";

/**
 * 和文フォント。既定は macOS のヒラギノ（手元の作業環境）。
 * Linux（GitHub Actions の ubuntu-latest）にはヒラギノが無く、指定したフォントが
 * 見つからないと xeCJK/fontspec がエラーで止まるため、環境変数で差し替えられるようにする。
 * CI では fonts-noto-cjk の "Noto Serif CJK JP" / "Noto Sans CJK JP" を渡す。
 */
const cjkMainFont = process.env.ISING_PDF_CJK_MAIN_FONT ?? "Hiragino Mincho ProN";
const cjkSansFont = process.env.ISING_PDF_CJK_SANS_FONT ?? "Hiragino Sans";

const buildDir = join(structuredLatexDir, "build");
const languageIndex = process.argv.indexOf("--lang");
const language = languageIndex >= 0 ? process.argv[languageIndex + 1] : "ja";
if (language !== "ja" && language !== "en") {
  throw new Error(`--lang に指定できるのは ja と en だけである: ${String(language)}`);
}
const contentEnIndex = process.argv.indexOf("--content-en");
const translationDir = contentEnIndex >= 0 ? resolve(process.argv[contentEnIndex + 1] ?? "") : contentEnDir;
const documentName = language === "en" ? "document-en" : "document";
const texPath = join(buildDir, `${documentName}.tex`);
const pdfPath = join(buildDir, `${documentName}.pdf`);
const withPdf = process.argv.includes("--pdf");

/**
 * 図式の絵の大きさの上限（pt）。幅は版面の幅（A4、左右の余白 25mm → 160mm ≒ 455pt）から少し内側、
 * 高さは版面の高さ（297mm − 50mm ≒ 702pt）からキャプションの数行分を除いた値に取る。
 * これを超える図式は、座標と文字を同じ倍率で縮めて収める（はみ出すとキャプションが紙の外へ出る）。
 */
const DIAGRAM_MAX_WIDTH_PT = 440;
const DIAGRAM_MAX_HEIGHT_PT = 600;

/** amsthm の環境名と見出し語。定理型 kind と 1 対 1 に対応させる。 */
const THEOREM_ENVIRONMENTS: Record<TheoremLikeKind, { env: string; heading: string }> = {
  definition: { env: "definition", heading: "定義" },
  claim: { env: "claim", heading: "主張" },
  theorem: { env: "theorem", heading: "定理" },
  remark: { env: "remark", heading: "注意" },
  note: { env: "structurednote", heading: "ノート" },
  overview: { env: "overview", heading: "概要" },
};

/**
 * 見出しの深さ → LaTeX の節コマンド。
 * content の level 1 は部（数学的道具立て・分配関数・固有値問題・熱力学極限・臨界点）で、
 * 章はすべて level 2 である。そこで level 1 を `\part`、level 2 を `\section` へ写す。
 * こうすると定理番号が「章番号.通し番号」になり、章より前に置かれたブロックが
 * 0.x 番になる不自然さも消える。
 */
const SECTION_COMMANDS = [
  "part",
  "section",
  "subsection",
  "subsubsection",
  "paragraph",
  "subparagraph",
] as const;


/** 和文のフォント。欧文フォントに無い記号を和文フォント側で組む指定を含む（英語版は読まない）。 */
function japaneseFonts(): string {
  return `\\usepackage{xeCJK}
\\setCJKmainfont{${cjkMainFont}}
\\setCJKsansfont{${cjkSansFont}}
% 欧文フォントに無い記号（★ = 実数解析への移行点の印、′ = 章 C' のプライム、⇒ ⇐ = 同値の証明の向き、
% ブロックの題の平文に書く ε π ≤ ≥ と句読点「、」「。」）は和文フォント側で組む。指定が無いと**無言で消える**。
\\xeCJKDeclareCharClass{CJK}{"2605, "2032, "2033, "21D0, "21D2, "03B5, "03C0, "2264, "2265, "3001, "3002}
`;
}

const JAPANESE_NAMES = `% 見出し語を日本語にする。
\\renewcommand{\\contentsname}{目次}
\\renewcommand{\\partname}{部}
\\renewcommand{\\proofname}{証明}
`;

/**
 * 英語版の文字の指定。見出し語は article の既定（Contents・Part・Proof）をそのまま使う。
 * 日本語版が和文フォントで組んでいる記号（`japaneseFonts` の xeCJKDeclareCharClass と同じ一覧）は、
 * 欧文フォントに無いので、数式の記号として組む。指定が無いと**無言で消える**（PDF の検査で落ちる）。
 */
const ENGLISH_NAMES = `\\usepackage{newunicodechar}
\\newunicodechar{★}{\\ensuremath{\\bigstar}}
\\newunicodechar{′}{\\ensuremath{{}^{\\prime}}}
\\newunicodechar{″}{\\ensuremath{{}^{\\prime\\prime}}}
\\newunicodechar{⇐}{\\ensuremath{\\Leftarrow}}
\\newunicodechar{⇒}{\\ensuremath{\\Rightarrow}}
\\newunicodechar{ε}{\\ensuremath{\\varepsilon}}
\\newunicodechar{π}{\\ensuremath{\\pi}}
\\newunicodechar{≤}{\\ensuremath{\\le}}
\\newunicodechar{≥}{\\ensuremath{\\ge}}
`;

const JAPANESE_THEOREMS = `\\theoremstyle{definition}
\\newtheorem{definition}{定義}[section]
\\newtheorem{claim}[definition]{主張}
\\newtheorem{theorem}[definition]{定理}
\\newtheorem{remark}[definition]{注意}
\\newtheorem{structurednote}[definition]{ノート}
\\newtheorem{overview}[definition]{概要}

\\crefname{definition}{定義}{定義}
\\crefname{claim}{主張}{主張}
\\crefname{theorem}{定理}{定理}
\\crefname{remark}{注意}{注意}
\\crefname{structurednote}{ノート}{ノート}
\\crefname{overview}{概要}{概要}
\\crefname{section}{節}{節}

% 図表は定理型とは別の番号を持ち、章（\\section）ごとに振り直す（HTML 側 build-html.ts と同じ規則）。
\\renewcommand{\\figurename}{図}
\\numberwithin{figure}{section}
\\crefname{figure}{図}{図}
`;

// 欧文は語の間でしか改行できないので、長い行内数式の前で行分けに失敗して版面からはみ出す。
// 行の伸びの許容を足し、はみ出す代わりに語の間を広げさせる。
const ENGLISH_LINE_BREAKING = `\\setlength{\\emergencystretch}{3em}
`;

const ENGLISH_THEOREMS = `\\theoremstyle{definition}
\\newtheorem{definition}{Definition}[section]
\\newtheorem{claim}[definition]{Claim}
\\newtheorem{theorem}[definition]{Theorem}
\\newtheorem{remark}[definition]{Remark}
\\newtheorem{structurednote}[definition]{Note}
\\newtheorem{overview}[definition]{Overview}

\\crefname{definition}{Definition}{Definitions}
\\crefname{claim}{Claim}{Claims}
\\crefname{theorem}{Theorem}{Theorems}
\\crefname{remark}{Remark}{Remarks}
\\crefname{structurednote}{Note}{Notes}
\\crefname{overview}{Overview}{Overviews}
\\crefname{section}{Section}{Sections}

% 図表は定理型とは別の番号を持ち、章（\\section）ごとに振り直す（HTML 側 build-html.ts と同じ規則）。
\\numberwithin{figure}{section}
\\crefname{figure}{Figure}{Figures}
`;

const contentFiles = language === "en" ? await loadEnglishContentFiles() : await loadContentFiles();

/** 英語版の全ファイル。日本語版のファイルに一つでも英語版が無ければ、組んだ文書の参照先が欠けるので落とす。 */
async function loadEnglishContentFiles() {
  const { files, unmatched } = await loadTranslatedContentFiles(translationDir);
  const present = new Set(files.map(({ file }) => file));
  const missing = listContentFilesInDocumentOrder().filter((file) => !present.has(file));
  if (missing.length > 0 || unmatched.length > 0) {
    throw new Error(
      `英語版の PDF は、日本語版の全ファイルに英語版が揃うまで組めない（${translationDir}）:\n` +
        missing.map((file) => `  英語版が無い: ${file}`).concat(unmatched.map((file) => `  日本語版に無い: ${file}`)).join("\n"),
    );
  }
  return files;
}

// ラベル → ブロック id。相互参照の解決に使う（型でも保証済みだが、生成時にも確かめる）。
const labelOwner = new Map<string, string>();
for (const { blocks } of contentFiles) {
  for (const block of blocks) {
    for (const label of block.labels) labelOwner.set(label, block.id);
  }
}

const usedRefs: { target: string; blockId: string }[] = [];
const suspiciousTexts: { blockId: string; sample: string }[] = [];
const unpairedStrong: string[] = [];
const body: string[] = [];
let blockCount = 0;
let headingCount = 0;
let proofCount = 0;
let todoCount = 0;

for (const { blocks } of contentFiles) {
  for (const block of blocks) {
    blockCount += 1;
    if (block.kind === "heading") {
      headingCount += 1;
      body.push(renderHeading(block));
      continue;
    }
    if (block.kind === "figure") {
      body.push(renderFigure(block));
      continue;
    }
    const rendered = renderTheoremLike(block);
    if (rendered.includes("**")) unpairedStrong.push(block.id);
    body.push(rendered);
  }
}

// 太字にできなかった強調の印 `**` は、そのままの文字として組まれる。
if (unpairedStrong.length > 0) {
  throw new Error(
    `太字にできない強調の印 ** が残るブロックがある（生成を中止）:\n${unpairedStrong.map((id) => `  ${id}`).join("\n")}\n` +
      "  強調は一つの段落か箇条の一項の中で閉じ、別行立て数式をまたがないこと。",
  );
}

// 相互参照の解決検査（未解決が 1 件でもあれば生成を中止する）。
const unresolved = usedRefs.filter((use) => !labelOwner.has(use.target));
if (unresolved.length > 0) {
  const detail = unresolved.map((use) => `  ${use.blockId} -> "${use.target}"`).join("\n");
  throw new Error(`未解決の相互参照がある（生成を中止）:\n${detail}`);
}

mkdirSync(buildDir, { recursive: true });
writeFileSync(texPath, renderDocument(body.join("\n\n")), "utf8");

// 地の文に「数式のつもりの記法」が混じっていると、そのまま素の文字として組まれる
// （例: text ノードの "2^M" は上付きにならない）。content 側の判断材料として警告する。
if (suspiciousTexts.length > 0) {
  console.warn(
    `警告: 地の文に数式記法らしき文字がある ${suspiciousTexts.length} 件` +
      "（そのままの文字として組まれる。math ノードにするか記法を直すこと）:",
  );
  for (const item of suspiciousTexts.slice(0, 10)) {
    console.warn(`  ${item.blockId}: ${item.sample}`);
  }
}

console.log(
  `generated ${texPath}\n` +
    `  ブロック ${blockCount} 件（見出し ${headingCount}、証明 ${proofCount}、TODO ${todoCount}）` +
    ` / ラベル ${labelOwner.size} 件 / 相互参照 ${usedRefs.length} 件（すべて解決）`,
);

if (!withPdf) {
  console.log("  PDF まで作るには --pdf を付ける");
  process.exit(0);
}

// --- PDF ビルド --------------------------------------------------------------
const result = spawnSync("tectonic", ["-X", "compile", "--keep-logs", texPath], {
  cwd: buildDir,
  encoding: "utf8",
  maxBuffer: 64 * 1024 * 1024,
});
if (result.error !== undefined) {
  throw new Error(
    `tectonic を起動できなかった: ${result.error.message}\n  導入: brew install tectonic`,
  );
}
const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
if (result.status !== 0) {
  writeFileSync(join(buildDir, "tectonic-error.log"), output, "utf8");
  const errorLines = output
    .split("\n")
    .filter((line) => /^error|! |Undefined control sequence|Missing/.test(line))
    .slice(0, 30);
  throw new Error(
    `PDF のビルドに失敗した（詳細: ${join(buildDir, "tectonic-error.log")}）:\n${errorLines.join("\n")}`,
  );
}

// LaTeX の警告は **stdout ではなくログファイル**にしか出ない（tectonic は要約しか出さない）。
// 実測: `\cref{lab:missing}` を含む文書でも tectonic の終了コードは 0、stdout に警告は無い。
const logText = readFileSync(join(buildDir, `${documentName}.log`), "utf8");

// TeX はログの行を 79 文字で折り返す。折り返しをつなげないと、長いラベルの警告を見逃す。
const unwrappedLogText = logText.replace(/(.{79})\n/g, "$1");

// 1. 未解決参照。
const undefinedRefs = [
  ...unwrappedLogText.matchAll(/Reference `([^']+)' on page [^ ]+ undefined/g),
].map((m) => m[1]);
if (undefinedRefs.length > 0) {
  throw new Error(`PDF に未解決参照が残っている: ${[...new Set(undefinedRefs)].join(", ")}`);
}

// 2. ラベルの重複（参照先が一意に決まらなくなる）。
if (/There were multiply-defined labels/.test(unwrappedLogText)) {
  const duplicated = [...unwrappedLogText.matchAll(/Label `([^']+)' multiply defined/g)].map((m) => m[1]);
  throw new Error(`PDF にラベルの重複がある: ${[...new Set(duplicated)].join(", ")}`);
}

// 3. フォントに無い文字は**無言で消える**ので、1 件でも許さない。
const missingChars = [...new Set([...logText.matchAll(/Missing character: There is no (.) /g)].map((m) => m[1]))];
if (missingChars.length > 0) {
  throw new Error(
    `PDF に組めない文字がある（出力から無言で消える）: ${missingChars.join(" ")}\n` +
      (language === "en"
        ? "  対処: 英語版は和文のフォントを読まない。かな・漢字・和文の約物を英語にし、記号は数式で書く"
        : "  対処: プリアンブルの xeCJKDeclareCharClass にコードポイントを追加する"),
  );
}

// 4. 版面をはみ出した行。右余白（geometry の margin）を超えると紙の外へ出て内容が読めなくなる。
const RIGHT_MARGIN_PT = 71; // 25mm ≒ 71pt
const overfull = [...logText.matchAll(/Overfull \\hbox \(([0-9.]+)pt too wide\)/g)]
  .map((m) => Number(m[1]))
  .filter((width) => width > RIGHT_MARGIN_PT);
if (overfull.length > 0) {
  throw new Error(
    `版面から出て内容が切れている行が ${overfull.length} 件ある` +
      `（最大 ${Math.max(...overfull).toFixed(1)}pt 超過）。\n` +
      "  別行立て数式は fitdisplay が自動で縮めるので、残るのは地の文か行内数式。\n" +
      `  詳細: ${join(buildDir, `${documentName}.log`)} の Overfull \\hbox`,
  );
}

const pageMatch = logText.match(/Output written on [^(]+\((\d+) pages?/);
const pageCount = pageMatch?.[1];
if (pageCount === undefined) {
  throw new Error("ビルドログからページ数を取得できなかった（ビルドが途中で終わった可能性）");
}

// 生成物にノートが混入していないことは verify-no-notes-in-output.ts が検査する。
const overfullAll = [...logText.matchAll(/Overfull \\hbox \(([0-9.]+)pt too wide\)/g)].length;
console.log(
  `built ${pdfPath}: ${pageCount} ページ、未解決参照 0 件、組めない文字 0 件、` +
    `版面外へ出た行 0 件（軽微な overfull ${overfullAll} 件は余白内）`,
);

// --- レンダリング ------------------------------------------------------------

function renderDocument(inner: string): string {
  const english = language === "en";
  return `% 自動生成ファイル — 直接編集しない。
% 生成元: structured-latex/${english ? "content-en" : "content"}/（tools/build-latex.ts）
% 再生成: cd structured-latex && npm run ${english ? "build:pdf:en" : "build:pdf"}
\\documentclass[11pt,a4paper]{article}

\\usepackage{amsmath}
\\usepackage{amssymb}
\\usepackage{amsthm}
\\usepackage[margin=25mm]{geometry}
\\usepackage{graphicx}
\\usepackage{float}
\\usepackage{tikz}
% 図式の箱の題を、行の長さを揃えて折り返す定義（システムの renderers/latex/diagram.ts が持つ）。
${DIAGRAM_TIKZ_PREAMBLE}
${english ? "" : japaneseFonts()}\\usepackage[hidelinks]{hyperref}
\\usepackage[nameinlink]{cleveref}

${english ? ENGLISH_NAMES : JAPANESE_NAMES}
% 数式の中からブロックを引く（HTML 側 build-html.ts と同じ記法。lambda 側と同一の定義）
\\newcommand{\\blkref}[1]{\\text{\\cref{lab:#1}}}

% 版面より広い別行立て数式を、はみ出す分だけ自動で縮める。
% 縮めないと紙の外へ出て**内容が読めなくなる**（実測で 22 箇所）。
\\newsavebox{\\displaymathbox}
\\newlength{\\displaymathwidth}
\\newcommand{\\fitdisplay}[1]{%
  \\sbox{\\displaymathbox}{\\ensuremath{\\displaystyle #1}}%
  \\setlength{\\displaymathwidth}{\\wd\\displaymathbox}%
  \\ifdim\\displaymathwidth>\\linewidth
    \\begin{equation*}\\resizebox{\\linewidth}{!}{\\usebox{\\displaymathbox}}\\end{equation*}%
  \\else
    \\begin{equation*}#1\\end{equation*}%
  \\fi
}

${english ? ENGLISH_THEOREMS : JAPANESE_THEOREMS}
${english ? ENGLISH_LINE_BREAKING : ""}\\title{${english ? "Exact solution of the two-dimensional Ising model" : "2次元 Ising 模型の厳密解"}}
\\date{}

\\begin{document}
\\maketitle
\\tableofcontents
\\clearpage

% 章番号の振り出し（tools/chapter-numbering.ts。HTML 側と同じ宣言）
${latexChapterCounterSetup(CHAPTER_NUMBERING, "section")}

${inner}

\\end{document}
`;
}

function renderHeading(block: HeadingBlock): string {
  const command = SECTION_COMMANDS[block.level - 1] ?? "paragraph";
  const title = renderTitle(block.title, block.id);
  const labels = block.labels.map((label) => `\\label{lab:${label}}`).join("");
  if (title.includes("**")) unpairedStrong.push(block.id);
  return `\\${command}{${title}}${labels}`;
}

function renderTheoremLike(block: TheoremLikeBlock): string {
  const { env } = THEOREM_ENVIRONMENTS[block.kind];
  // `]` を含むタイトル（例: `\arg^{[0,2\pi)}`）で引数が途中で切れないよう波括弧で包む。
  const title =
    block.title === null || block.title === undefined
      ? ""
      : `[{${renderTitle(block.title, block.id)}}]`;
  const anchors = [
    `\\label{blk:${block.id}}`,
    ...block.labels.map((label) => `\\label{lab:${label}}`),
  ].join("");
  const statement = renderNodes(block.statement, block.id);
  const parts = [`\\begin{${env}}${title}${anchors}\n${statement}\n\\end{${env}}`];
  if (block.proof !== undefined && block.proof.length > 0) {
    proofCount += 1;
    parts.push(`\\begin{proof}\n${renderNodes(block.proof, block.id)}\n\\end{proof}`);
  }
  return parts.join("\n\n");
}

function renderFigure(block: FigureBlock): string {
  const content = renderNodes(block.content, block.id);
  // キャプションは \caption の引数なので段落の区切り（空行）を入れられない。行内として連結する。
  const caption = (block.caption ?? []).map((node) => renderInline(node, block.id)).join(" ");
  const anchors = [
    `\\label{blk:${block.id}}`,
    ...block.labels.map((label) => `\\label{lab:${label}}`),
  ].join("");
  return `\\begin{figure}[H]\n\\centering\n${content}\n\\caption{${caption}}${anchors}\n\\end{figure}`;
}

function renderTitle(
  title: { text?: string; tex?: string } | null | undefined,
  blockId = "(title)",
): string {
  if (title === null || title === undefined) return "";
  if (title.tex !== undefined) return renderTitleTex(title.tex);
  const text = title.text ?? "";
  // 地の文と同じく、数式記法らしき文字は素の文字として組まれてしまう
  // （実測: タイトルの "2^M" が上付きにならない）。
  if (/[\^_`]/.test(text)) suspiciousTexts.push({ blockId, sample: text.slice(0, 60) });
  return escapeText(text);
}

/**
 * 数式で書いた題を組む。題を丸ごと一つの数式にすると、`\text{…}` の地の文の中で改行できず、
 * 長い題が版面からはみ出す。最上位の `\text{…}` を地の文として数式の外へ出し、残りを数式の断片として組む。
 * 断片の `\left`/`\right` や `\begin`/`\end` の対が崩れる題は、分けずに一つの数式のまま組む。
 */
function renderTitleTex(tex: string): string {
  const opener = "\\text{";
  const parts: { kind: "text" | "math"; value: string }[] = [];
  let depth = 0;
  let mathStart = 0;
  for (let i = 0; i < tex.length; i += 1) {
    const char = tex[i];
    if (char === "\\" && depth === 0 && tex.startsWith(opener, i)) {
      let inner = 1;
      let j = i + opener.length;
      for (; j < tex.length && inner > 0; j += 1) {
        if (tex[j] === "\\") j += 1;
        else if (tex[j] === "{") inner += 1;
        else if (tex[j] === "}") inner -= 1;
      }
      if (inner !== 0) return `$${mathForLatex(tex)}$`;
      parts.push({ kind: "math", value: tex.slice(mathStart, i) });
      parts.push({ kind: "text", value: tex.slice(i + opener.length, j - 1) });
      mathStart = j;
      i = j - 1;
      continue;
    }
    if (char === "\\") i += 1;
    else if (char === "{") depth += 1;
    else if (char === "}") depth -= 1;
  }
  parts.push({ kind: "math", value: tex.slice(mathStart) });
  const count = (value: string, pattern: RegExp): number => (value.match(pattern) ?? []).length;
  const balanced = parts.every(
    (part) =>
      part.kind === "text" ||
      (count(part.value, /\\left(?![a-zA-Z])/g) === count(part.value, /\\right(?![a-zA-Z])/g) &&
        count(part.value, /\\begin\{/g) === count(part.value, /\\end\{/g)),
  );
  // `x_\text{max}` や `\hat\text{…}` のように、`\text{…}` が前後の数式の添字や命令の引数になっている題は分けない。
  const attached = parts.some((part, index) => {
    if (part.kind !== "math") return false;
    const before = parts[index - 1];
    const after = parts[index + 1];
    return (
      (after?.kind === "text" && /([_^]|\\(?:hat|check|tilde|bar|vec|dot|ddot|widehat|widetilde|overline|underline|mathrm|mathbb|mathcal|mathfrak|mathbf|boldsymbol|operatorname|frac|tfrac|dfrac|sqrt|binom))\s*$/.test(part.value)) ||
      (before?.kind === "text" && /^\s*[_^]/.test(part.value))
    );
  });
  if (!balanced || attached) return `$${mathForLatex(tex)}$`;
  return parts
    .map((part) => {
      if (part.kind === "text") return part.value;
      return part.value.trim() === "" ? part.value : `$${mathForLatex(part.value)}$`;
    })
    .join("");
}

/**
 * 別行立て数式の直後の地の文が句読点で始まるとき、その句読点を数式の末尾へ移す。
 * 移さないと、句読点だけの行や句読点で始まる行が数式の下に組まれる。
 */
function attachPunctuationToDisplays(nodes: readonly Node[]): Node[] {
  const result: Node[] = [];
  for (const node of nodes) {
    const previous = result[result.length - 1];
    if (previous?.type === "displayMath" && !previous.tex.includes("\\tag")) {
      const split = splitLeadingPunctuation(node);
      if (split !== null) {
        result[result.length - 1] = { ...previous, tex: `${previous.tex}${split.punctuation}` };
        if (split.rest !== null) result.push(split.rest);
        continue;
      }
    }
    result.push(node);
  }
  return result;
}

function splitLeadingPunctuation(node: Node): { punctuation: string; rest: Node | null } | null {
  if (node.type === "text") {
    const match = /^([.,;:。、])\s*/.exec(node.value);
    if (match === null) return null;
    const value = node.value.slice(match[0].length);
    return { punctuation: node.value.charAt(0), rest: value === "" ? null : { ...node, value } };
  }
  if (node.type === "paragraph") {
    const [first, ...others] = node.children;
    if (first === undefined) return null;
    const split = splitLeadingPunctuation(first);
    if (split === null) return null;
    const children = split.rest === null ? others : [split.rest, ...others];
    return { punctuation: split.punctuation, rest: children.length === 0 ? null : { ...node, children } };
  }
  return null;
}

function renderNodes(nodes: readonly Node[], blockId: string): string {
  // 別行立て数式の直後に続く地の文は、同じ文の続きであることが多い。
  // 空行で連結すると LaTeX が新段落として字下げしてしまうので `\noindent` を付ける
  // （日本語の数学組版の通例に合わせる）。
  const attached = attachPunctuationToDisplays(nodes);
  return attached
    .map((node, index) => {
      const rendered = renderNode(node, blockId);
      const previous = attached[index - 1];
      const continuesAfterDisplay =
        previous?.type === "displayMath" && (node.type === "text" || node.type === "paragraph");
      return continuesAfterDisplay ? `\\noindent ${rendered}` : rendered;
    })
    .join("\n\n");
}

function renderNode(node: Node, blockId: string): string {
  switch (node.type) {
    case "text":
      if (/[\^_`]/.test(node.value)) {
        suspiciousTexts.push({ blockId, sample: node.value.slice(0, 60) });
      }
      return escapeText(node.value);
    case "math":
      return `$${inlineMathForLatex(node.tex)}$`;
    case "displayMath":
      return renderDisplayMath(node.tex);
    case "paragraph":
      // 段落の中身は連結する（数式と地の文が交互に並ぶため、間に空行を入れない）。
      return renderStrong(attachPunctuationToDisplays(node.children).map((child) => renderInline(child, blockId)).join(""));
    case "list": {
      const items = node.items
        .map((item) => `  \\item ${renderStrong(attachPunctuationToDisplays(item).map((child) => renderInline(child, blockId)).join(""))}`)
        .join("\n");
      return `\\begin{itemize}\n${items}\n\\end{itemize}`;
    }
    case "ref": {
      usedRefs.push({ target: node.target, blockId });
      // `label` は参照の表示テキストを上書きする任意フィールド（現在 content では未使用）。
      // 指定があれば、その文字列をリンクにする。
      if (node.label !== undefined) {
        return `\\hyperref[lab:${node.target}]{${escapeText(node.label)}}`;
      }
      return `\\cref{lab:${node.target}}`;
    }
    case "cite":
      // 引用ノードは入力言語の語彙にあるが、この文書は参考文献リストを持たない
      // （証明は自足しており、外部文献に依存しない）。素通しすると引用が無音で消えるので落とす。
      throw new Error(
        `引用ノードは、この出力器がまだ対応していない: ${blockId} の ${node.keys.join(", ")}\n` +
          "  この文書は .bib を持たない。対応するまで content/ に cite を置かないこと。",
      );
    case "todo":
      todoCount += 1;
      return `\\par\\noindent\\textbf{[TODO]}\\ ${escapeText(node.value)}`;
    case "image":
      // 画像ノードは入力言語の語彙にあるが、この出力器はまだ資産解決器を持たない。
      // 素通しすると図が無音で消えるので、明示的に落とす。
      throw new Error(
        `画像ノードは、この出力器がまだ対応していない: ${blockId} の ${node.assetKey}\n` +
          "  対応するまで content/ に image を置かないこと。",
      );
    case "diagram": {
      // 座標はシステムの共有の幾何が決める（HTML 側と同じ座標）。描けない配置は生成を止める。
      const layout = layoutDiagram(node);
      if (!layout.success) {
        throw new Error(`図式を描けない: ${blockId}: ${describeDiagramLayoutError(layout.error)}`);
      }
      return renderDiagramTikz(
        layout.data,
        (title) =>
          title.map((part) => (part.type === "text" ? escapeText(part.value) : `$${mathForLatex(part.tex)}$`)).join(""),
        { maxWidthPt: DIAGRAM_MAX_WIDTH_PT, maxHeightPt: DIAGRAM_MAX_HEIGHT_PT },
      );
    }
  }
}

/**
 * 別行立て数式。既定では幅を測って必要なら縮める `\fitdisplay` を通す。
 * ただし `\tag` は箱の中では使えない（amsmath: "\tag not allowed here"）ので、
 * その 1 件だけは素の `equation*` で組む。
 */
function renderDisplayMath(rawTex: string): string {
  const tex = mathForLatex(rawTex);
  if (tex.includes("\\tag")) {
    return `\\begin{equation*}\n${tex}\n\\end{equation*}`;
  }
  return `\\fitdisplay{%\n${tex}%\n}`;
}

/**
 * 地の文の強調 `**…**` を太字にする。強調は数式や参照をまたぐことがあるので、段落・箇条の一項を連結した後で置き換える。
 * 別行立て数式や箇条をまたぐ強調は太字にできないので、残った `**` は生成の検査で落とす。
 */
function renderStrong(rendered: string): string {
  return rendered.replace(/\*\*([\s\S]+?)\*\*/g, (whole, inner: string) =>
    /\n/.test(inner) ? whole : `\\textbf{${inner}}`,
  );
}

/** 段落・リスト項目の内部（改行を挟まない）。 */
function renderInline(node: Node, blockId: string): string {
  if (node.type === "displayMath") return `\n${renderDisplayMath(node.tex)}\n`;
  if (node.type === "list") return `\n${renderNode(node, blockId)}\n`;
  return renderNode(node, blockId);
}
