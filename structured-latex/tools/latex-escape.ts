/**
 * 地の文の LaTeX エスケープ。
 *
 * 生成器（`build-latex.ts`）と、ノート混入検査（`verify-no-notes-in-output.ts`）の両方が使う。
 * 検査側は「エスケープ後の形」でも照合する必要があるため、規則を 1 か所に置く
 * （生成器から import すると生成器の本体処理まで走ってしまうので、別モジュールにしてある）。
 */

/** 地の文で LaTeX の特殊文字として扱われる文字と、その置き換え。 */
const TEXT_ESCAPES: Record<string, string> = {
  "\\": "\\textbackslash{}",
  "{": "\\{",
  "}": "\\}",
  $: "\\$",
  "&": "\\&",
  "%": "\\%",
  "#": "\\#",
  _: "\\_",
  "~": "\\textasciitilde{}",
  "^": "\\textasciicircum{}",
  // 欧文フォント（Latin Modern）にも和文フォント（ヒラギノ明朝）にも無い記号は、地の文に書かれると
  // PDF から無言で消える。数式の記号として組む（ブロックの題の平文に書く転置の印と実数の集合）。
  // ファイルの置き場のような長い平文は "/" の後で改行できないと版面からはみ出す。
  "/": "\\slash{}",
  "⊤": "\\ensuremath{\\top}",
  "ℝ": "\\ensuremath{\\mathbb{R}}",
};

export function escapeText(value: string): string {
  // 1 パスで置換する。順に replaceAll すると、先に入れた `\textbackslash{}` の波括弧を
  // 後段が再エスケープしてしまう（実測: "a\\b" → "a\textbackslash\{\}b"）。
  return value.replace(/[\\{}$&%#_~^/⊤ℝ]/g, (char) => TEXT_ESCAPES[char] ?? char);
}

/**
 * 数式の LaTeX 文字列を PDF 向けに整える。
 *
 * 数式は KaTeX 向けの文字列で、KaTeX は数式の中の和文の句読点「。」「、」を組むが、XeLaTeX の数式は
 * 和文フォントへ切り替えずに欧文フォントで組もうとし、句読点が無言で消える。`\text{}` で包んで地の文の
 * フォントで組ませる（`\text{}` の中に在る句読点を包み直しても、入れ子の `\text{}` は同じに組まれる）。
 */
export function mathForLatex(tex: string): string {
  return tex.replace(/[。、]/g, (char) => `\\text{${char}}`);
}

/**
 * 行内数式の LaTeX 文字列を PDF 向けに整える。
 *
 * TeX は行内数式を関係記号と二項演算子の後でしか改行しないので、カンマで並べた長い列（代入の一覧など）が
 * 版面からはみ出す。カンマの後でも改行してよいことにする（`\,` の細い空白は対象外）。
 */
export function inlineMathForLatex(tex: string): string {
  return mathForLatex(tex).replace(/(?<!\\),/g, ",\\allowbreak ");
}
