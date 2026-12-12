// 本文のブロックと具体版の宣言を突き合わせ、一対一でない箇所を一行ずつ標準出力へ書く。check.sh から呼ばれる。
//
// 使い方: node compare.ts <Dependencies.lean の書き出し lean.tsv> <本文の content ディレクトリ> <件数の書き出し先> [<主張の中の定義の一覧>]
//
// 本文の側（structured-latex/content/*.ts）:
//   - 数えるブロックは定義・主張・定理（kind が definition・claim・theorem）である。ブロックの名前はラベルの最初のものとする。
//   - ブロックが根拠として引くブロックは、証明（proof）と主張（statement）の中の参照（ref ノード）と、文字列の中の \blkref{…} の
//     宛先である。主張の中の参照も数えるのは、主張が仮定や記号の範囲として引く主張も、具体版の証明が使うからである。
//     比べるのは引かれたブロックのうち主張と定理だけで、定義は比べない（主張どうしの依存を比べる）。
//   - runbook の「証明の後の注で触れるだけの参照は根拠に数えない」について: 本文の書式は証明と注を分ける構造を持たないので、
//     証明の中の参照は全て数える（2026-11-21 の本文で、証明の後の「なお、…」の段落が引くのは定義だけで、結果に影響しない）。
// ブロックと具体版の宣言の対応:
//   - 対応の正本は本文のブロックの欄 `lean`（具体版の宣言の完全な名前の列）だけである。欄に書いた宣言はそのブロックだけに対応する。
//     ブロックの具体版の証明をたどる起点は欄に書いた宣言だけである（主の宣言を先頭に、Step ごとの宣言や特殊化した宣言を続ける）。
//     欄の無いブロックは、具体版の宣言を持たないとみなす（NO_CONCRETE_DECLARATION）。
//   - 欄に書いた名前が、ビルド後の環境に無いか具体版でない宣言（必要十分版・導出・RoutesNotAdopted）を指すなら
//     LEAN_FIELD_NOT_CONCRETE_DECLARATION の行に、二つのブロックの欄に同じ宣言があるなら LEAN_FIELD_SHARED_DECLARATION の行に出す。
// docstring の先頭の太字は対応を決めない。欄と食い違う docstring が読み手を誤らせないよう、次の読み方で指す先を決め、下の二つの箇条の検査だけを行う:
//   - 太字の中にバッククォートで書いた語のうち最初に現れる「本文のラベルか、ラベルの形の語（下線で区切った三つ以上の語。
//     山括弧 <…> や &lt;…&gt; で囲んだものは外して読む）」を、その宣言の docstring が指すブロックとする。
//     太字はほかのブロックの名前も出す（「`A` の Step 3 が引く `B`」）ので、指す先は最初の一つだけにする。
//     下線が一つの語（`Y_m` など）は記号と見分けられないのでラベルの形に数えない。
//   - 欄に書いた宣言の docstring が別のブロックを指すなら LEAN_FIELD_DOCSTRING_CONFLICT の行に、どの欄にも無い具体版の宣言の
//     docstring がブロックを指すなら LEAN_FIELD_MISSING_DECLARATION の行に出す。どちらも台帳に載せず、出たら欄か docstring を直す。
//   - 具体版の宣言の docstring が、ラベルの形なのに本文に無い語を指すなら UNKNOWN_LABEL_IN_DOCSTRING の行に出す。
// Lean の側（lean.tsv）:
//   - 一つのブロックの欄に宣言が二つ以上あるときは（Step ごとの宣言、特殊化した宣言）、全てから依存をたどった和で比べる。
//   - 主張・定理のブロック B について、B の欄の宣言から証明の依存をたどる。たどった宣言が
//       ・B 以外のブロックの欄にある宣言なら、そのブロックを Lean の証明が使うブロックに数え、その先はたどらない。
//       ・B の欄にある宣言か、どの欄にも無い具体版の宣言（証明の中の補題と、補助の定義）なら、その本体の中へ進む。
//         定義の本体の中の証明（`Units` の構成の逆元の等式など）も、定義を開いて使う証明が使うものに数える。
//       ・それ以外（必要十分版・導出・RoutesNotAdopted の宣言）は、使ったことに数えず、たどらない。
//     使わない束縛の値（`have _h := 補題; …` の `補題`）は、Lean の書き出し（Dependencies.lean）が使うものに数えない。
//     したがって、本文が引く主張と同じ内容を証明の中の補題として作り直したものは、その主張を使ったことにならない。
//     必要十分版や導出の定理を特殊化しただけの具体版は、本文が引く主張を使わないことになる。
//     存在から一つを選ぶ `Classical.choose`・`Exists.choose`（と `choose_spec`）の述語の引数は、存在の証明の型（主張）なので、
//     Lean の書き出し（Dependencies.lean）が使うものに数えない。
//
// 書き出す行（タブ区切り）:
//   NO_CONCRETE_DECLARATION  <ブロック>            欄 `lean` が無い定義・主張・定理
//   LEAN_FIELD_NOT_CONCRETE_DECLARATION  <ブロック>  <名前>  欄 `lean` の名前が具体版の宣言でない（台帳に載せない）
//   LEAN_FIELD_SHARED_DECLARATION  <宣言>  <ブロック>  二つ以上のブロックの欄 `lean` に書いた宣言（台帳に載せない）
//   LEAN_FIELD_CLAIM_NOT_THEOREM  <ブロック>  <宣言>  主張・定理のブロックの欄 `lean` に定理でない宣言（def・abbrev）がある
//                                                 （台帳に載せない。定義を開くだけで主張を使ったことになるため。定義は定義のブロックの欄に置く）
//       ただし、本文の主張そのものが記号を `:=` で定める（`trace_of_idempotent` の `\mathrm{im}\,Q := \{Qx \mid x \in \mathbb{C}^n\}` など）
//       ときは、その記号の具体版の定義はその主張の欄に置く。本文はその記号の出どころとしてその主張を引くので、定義を開くことは主張を使うことである。
//       この定義は、主張の中の定義の一覧（第 4 引数。lean/claim-statement-definitions.txt）に「宣言<TAB>ラベル<TAB>本文の主張の中の定義の式」の
//       形で載せたときだけ認める。式は `:=` を含み、そのブロックの主張（statement）の文字列にそのまま現れなければならない。
//   LEAN_FIELD_CLAIM_DEFINITION_LIST_INVALID  <宣言>  <ラベル>  <理由>  主張の中の定義の一覧の行が、上の条件を満たさない（台帳に載せない）
//   LEAN_FIELD_DOCSTRING_CONFLICT  <宣言>  <docstring が指すブロック>  欄と docstring が別のブロックを指す（台帳に載せない）
//   LEAN_FIELD_MISSING_DECLARATION  <ブロック>  <宣言>  docstring がこのブロックを指すのに、どの欄にも無い具体版の宣言（台帳に載せない）
//   UNKNOWN_LABEL_IN_DOCSTRING  <具体版の宣言>  <語>  docstring の先頭の太字が、本文に無いラベルを指す具体版の宣言（たどり方は他の宣言と同じ）
//   CITED_ONLY_IN_TEXT       <ブロック>  <引くブロック>  本文の証明か主張が引くのに、具体版の証明が使わない主張・定理
//   USED_ONLY_IN_LEAN        <ブロック>  <使うブロック>  具体版の証明が使うのに、本文の証明も主張も引かない主張・定理
// 後の二つは、欄に具体版の宣言を持つ主張・定理のブロックについてだけ出す。
// 演算律の章（ファイル名が LAW_FILE_PREFIXES で始まる本文。計算公式と線型空間の一般論）の主張は、引く側・使う側のどちらに現れても
// 比べない（2026-12-05 の代表の承認）。本文が 0·z = 0 などの演算律を引き、Lean が mathlib の同じ内容の補題（mul_zero など）を使う組は、
// 何の法則をどこで使ったかを追えるので、数学の保証は変わらない。演算律の主張そのものに具体版があることは NO_CONCRETE_DECLARATION が見る。
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [leanTsv, contentDir, countsPath, claimDefinitionsPath] = process.argv.slice(2);
if (!leanTsv || !contentDir || !countsPath) {
  console.error("使い方: node compare.ts <lean.tsv> <content ディレクトリ> <件数の書き出し先>");
  process.exit(2);
}

type TextBlock = { name: string; kind: string; file: string; labels: string[]; cites: Set<string>; lean?: string[]; statementText: string };

const LAW_FILE_PREFIXES = ["000_calculation_formulae", "002_linear_space_general"];
const isLawBlock = (b: TextBlock): boolean => LAW_FILE_PREFIXES.some((p) => b.file.startsWith(p));

const countedKinds = new Set(["definition", "claim", "theorem"]);
const claimKinds = new Set(["claim", "theorem"]);

// --- 本文 ---------------------------------------------------------------------

/** 主張の木の文字列を全てつなぐ（主張の中の定義の式を探すため）。 */
function collectStrings(node: unknown, out: string[]): void {
  if (typeof node === "string") {
    out.push(node);
    return;
  }
  if (Array.isArray(node)) {
    for (const x of node) collectStrings(x, out);
    return;
  }
  if (node !== null && typeof node === "object") for (const v of Object.values(node as Record<string, unknown>)) collectStrings(v, out);
}

/** 証明の木から、参照の宛先と \blkref の宛先を集める。 */
function collectRefs(node: unknown, out: Set<string>): void {
  if (typeof node === "string") {
    for (const m of node.matchAll(/\\blkref\{([^}]+)\}/g)) out.add(m[1]);
    return;
  }
  if (Array.isArray(node)) {
    for (const x of node) collectRefs(x, out);
    return;
  }
  if (node !== null && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (o.type === "ref" && typeof o.target === "string") out.add(o.target);
    for (const v of Object.values(o)) collectRefs(v, out);
  }
}

const blocks: TextBlock[] = [];
const blockOfLabel = new Map<string, TextBlock>();
const seenIds = new Set<string>();
for (const f of readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort()) {
  const mod = await import(resolve(join(contentDir, f)));
  for (const v of Object.values(mod)) {
    if (!Array.isArray(v)) continue;
    for (const b of v as Array<{ id?: string; labels?: string[]; kind?: string; proof?: unknown; lean?: string[] }>) {
      if (!b || typeof b !== "object" || !Array.isArray(b.labels) || b.labels.length === 0) continue;
      if (!countedKinds.has(b.kind ?? "")) continue;
      // 同じブロックを二つ以上の書き出しの名前で持つモジュールがあっても、一度だけ数える。
      if (seenIds.has(b.id ?? "")) continue;
      seenIds.add(b.id ?? "");
      const cites = new Set<string>();
      collectRefs(b.proof ?? [], cites);
      collectRefs((b as { statement?: unknown }).statement ?? [], cites);
      const strs: string[] = [];
      collectStrings((b as { statement?: unknown }).statement ?? [], strs);
      const tb: TextBlock = {
        name: b.labels[0],
        kind: b.kind!,
        file: f,
        labels: [...b.labels],
        cites,
        lean: b.lean ? [...b.lean] : undefined,
        statementText: strs.join("\n"),
      };
      blocks.push(tb);
      for (const l of b.labels) blockOfLabel.set(l, tb);
    }
  }
}

// --- Lean ---------------------------------------------------------------------

type Decl = {
  name: string;
  theorem: boolean;
  concrete: boolean;
  /** 欄 `lean` に書かれたブロック（どの欄にも無ければ undefined）。 */
  block?: TextBlock;
  /** docstring の太字が指すブロック（検査にだけ使う）。 */
  docBlock?: TextBlock;
  uses: string[];
};
const labelShaped = /^[A-Za-z][A-Za-z0-9]*(_[A-Za-z0-9]+){2,}$/;
const unknownLabels: string[] = [];
const decls = new Map<string, Decl>();
const pendingUses: Array<[string, string]> = [];
for (const line of readFileSync(leanTsv, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols[0] === "DECL") {
    const [, name, , kind, concrete, bold = ""] = cols;
    if (decls.has(name)) {
      console.error(`NG: 同じ名前の宣言が二つある（private の宣言の名前が重なった）: ${name}`);
      process.exit(2);
    }
    let docBlock: TextBlock | undefined;
    for (const m of bold.matchAll(/`([^`]+)`/g)) {
      const w = m[1].trim().replace(/^&lt;(.*)&gt;$/, "$1").replace(/^<(.*)>$/, "$1");
      const b = blockOfLabel.get(w);
      if (b) {
        docBlock = b;
        break;
      }
      if (labelShaped.test(w)) {
        if (concrete === "1") unknownLabels.push(`UNKNOWN_LABEL_IN_DOCSTRING\t${name}\t${w}`);
        break;
      }
    }
    decls.set(name, {
      name,
      theorem: kind === "theorem",
      concrete: concrete === "1",
      docBlock,
      uses: [],
    });
  } else if (cols[0] === "USES") {
    pendingUses.push([cols[1], cols[2]]);
  } else {
    console.error(`NG: 読めない行: ${line}`);
    process.exit(2);
  }
}
for (const [a, b] of pendingUses) decls.get(a)?.uses.push(b);

// 主張の中の定義の一覧（宣言 → ブロック）。条件を満たさない行は LEAN_FIELD_CLAIM_DEFINITION_LIST_INVALID に出し、認めない。
const fieldRows: string[] = [];
const claimDefinitions = new Map<string, TextBlock>();
if (claimDefinitionsPath) {
  for (const line of readFileSync(claimDefinitionsPath, "utf8").split("\n")) {
    if (line.trim() === "" || line.startsWith("#")) continue;
    const [decl = "", label = "", tex = ""] = line.split("\t");
    const b = blockOfLabel.get(label);
    const d = decls.get(decl);
    const bad = (why: string) => fieldRows.push(`LEAN_FIELD_CLAIM_DEFINITION_LIST_INVALID\t${decl}\t${label}\t${why}`);
    if (!b || !claimKinds.has(b.kind)) bad("ラベルが本文の主張・定理のブロックでない");
    else if (!b.lean?.includes(decl)) bad("宣言がそのブロックの欄 lean に無い");
    else if (!d || d.theorem) bad("宣言が定理でない宣言（def・abbrev）でない");
    else if (!tex.includes(":=")) bad("本文の主張の中の定義の式が := を含まない");
    else if (!b.statementText.includes(tex)) bad("本文の主張の中の定義の式がそのブロックの主張に無い");
    else claimDefinitions.set(decl, b);
  }
}
// 欄 `lean` から対応を決める。
const fieldOwner = new Map<string, TextBlock>();
const fieldStarts = new Map<TextBlock, Decl[]>();
for (const b of blocks) {
  if (!b.lean) continue;
  const starts: Decl[] = [];
  for (const n of b.lean) {
    const d = decls.get(n);
    if (!d || !d.concrete) {
      fieldRows.push(`LEAN_FIELD_NOT_CONCRETE_DECLARATION\t${b.name}\t${n}`);
      continue;
    }
    const owner = fieldOwner.get(n);
    if (owner && owner !== b) {
      fieldRows.push(`LEAN_FIELD_SHARED_DECLARATION\t${n}\t${owner.name}`);
      fieldRows.push(`LEAN_FIELD_SHARED_DECLARATION\t${n}\t${b.name}`);
      continue;
    }
    fieldOwner.set(n, b);
    if (claimKinds.has(b.kind) && !d.theorem && claimDefinitions.get(n) !== b) fieldRows.push(`LEAN_FIELD_CLAIM_NOT_THEOREM\t${b.name}\t${n}`);
    if (d.docBlock && d.docBlock !== b) fieldRows.push(`LEAN_FIELD_DOCSTRING_CONFLICT\t${n}\t${d.docBlock.name}`);
    d.block = b;
    starts.push(d);
  }
  fieldStarts.set(b, starts);
}
for (const d of decls.values()) {
  if (!d.concrete || fieldOwner.has(d.name)) continue;
  if (d.docBlock) fieldRows.push(`LEAN_FIELD_MISSING_DECLARATION\t${d.docBlock.name}\t${d.name}`);
}

/** ブロック B に対応する具体版の宣言の証明がたどって使う、B 以外のブロック。 */
function usedBlocks(b: TextBlock, starts: Decl[]): Set<TextBlock> {
  const used = new Set<TextBlock>();
  const seen = new Set<string>();
  const stack = [...starts];
  while (stack.length > 0) {
    const d = stack.pop()!;
    if (seen.has(d.name)) continue;
    seen.add(d.name);
    for (const un of d.uses) {
      const u = decls.get(un);
      if (!u) continue;
      if (!u.concrete) continue;
      if (u.block && u.block !== b) {
        used.add(u.block);
        continue;
      }
      stack.push(u);
    }
  }
  return used;
}

// --- 突き合わせ ---------------------------------------------------------------

const rows: string[] = [...unknownLabels, ...fieldRows];
let withConcrete = 0;
let compared = 0;
let matched = 0;
for (const b of blocks) {
  const starts = fieldStarts.get(b) ?? [];
  if (starts.length === 0) {
    if (!b.lean) rows.push(`NO_CONCRETE_DECLARATION\t${b.name}`);
    continue;
  }
  withConcrete++;
  if (!claimKinds.has(b.kind)) continue;
  compared++;
  const cited = new Set<string>();
  for (const l of b.cites) {
    const c = blockOfLabel.get(l);
    if (c && c !== b && claimKinds.has(c.kind) && !isLawBlock(c)) cited.add(c.name);
  }
  const used = new Set<string>();
  for (const c of usedBlocks(b, starts)) if (claimKinds.has(c.kind) && !isLawBlock(c)) used.add(c.name);
  let same = true;
  for (const c of cited) if (!used.has(c)) { rows.push(`CITED_ONLY_IN_TEXT\t${b.name}\t${c}`); same = false; }
  for (const c of used) if (!cited.has(c)) { rows.push(`USED_ONLY_IN_LEAN\t${b.name}\t${c}`); same = false; }
  if (same) matched++;
}

for (const r of rows.sort()) console.log(r);
writeFileSync(
  countsPath,
  [
    `本文の定義・主張・定理のブロック\t${blocks.length}`,
    `具体版の宣言を持つブロック\t${withConcrete}`,
    `欄 lean を持つブロック\t${blocks.filter((b) => b.lean).length}`,
    `比べた主張・定理\t${compared}`,
    `引く主張と使う主張が一致する主張・定理\t${matched}`,
  ].join("\n") + "\n",
);
